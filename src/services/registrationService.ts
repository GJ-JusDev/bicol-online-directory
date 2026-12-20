import {
  BUSINESS_PLAN_LABELS,
  PERMIT_DOCUMENTS,
  type PermitDocKey,
  type PreRegistrationPayload,
  type RegistrationConfirmation,
} from "@/data/registration";
import { setPreRegisteredStatus } from "@/utils/authStatus";

const STORAGE_KEY = "bicol_directory_pre_registrations";

function generateReferenceId(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `BICOL-2026-${randomDigits}`;
}

/**
 * Persists pre-registration metadata cleanly behind an async service boundary.
 * Can be swapped to a Next.js Route Handler or Supabase/PostgreSQL client without UI refactoring.
 */
export async function submitPreRegistration(
  payload: PreRegistrationPayload
): Promise<RegistrationConfirmation> {
  await new Promise((resolve) => setTimeout(resolve, 700));

  const referenceId = generateReferenceId();
  const submittedAt = new Date().toISOString();

  let confirmation: RegistrationConfirmation;

  if (payload.role === "customer") {
    confirmation = {
      referenceId,
      role: "customer",
      roleLabel: "Customer",
      submittedAt,
      applicantName: `${payload.firstName} ${payload.lastName}`,
      email: payload.email,
      mobile: payload.mobile,
      province: payload.province,
      summaryLines: [
        {
          label: "Location",
          value: payload.municipality
            ? `${payload.municipality}, ${payload.province}`
            : payload.province,
        },
        {
          label: "Pasalubong Interests",
          value:
            payload.interests.length > 0
              ? payload.interests.join(", ")
              : "All Bicol Categories",
        },
      ],
      uploadedPermits: [],
    };
  } else {
    const uploadedPermits = (Object.keys(payload.permits) as PermitDocKey[])
      .map((key) => {
        const file = payload.permits[key];
        const docInfo = PERMIT_DOCUMENTS.find((d) => d.key === key);
        if (!file || !docInfo) return null;
        return {
          title: docInfo.title,
          fileName: file.fileName,
          fileSize: file.fileSize,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);

    confirmation = {
      referenceId,
      role: "business",
      roleLabel: "Business Owner (Pending Permit Verification)",
      accountPlan: payload.accountPlan,
      submittedAt,
      applicantName: payload.ownerName,
      email: payload.email,
      mobile: payload.mobile,
      province: payload.province,
      summaryLines: [
        { label: "Selected Plan", value: BUSINESS_PLAN_LABELS[payload.accountPlan] },
        { label: "Business / Store Name", value: payload.businessName },
        {
          label: "Kind of Business",
          value:
            payload.businessSubtypes.length > 0
              ? `${payload.businessKind} (${payload.businessSubtypes.join(", ")})`
              : payload.businessKind,
        },
        { label: "Business Address", value: `${payload.address}, ${payload.province}` },
        { label: "Description", value: payload.description },
      ],
      uploadedPermits,
    };
  }

  if (typeof window !== "undefined") {
    try {
      const existingRaw = window.localStorage.getItem(STORAGE_KEY);
      const existing: RegistrationConfirmation[] = existingRaw
        ? (JSON.parse(existingRaw) as RegistrationConfirmation[])
        : [];
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([confirmation, ...existing])
      );
      setPreRegisteredStatus({
        name: confirmation.applicantName,
        email: confirmation.email,
        province: confirmation.province,
        role: confirmation.role,
      });
    } catch {
      // Ignore storage quota/private mode errors so submission still succeeds
    }
  }

  return confirmation;
}

export function getPreRegistrations(): RegistrationConfirmation[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as RegistrationConfirmation[]) : [];
  } catch {
    return [];
  }
}
