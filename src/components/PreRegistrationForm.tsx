"use client";

import Link from "next/link";
import { useId, useMemo, useRef, useState, type FormEvent } from "react";
import {
  BICOL_PROVINCES,
  PRODUCT_CATEGORIES,
  type BicolProvince,
  type ProductCategory,
} from "@/data/products";
import {
  BUSINESS_KINDS,
  BUSINESS_PLAN_LABELS,
  PERMIT_DOCUMENTS,
  type BusinessAccountPlan,
  type BusinessKindId,
  type PermitDocKey,
  type RegistrationConfirmation,
  type RegistrationRole,
  type UploadedPermitFile,
} from "@/data/registration";
import { PermitUploader } from "@/components/PermitUploader";
import { submitPreRegistration } from "@/services/registrationService";

// Strict RFC-5322-aligned practical email regex
const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

// Philippine mobile format: +639XXXXXXXXX or 09XXXXXXXXX (with optional spaces or dashes)
const PH_MOBILE_REGEX = /^(?:\+63[\s-]?|0)9\d{2}[\s-]?\d{3}[\s-]?\d{4}$/;

function evaluatePasswordStrength(password: string): {
  score: number;
  label: string;
  barClass: string;
  hasMinLength: boolean;
  hasUppercase: boolean;
  hasNumber: boolean;
} {
  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);

  const score =
    (hasMinLength ? 1 : 0) +
    (hasUppercase ? 1 : 0) +
    (hasNumber ? 1 : 0) +
    (hasSpecial && password.length >= 10 ? 1 : 0);

  if (!password) {
    return { score: 0, label: "Enter a password", barClass: "bg-slate-200", hasMinLength, hasUppercase, hasNumber };
  }
  if (score <= 1) {
    return { score: 1, label: "Weak", barClass: "bg-red-500", hasMinLength, hasUppercase, hasNumber };
  }
  if (score === 2) {
    return { score: 2, label: "Fair", barClass: "bg-[#F5A800]", hasMinLength, hasUppercase, hasNumber };
  }
  if (score === 3) {
    return { score: 3, label: "Strong", barClass: "bg-emerald-500", hasMinLength, hasUppercase, hasNumber };
  }
  return { score: 4, label: "Very Strong", barClass: "bg-emerald-600", hasMinLength, hasUppercase, hasNumber };
}

interface PasswordFieldsProps {
  password: string;
  confirmPassword: string;
  passwordError?: string;
  confirmError?: string;
  onPasswordChange: (val: string) => void;
  onConfirmChange: (val: string) => void;
  onPasswordBlur: () => void;
  onConfirmBlur: () => void;
}

function PasswordFields({
  password,
  confirmPassword,
  passwordError,
  confirmError,
  onPasswordChange,
  onConfirmChange,
  onPasswordBlur,
  onConfirmBlur,
}: PasswordFieldsProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const pwId = useId();
  const pwErrId = useId();
  const confirmId = useId();
  const confirmErrId = useId();
  const strength = evaluatePasswordStrength(password);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label htmlFor={pwId} className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1.5">
          Password *
        </label>
        <div className="relative">
          <input
            id={pwId}
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            value={password}
            onChange={(e) => onPasswordChange(e.target.value)}
            onBlur={onPasswordBlur}
            aria-invalid={passwordError ? "true" : undefined}
            aria-describedby={passwordError ? pwErrId : undefined}
            placeholder="Min. 8 chars, 1 uppercase, 1 number"
            className={`w-full rounded-xl border bg-white px-3.5 py-2.5 pr-16 text-base sm:text-sm text-[#022658] focus:outline-none focus:ring-2 ${
              passwordError
                ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                : "border-slate-300 focus:border-[#EE7600] focus:ring-[#EE7600]/30"
            }`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-pressed={showPassword}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-2.5 py-1 text-xs font-bold text-[#022658]/80 hover:bg-slate-100 cursor-pointer"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        {/* Live Password Strength Indicator */}
        <div className="mt-2">
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4].map((step) => (
              <span
                key={step}
                className={`h-1.5 flex-1 rounded-full transition-colors ${
                  strength.score >= step ? strength.barClass : "bg-slate-200"
                }`}
              />
            ))}
            <span className="text-[11px] font-semibold text-slate-600 ml-1">{strength.label}</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            <span className={strength.hasMinLength ? "text-emerald-700 font-semibold" : ""}>8+ chars</span>
            {" • "}
            <span className={strength.hasUppercase ? "text-emerald-700 font-semibold" : ""}>1 uppercase</span>
            {" • "}
            <span className={strength.hasNumber ? "text-emerald-700 font-semibold" : ""}>1 number</span>
          </p>
        </div>

        {passwordError && (
          <p id={pwErrId} className="mt-1 text-xs font-semibold text-red-600" role="alert">
            {passwordError}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={confirmId} className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1.5">
          Confirm Password *
        </label>
        <div className="relative">
          <input
            id={confirmId}
            name="confirmPassword"
            type={showConfirm ? "text" : "password"}
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => onConfirmChange(e.target.value)}
            onBlur={onConfirmBlur}
            aria-invalid={confirmError ? "true" : undefined}
            aria-describedby={confirmError ? confirmErrId : undefined}
            placeholder="Re-enter your password"
            className={`w-full rounded-xl border bg-white px-3.5 py-2.5 pr-16 text-base sm:text-sm text-[#022658] focus:outline-none focus:ring-2 ${
              confirmError
                ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                : "border-slate-300 focus:border-[#EE7600] focus:ring-[#EE7600]/30"
            }`}
          />
          <button
            type="button"
            onClick={() => setShowConfirm((prev) => !prev)}
            aria-pressed={showConfirm}
            aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-2.5 py-1 text-xs font-bold text-[#022658]/80 hover:bg-slate-100 cursor-pointer"
          >
            {showConfirm ? "Hide" : "Show"}
          </button>
        </div>
        {confirmError && (
          <p id={confirmErrId} className="mt-1.5 text-xs font-semibold text-red-600" role="alert">
            {confirmError}
          </p>
        )}
      </div>
    </div>
  );
}

interface PreRegistrationFormProps {
  initialRole?: RegistrationRole;
  initialPlan?: BusinessAccountPlan;
  onSuccessToast?: (message: string) => void;
}

export function PreRegistrationForm({
  initialRole = "customer",
  initialPlan = "default",
  onSuccessToast,
}: PreRegistrationFormProps) {
  const [role, setRole] = useState<RegistrationRole>(initialRole);
  const [accountPlan, setAccountPlan] = useState<BusinessAccountPlan>(initialPlan);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<RegistrationConfirmation | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Customer fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [custEmail, setCustEmail] = useState("");
  const [custPassword, setCustPassword] = useState("");
  const [custConfirm, setCustConfirm] = useState("");
  const [custMobile, setCustMobile] = useState("");
  const [custProvince, setCustProvince] = useState<BicolProvince>("Albay");
  const [custMunicipality, setCustMunicipality] = useState("");
  const [custInterests, setCustInterests] = useState<ProductCategory[]>([]);

  // Business Owner fields
  const [ownerName, setOwnerName] = useState("");
  const [bizEmail, setBizEmail] = useState("");
  const [bizPassword, setBizPassword] = useState("");
  const [bizConfirm, setBizConfirm] = useState("");
  const [bizMobile, setBizMobile] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [businessKindId, setBusinessKindId] = useState<BusinessKindId>("food-delicacies");
  const [businessSubtypes, setBusinessSubtypes] = useState<string[]>(["Pili Confectionery"]);
  const [bizProvince, setBizProvince] = useState<BicolProvince>("Albay");
  const [bizAddress, setBizAddress] = useState("");
  const [bizDescription, setBizDescription] = useState("");
  const [permits, setPermits] = useState<Partial<Record<PermitDocKey, File>>>({});

  // Field-level error map
  const [errors, setErrors] = useState<Record<string, string>>({});

  const selectedBusinessKind = useMemo(
    () => BUSINESS_KINDS.find((k) => k.id === businessKindId) ?? BUSINESS_KINDS[0],
    [businessKindId]
  );

  const clearFieldError = (field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const setFieldError = (field: string, message: string | undefined) => {
    setErrors((prev) => {
      if (!message) {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      }
      return { ...prev, [field]: message };
    });
  };

  const validateEmail = (val: string): string | undefined => {
    const trimmed = val.trim();
    if (!trimmed) return "Email address is required.";
    if (!EMAIL_REGEX.test(trimmed)) return "Please enter a valid email address (e.g., juan@bicolcraft.ph).";
    return undefined;
  };

  const validateMobile = (val: string): string | undefined => {
    const trimmed = val.trim();
    if (!trimmed) return "Mobile number is required.";
    if (!PH_MOBILE_REGEX.test(trimmed)) {
      return "Use Philippine mobile format: 09XX-XXX-XXXX or +63 9XX XXX XXXX.";
    }
    return undefined;
  };

  const validatePassword = (val: string): string | undefined => {
    if (!val) return "Password is required.";
    if (val.length < 8) return "Password must be at least 8 characters.";
    if (!/[A-Z]/.test(val)) return "Include at least 1 uppercase letter.";
    if (!/\d/.test(val)) return "Include at least 1 number.";
    return undefined;
  };

  const validateConfirmPassword = (pw: string, confirm: string): string | undefined => {
    if (!confirm) return "Please confirm your password.";
    if (pw !== confirm) return "Passwords do not match.";
    return undefined;
  };

  const toggleInterest = (category: ProductCategory) => {
    setCustInterests((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  const handleBusinessKindChange = (newId: BusinessKindId) => {
    setBusinessKindId(newId);
    const kindObj = BUSINESS_KINDS.find((k) => k.id === newId);
    setBusinessSubtypes(kindObj?.subtypes.length ? [kindObj.subtypes[0]] : []);
  };

  const toggleSubtype = (subtype: string) => {
    setBusinessSubtypes((prev) =>
      prev.includes(subtype) ? prev.filter((s) => s !== subtype) : [...prev, subtype]
    );
  };

  const handleRoleSwitch = (nextRole: RegistrationRole) => {
    setRole(nextRole);
    setErrors({});
  };

  const validateAllAndGetErrors = (): Record<string, string> => {
    const nextErrors: Record<string, string> = {};

    if (role === "customer") {
      if (!firstName.trim()) nextErrors.firstName = "First name is required.";
      if (!lastName.trim()) nextErrors.lastName = "Last name is required.";
      const emailErr = validateEmail(custEmail);
      if (emailErr) nextErrors.custEmail = emailErr;
      const pwErr = validatePassword(custPassword);
      if (pwErr) nextErrors.custPassword = pwErr;
      const confirmErr = validateConfirmPassword(custPassword, custConfirm);
      if (confirmErr) nextErrors.custConfirm = confirmErr;
      const mobileErr = validateMobile(custMobile);
      if (mobileErr) nextErrors.custMobile = mobileErr;
    } else {
      if (!ownerName.trim()) nextErrors.ownerName = "Authorized representative name is required.";
      const emailErr = validateEmail(bizEmail);
      if (emailErr) nextErrors.bizEmail = emailErr;
      const pwErr = validatePassword(bizPassword);
      if (pwErr) nextErrors.bizPassword = pwErr;
      const confirmErr = validateConfirmPassword(bizPassword, bizConfirm);
      if (confirmErr) nextErrors.bizConfirm = confirmErr;
      const mobileErr = validateMobile(bizMobile);
      if (mobileErr) nextErrors.bizMobile = mobileErr;
      if (!businessName.trim()) nextErrors.businessName = "Registered business or store name is required.";
      if (!bizAddress.trim()) nextErrors.bizAddress = "Complete business address is required.";
      if (!bizDescription.trim()) nextErrors.bizDescription = "Short business & product description is required.";

      PERMIT_DOCUMENTS.forEach((doc) => {
        if (doc.required && !permits[doc.key]) {
          nextErrors[`permit_${doc.key}`] = `${doc.title} is required for verification.`;
        }
      });
    }

    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateAllAndGetErrors();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      // Focus the first invalid control for accessibility
      const firstInvalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      firstInvalid?.focus();
      onSuccessToast?.("Please review the highlighted fields before submitting.");
      return;
    }

    setIsSubmitting(true);
    try {
      let result: RegistrationConfirmation;

      if (role === "customer") {
        result = await submitPreRegistration({
          role: "customer",
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: custEmail.trim(),
          mobile: custMobile.trim(),
          province: custProvince,
          municipality: custMunicipality.trim(),
          interests: custInterests,
        });
      } else {
        const permitMeta: Partial<Record<PermitDocKey, UploadedPermitFile>> = {};
        (Object.keys(permits) as PermitDocKey[]).forEach((key) => {
          const f = permits[key];
          if (f) {
            permitMeta[key] = {
              fileName: f.name,
              fileSize: f.size,
              fileType: f.type,
            };
          }
        });

        result = await submitPreRegistration({
          role: "business",
          accountPlan,
          ownerName: ownerName.trim(),
          email: bizEmail.trim(),
          mobile: bizMobile.trim(),
          businessName: businessName.trim(),
          businessKind: selectedBusinessKind.label,
          businessSubtypes,
          province: bizProvince,
          address: bizAddress.trim(),
          description: bizDescription.trim(),
          permits: permitMeta,
        });
      }

      setConfirmation(result);
      onSuccessToast?.(`Pre-registration submitted! Ref: ${result.referenceId}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRegisterAnother = () => {
    setConfirmation(null);
    setErrors({});
    setFirstName("");
    setLastName("");
    setCustEmail("");
    setCustPassword("");
    setCustConfirm("");
    setCustMobile("");
    setCustMunicipality("");
    setCustInterests([]);
    setOwnerName("");
    setBizEmail("");
    setBizPassword("");
    setBizConfirm("");
    setBizMobile("");
    setBusinessName("");
    setBizAddress("");
    setBizDescription("");
    setPermits({});
  };

  // Inline Application Confirmation Card
  if (confirmation) {
    return (
      <section
        aria-labelledby="confirmation-heading"
        className="rounded-3xl bg-white/88 backdrop-blur-md border border-white/70 shadow-xl p-6 sm:p-8 lg:p-10"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#022658]/10">
          <div className="flex items-center gap-3.5">
            <div className="h-14 w-14 rounded-2xl bg-[#022658] text-[#F5A800] flex items-center justify-center shrink-0 shadow-md">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBE6BF] px-3 py-0.5 text-xs font-extrabold text-[#022658]">
                  {confirmation.roleLabel}
                </span>
                {confirmation.accountPlan && (
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-0.5 text-xs font-extrabold ${
                      confirmation.accountPlan === "premium"
                        ? "bg-[#EE7600] text-white"
                        : "bg-[#022658] text-[#F5A800]"
                    }`}
                  >
                    {BUSINESS_PLAN_LABELS[confirmation.accountPlan]}
                  </span>
                )}
              </div>
              <h1 id="confirmation-heading" className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#022658]">
                Pre-Registration Received!
              </h1>
            </div>
          </div>

          <div className="rounded-2xl bg-[#022658] px-4 py-3 text-left sm:text-right shrink-0">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-[#FBE6BF]">
              Application Reference ID
            </span>
            <span className="text-base sm:text-lg font-mono font-extrabold text-[#F5A800]">
              {confirmation.referenceId}
            </span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white/90 border border-slate-200 p-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Applicant</span>
            <p className="text-sm font-bold text-[#022658] mt-0.5">{confirmation.applicantName}</p>
            <p className="text-xs text-slate-600 mt-1">{confirmation.email}</p>
            <p className="text-xs text-slate-600">{confirmation.mobile}</p>
          </div>

          <div className="rounded-2xl bg-[#FBE6BF]/45 border border-[#F5A800]/40 p-4 space-y-2">
            {confirmation.summaryLines.map((line) => (
              <div key={line.label}>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#022658]/70">
                  {line.label}:{" "}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#022658]">{line.value}</span>
              </div>
            ))}
          </div>
        </div>

        {confirmation.uploadedPermits.length > 0 && (
          <div className="mt-5 rounded-2xl bg-white/90 border border-slate-200 p-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#022658] mb-2.5">
              Submitted Philippine Business Permits ({confirmation.uploadedPermits.length})
            </h2>
            <ul className="space-y-2">
              {confirmation.uploadedPermits.map((doc) => (
                <li
                  key={doc.title}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2 text-xs"
                >
                  <span className="font-bold text-[#022658]">{doc.title}</span>
                  <span className="font-mono text-slate-600">{doc.fileName}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#022658] hover:bg-[#033478] px-6 py-3 text-sm font-bold text-white shadow-md transition"
          >
            Back to Directory Landing Page
          </Link>
          <button
            type="button"
            onClick={handleRegisterAnother}
            className="w-full sm:w-auto rounded-xl bg-[#EE7600] hover:bg-[#d96b00] px-6 py-3 text-sm font-bold text-white shadow-md transition cursor-pointer"
          >
            Register Another Account
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-3xl bg-white/88 backdrop-blur-md border border-white/70 shadow-xl p-6 sm:p-8 lg:p-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#022658] px-3.5 py-1.5 text-[11px] sm:text-xs font-bold tracking-wide text-[#FBE6BF] shadow-xs mb-3">
          <span className="h-2 w-2 rounded-full bg-[#F5A800]" aria-hidden="true" />
          REGION V EARLY-ACCESS PRE-REGISTRATION
        </div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#022658]">
          Join Bicol Online Directory &amp; Marketplace
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#022658]/80">
          Reserve your early-access account as a Bicolano shopper or apply for verified business onboarding across all six provinces.
        </p>
      </div>

      {/* Role Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Registration Account Type"
        className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5 rounded-2xl bg-[#022658]/8 p-1.5 max-w-xl mx-auto"
      >
        <button
          type="button"
          role="tab"
          aria-selected={role === "customer"}
          onClick={() => handleRoleSwitch("customer")}
          className={`rounded-xl px-4 py-3 text-sm font-bold transition cursor-pointer flex items-center justify-center gap-2 ${
            role === "customer"
              ? "bg-[#022658] text-white shadow-md"
              : "text-[#022658] hover:bg-white/70"
          }`}
        >
          <span>Apply as a Customer</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={role === "business"}
          onClick={() => handleRoleSwitch("business")}
          className={`rounded-xl px-4 py-3 text-sm font-bold transition cursor-pointer flex items-center justify-center gap-2 ${
            role === "business"
              ? "bg-[#EE7600] text-white shadow-md"
              : "text-[#022658] hover:bg-white/70"
          }`}
        >
          <span>Apply as a Business Owner</span>
        </button>
      </div>

      {/* Form */}
      <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
        {role === "customer" ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="cust-first-name" className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1.5">
                  First Name *
                </label>
                <input
                  id="cust-first-name"
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  value={firstName}
                  onChange={(e) => {
                    setFirstName(e.target.value);
                    clearFieldError("firstName");
                  }}
                  onBlur={() => setFieldError("firstName", !firstName.trim() ? "First name is required." : undefined)}
                  aria-invalid={errors.firstName ? "true" : undefined}
                  placeholder="e.g., Juan"
                  className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#022658] focus:outline-none focus:ring-2 ${
                    errors.firstName
                      ? "border-red-500 focus:ring-red-200"
                      : "border-slate-300 focus:border-[#EE7600] focus:ring-[#EE7600]/30"
                  }`}
                />
                {errors.firstName && <p className="mt-1 text-xs font-semibold text-red-600" role="alert">{errors.firstName}</p>}
              </div>

              <div>
                <label htmlFor="cust-last-name" className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1.5">
                  Last Name *
                </label>
                <input
                  id="cust-last-name"
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  value={lastName}
                  onChange={(e) => {
                    setLastName(e.target.value);
                    clearFieldError("lastName");
                  }}
                  onBlur={() => setFieldError("lastName", !lastName.trim() ? "Last name is required." : undefined)}
                  aria-invalid={errors.lastName ? "true" : undefined}
                  placeholder="e.g., Dela Cruz"
                  className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#022658] focus:outline-none focus:ring-2 ${
                    errors.lastName
                      ? "border-red-500 focus:ring-red-200"
                      : "border-slate-300 focus:border-[#EE7600] focus:ring-[#EE7600]/30"
                  }`}
                />
                {errors.lastName && <p className="mt-1 text-xs font-semibold text-red-600" role="alert">{errors.lastName}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="cust-email" className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="cust-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={custEmail}
                  onChange={(e) => {
                    setCustEmail(e.target.value);
                    clearFieldError("custEmail");
                  }}
                  onBlur={() => setFieldError("custEmail", validateEmail(custEmail))}
                  aria-invalid={errors.custEmail ? "true" : undefined}
                  placeholder="juan.delacruz@email.com"
                  className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#022658] focus:outline-none focus:ring-2 ${
                    errors.custEmail
                      ? "border-red-500 focus:ring-red-200"
                      : "border-slate-300 focus:border-[#EE7600] focus:ring-[#EE7600]/30"
                  }`}
                />
                {errors.custEmail && <p className="mt-1 text-xs font-semibold text-red-600" role="alert">{errors.custEmail}</p>}
              </div>

              <div>
                <label htmlFor="cust-mobile" className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1.5">
                  Mobile Number *
                </label>
                <input
                  id="cust-mobile"
                  name="mobile"
                  type="tel"
                  autoComplete="tel"
                  value={custMobile}
                  onChange={(e) => {
                    setCustMobile(e.target.value);
                    clearFieldError("custMobile");
                  }}
                  onBlur={() => setFieldError("custMobile", validateMobile(custMobile))}
                  aria-invalid={errors.custMobile ? "true" : undefined}
                  placeholder="0917-123-4567 or +63 917 123 4567"
                  className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#022658] focus:outline-none focus:ring-2 ${
                    errors.custMobile
                      ? "border-red-500 focus:ring-red-200"
                      : "border-slate-300 focus:border-[#EE7600] focus:ring-[#EE7600]/30"
                  }`}
                />
                {errors.custMobile && <p className="mt-1 text-xs font-semibold text-red-600" role="alert">{errors.custMobile}</p>}
              </div>
            </div>

            <PasswordFields
              password={custPassword}
              confirmPassword={custConfirm}
              passwordError={errors.custPassword}
              confirmError={errors.custConfirm}
              onPasswordChange={(val) => {
                setCustPassword(val);
                clearFieldError("custPassword");
              }}
              onConfirmChange={(val) => {
                setCustConfirm(val);
                clearFieldError("custConfirm");
              }}
              onPasswordBlur={() => setFieldError("custPassword", validatePassword(custPassword))}
              onConfirmBlur={() => setFieldError("custConfirm", validateConfirmPassword(custPassword, custConfirm))}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="cust-province" className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1.5">
                  Home Province *
                </label>
                <select
                  id="cust-province"
                  name="province"
                  value={custProvince}
                  onChange={(e) => setCustProvince(e.target.value as BicolProvince)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm font-semibold text-[#022658] focus:border-[#EE7600] focus:outline-none"
                >
                  {BICOL_PROVINCES.map((prov) => (
                    <option key={prov} value={prov}>
                      {prov}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="cust-municipality" className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1.5">
                  Municipality / City (Optional)
                </label>
                <input
                  id="cust-municipality"
                  name="municipality"
                  type="text"
                  value={custMunicipality}
                  onChange={(e) => setCustMunicipality(e.target.value)}
                  placeholder="e.g., Legazpi City, Naga City, Virac"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#022658] focus:border-[#EE7600] focus:outline-none focus:ring-2 focus:ring-[#EE7600]/30"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-2">
                Pasalubong &amp; Product Interests (Optional)
              </span>
              <div className="flex flex-wrap gap-2">
                {PRODUCT_CATEGORIES.map((category) => {
                  const selected = custInterests.includes(category);
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleInterest(category)}
                      className={`rounded-full px-3.5 py-2 text-xs sm:text-sm transition cursor-pointer ${
                        selected
                          ? "bg-[#EE7600] text-white font-bold shadow-xs"
                          : "bg-white hover:bg-[#FBE6BF] text-[#022658] font-semibold border border-[#022658]/15"
                      }`}
                    >
                      {selected ? `✓ ${category}` : category}
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Business Owner Account Credentials */}
            <fieldset className="space-y-4 rounded-2xl bg-white/70 border border-slate-200/80 p-4 sm:p-5">
              <legend className="px-2 text-xs font-extrabold uppercase tracking-wider text-[#EE7600]">
                1. Account Credentials
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="biz-owner" className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1.5">
                    Owner / Authorized Representative *
                  </label>
                  <input
                    id="biz-owner"
                    name="ownerName"
                    type="text"
                    autoComplete="name"
                    value={ownerName}
                    onChange={(e) => {
                      setOwnerName(e.target.value);
                      clearFieldError("ownerName");
                    }}
                    onBlur={() => setFieldError("ownerName", !ownerName.trim() ? "Authorized representative name is required." : undefined)}
                    aria-invalid={errors.ownerName ? "true" : undefined}
                    placeholder="e.g., Maria Santos"
                    className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#022658] focus:outline-none focus:ring-2 ${
                      errors.ownerName ? "border-red-500 focus:ring-red-200" : "border-slate-300 focus:border-[#EE7600] focus:ring-[#EE7600]/30"
                    }`}
                  />
                  {errors.ownerName && <p className="mt-1 text-xs font-semibold text-red-600" role="alert">{errors.ownerName}</p>}
                </div>

                <div>
                  <label htmlFor="biz-mobile" className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1.5">
                    Business Contact Number *
                  </label>
                  <input
                    id="biz-mobile"
                    name="businessMobile"
                    type="tel"
                    autoComplete="tel"
                    value={bizMobile}
                    onChange={(e) => {
                      setBizMobile(e.target.value);
                      clearFieldError("bizMobile");
                    }}
                    onBlur={() => setFieldError("bizMobile", validateMobile(bizMobile))}
                    aria-invalid={errors.bizMobile ? "true" : undefined}
                    placeholder="0917-123-4567 or +63 917 123 4567"
                    className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#022658] focus:outline-none focus:ring-2 ${
                      errors.bizMobile ? "border-red-500 focus:ring-red-200" : "border-slate-300 focus:border-[#EE7600] focus:ring-[#EE7600]/30"
                    }`}
                  />
                  {errors.bizMobile && <p className="mt-1 text-xs font-semibold text-red-600" role="alert">{errors.bizMobile}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="biz-email" className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1.5">
                  Business Email Address *
                </label>
                <input
                  id="biz-email"
                  name="businessEmail"
                  type="email"
                  autoComplete="email"
                  value={bizEmail}
                  onChange={(e) => {
                    setBizEmail(e.target.value);
                    clearFieldError("bizEmail");
                  }}
                  onBlur={() => setFieldError("bizEmail", validateEmail(bizEmail))}
                  aria-invalid={errors.bizEmail ? "true" : undefined}
                  placeholder="orders@mayonpiliartisans.ph"
                  className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#022658] focus:outline-none focus:ring-2 ${
                    errors.bizEmail ? "border-red-500 focus:ring-red-200" : "border-slate-300 focus:border-[#EE7600] focus:ring-[#EE7600]/30"
                  }`}
                />
                {errors.bizEmail && <p className="mt-1 text-xs font-semibold text-red-600" role="alert">{errors.bizEmail}</p>}
              </div>

              <PasswordFields
                password={bizPassword}
                confirmPassword={bizConfirm}
                passwordError={errors.bizPassword}
                confirmError={errors.bizConfirm}
                onPasswordChange={(val) => {
                  setBizPassword(val);
                  clearFieldError("bizPassword");
                }}
                onConfirmChange={(val) => {
                  setBizConfirm(val);
                  clearFieldError("bizConfirm");
                }}
                onPasswordBlur={() => setFieldError("bizPassword", validatePassword(bizPassword))}
                onConfirmBlur={() => setFieldError("bizConfirm", validateConfirmPassword(bizPassword, bizConfirm))}
              />
            </fieldset>

            {/* Business Profile & Classification */}
            <fieldset className="space-y-4 rounded-2xl bg-white/70 border border-slate-200/80 p-4 sm:p-5">
              <legend className="px-2 text-xs font-extrabold uppercase tracking-wider text-[#EE7600]">
                2. Business Profile &amp; Classification
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="biz-name" className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1.5">
                    Registered Business / Store Name *
                  </label>
                  <input
                    id="biz-name"
                    name="businessName"
                    type="text"
                    value={businessName}
                    onChange={(e) => {
                      setBusinessName(e.target.value);
                      clearFieldError("businessName");
                    }}
                    onBlur={() => setFieldError("businessName", !businessName.trim() ? "Registered business or store name is required." : undefined)}
                    aria-invalid={errors.businessName ? "true" : undefined}
                    placeholder="e.g., Daraga Heritage Pili House"
                    className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#022658] focus:outline-none focus:ring-2 ${
                      errors.businessName ? "border-red-500 focus:ring-red-200" : "border-slate-300 focus:border-[#EE7600] focus:ring-[#EE7600]/30"
                    }`}
                  />
                  {errors.businessName && <p className="mt-1 text-xs font-semibold text-red-600" role="alert">{errors.businessName}</p>}
                </div>

                <div>
                  <label htmlFor="biz-kind" className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1.5">
                    Kind of Business *
                  </label>
                  <select
                    id="biz-kind"
                    name="businessKind"
                    value={businessKindId}
                    onChange={(e) => handleBusinessKindChange(e.target.value as BusinessKindId)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm font-semibold text-[#022658] focus:border-[#EE7600] focus:outline-none"
                  >
                    {BUSINESS_KINDS.map((kind) => (
                      <option key={kind.id} value={kind.id}>
                        {kind.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-2">
                  Business Sub-Type Tags ({selectedBusinessKind.label})
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedBusinessKind.subtypes.map((subtype) => {
                    const selected = businessSubtypes.includes(subtype);
                    return (
                      <button
                        key={subtype}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleSubtype(subtype)}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                          selected
                            ? "bg-[#022658] text-[#FBE6BF] shadow-xs"
                            : "bg-white hover:bg-[#FBE6BF] text-[#022658] border border-[#022658]/15"
                        }`}
                      >
                        {selected ? `✓ ${subtype}` : subtype}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="biz-province" className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1.5">
                    Bicol Province *
                  </label>
                  <select
                    id="biz-province"
                    name="businessProvince"
                    value={bizProvince}
                    onChange={(e) => setBizProvince(e.target.value as BicolProvince)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:text-sm font-semibold text-[#022658] focus:border-[#EE7600] focus:outline-none"
                  >
                    {BICOL_PROVINCES.map((prov) => (
                      <option key={prov} value={prov}>
                        {prov}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="biz-address" className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1.5">
                    Town / Barangay &amp; Street Address *
                  </label>
                  <input
                    id="biz-address"
                    name="businessAddress"
                    type="text"
                    value={bizAddress}
                    onChange={(e) => {
                      setBizAddress(e.target.value);
                      clearFieldError("bizAddress");
                    }}
                    onBlur={() => setFieldError("bizAddress", !bizAddress.trim() ? "Complete business address is required." : undefined)}
                    aria-invalid={errors.bizAddress ? "true" : undefined}
                    placeholder="e.g., Rizal St., Brgy. Sagpon, Daraga"
                    className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#022658] focus:outline-none focus:ring-2 ${
                      errors.bizAddress ? "border-red-500 focus:ring-red-200" : "border-slate-300 focus:border-[#EE7600] focus:ring-[#EE7600]/30"
                    }`}
                  />
                  {errors.bizAddress && <p className="mt-1 text-xs font-semibold text-red-600" role="alert">{errors.bizAddress}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="biz-desc" className="block text-xs font-bold uppercase tracking-wider text-[#022658] mb-1.5">
                  Short Business &amp; Product Description *
                </label>
                <textarea
                  id="biz-desc"
                  name="businessDescription"
                  rows={3}
                  value={bizDescription}
                  onChange={(e) => {
                    setBizDescription(e.target.value);
                    clearFieldError("bizDescription");
                  }}
                  onBlur={() =>
                    setFieldError(
                      "bizDescription",
                      !bizDescription.trim() ? "Short business & product description is required." : undefined
                    )
                  }
                  aria-invalid={errors.bizDescription ? "true" : undefined}
                  placeholder="Tell customers about your Bicolano products, heritage craft, and specialties..."
                  className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#022658] focus:outline-none focus:ring-2 ${
                    errors.bizDescription
                      ? "border-red-500 focus:ring-red-200"
                      : "border-slate-300 focus:border-[#EE7600] focus:ring-[#EE7600]/30"
                  }`}
                />
                {errors.bizDescription && <p className="mt-1 text-xs font-semibold text-red-600" role="alert">{errors.bizDescription}</p>}
              </div>
            </fieldset>

            {/* Business Account Plan Selector (Visible Only on Business Owner Tab) */}
            <fieldset className="space-y-3 rounded-2xl bg-white/70 border border-slate-200/80 p-4 sm:p-5">
              <legend className="px-2 text-xs font-extrabold uppercase tracking-wider text-[#EE7600]">
                3. Select Business Account Plan *
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <label
                  className={`relative rounded-2xl border p-4 cursor-pointer transition flex flex-col justify-between gap-2 ${
                    accountPlan === "default"
                      ? "border-[#022658] bg-white ring-2 ring-[#022658]/20 shadow-sm"
                      : "border-slate-200 bg-white/75 hover:border-[#022658]/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block rounded-full bg-[#FBE6BF] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#022658]">
                        Free Forever
                      </span>
                      <span className="block mt-1.5 text-sm font-extrabold text-[#022658]">
                        Default Account
                      </span>
                    </div>
                    <input
                      type="radio"
                      name="accountPlan"
                      value="default"
                      checked={accountPlan === "default"}
                      onChange={() => setAccountPlan("default")}
                      className="mt-1 h-4 w-4 accent-[#022658] cursor-pointer"
                    />
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Standard directory listing, contact details, Pasalubong List bookmarking &amp; Verified Bicol Business badge.
                  </p>
                </label>

                <label
                  className={`relative rounded-2xl border p-4 cursor-pointer transition flex flex-col justify-between gap-2 ${
                    accountPlan === "premium"
                      ? "border-[#F5A800] bg-[#022658] text-white ring-2 ring-[#F5A800] shadow-md"
                      : "border-slate-200 bg-white/75 hover:border-[#EE7600]/60 text-[#022658]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block rounded-full bg-[#EE7600] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                        Most Popular • Early Perks
                      </span>
                      <span
                        className={`block mt-1.5 text-sm font-extrabold ${
                          accountPlan === "premium" ? "text-white" : "text-[#022658]"
                        }`}
                      >
                        Premium Business Account
                      </span>
                    </div>
                    <input
                      type="radio"
                      name="accountPlan"
                      value="premium"
                      checked={accountPlan === "premium"}
                      onChange={() => setAccountPlan("premium")}
                      className="mt-1 h-4 w-4 accent-[#EE7600] cursor-pointer"
                    />
                  </div>
                  <p
                    className={`text-xs leading-relaxed ${
                      accountPlan === "premium" ? "text-[#FBE6BF]" : "text-slate-600"
                    }`}
                  >
                    Priority search placement, &ldquo;Oragon Pick&rdquo; badge, multi-photo gallery, PHP catalog &amp; Hero Spotlight rotation.
                  </p>
                </label>
              </div>
            </fieldset>

            {/* Philippine Business Permit Verification */}
            <fieldset className="space-y-4 rounded-2xl bg-white/70 border border-slate-200/80 p-4 sm:p-5">
              <legend className="px-2 text-xs font-extrabold uppercase tracking-wider text-[#EE7600]">
                4. Philippine Business Permit Verification
              </legend>

              <div className="space-y-3.5">
                {PERMIT_DOCUMENTS.map((doc) => (
                  <PermitUploader
                    key={doc.key}
                    doc={doc}
                    file={permits[doc.key] ?? null}
                    error={errors[`permit_${doc.key}`]}
                    isRecommended={doc.key === "fdaSanitary" && selectedBusinessKind.recommendsFdaSanitary}
                    onFileChange={(file, validationError) => {
                      if (validationError) {
                        setFieldError(`permit_${doc.key}`, validationError);
                        return;
                      }
                      clearFieldError(`permit_${doc.key}`);
                      setPermits((prev) => {
                        const next = { ...prev };
                        if (file) {
                          next[doc.key] = file;
                        } else {
                          delete next[doc.key];
                        }
                        return next;
                      });
                    }}
                  />
                ))}
              </div>
            </fieldset>
          </>
        )}

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#022658]/10">
          <p className="text-xs text-slate-600">
            By submitting, you agree to our Region V marketplace verification and data privacy guidelines.
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-[#EE7600] hover:bg-[#d96b00] disabled:opacity-60 disabled:cursor-not-allowed px-7 py-3.5 text-sm font-bold text-white shadow-md transition cursor-pointer"
          >
            {isSubmitting ? "Submitting Application..." : role === "customer" ? "Complete Customer Pre-Registration" : "Submit Business Application"}
          </button>
        </div>
      </form>
    </section>
  );
}
