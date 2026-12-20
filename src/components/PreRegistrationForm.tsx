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

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

const PH_MOBILE_REGEX = /^(?:\+63[\s-]?|0)9\d{2}[\s-]?\d{3}[\s-]?\d{4}$/;

function evaluatePasswordStrength(password: string): {
  score: number;
  label: string;
  barClass: string;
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

  if (score <= 1) {
    return { score: 1, label: "Weak", barClass: "bg-red-500" };
  }
  if (score === 2) {
    return { score: 2, label: "Fair", barClass: "bg-[#F5A800]" };
  }
  if (score === 3) {
    return { score: 3, label: "Strong", barClass: "bg-emerald-500" };
  }
  return { score: 4, label: "Very strong", barClass: "bg-emerald-600" };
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
  const pwHintId = useId();
  const pwErrId = useId();
  const confirmId = useId();
  const confirmErrId = useId();
  const strength = evaluatePasswordStrength(password);

  const inputBase =
    "w-full rounded-md border bg-white px-3 py-2 pr-14 text-base sm:text-sm text-primary placeholder-slate-400 focus:outline-none";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
      <div>
        <label htmlFor={pwId} className="block text-xs font-semibold text-primary mb-1.5">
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
            aria-describedby={passwordError ? `${pwHintId} ${pwErrId}` : pwHintId}
            placeholder="Create a password"
            className={`${inputBase} ${
              passwordError
                ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                : "border-slate-300 focus:border-primary focus:ring-1 focus:ring-primary"
            }`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-pressed={showPassword}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded px-2 py-1 text-xs font-medium text-slate-600 hover:text-primary hover:bg-slate-100 cursor-pointer"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <p id={pwHintId} className="mt-1.5 text-xs text-slate-500 text-left">
          At least 8 characters, 1 uppercase letter, and 1 number.
        </p>

        {password.length > 0 && (
          <div className="mt-2 flex items-center gap-1.5">
            {[1, 2, 3, 4].map((step) => (
              <span
                key={step}
                className={`h-1 flex-1 rounded-sm transition-colors ${
                  strength.score >= step ? strength.barClass : "bg-slate-200"
                }`}
              />
            ))}
            <span className="text-[11px] font-medium text-slate-600 ml-1">{strength.label}</span>
          </div>
        )}

        {passwordError && (
          <p id={pwErrId} className="mt-1 text-xs font-medium text-red-600" role="alert">
            {passwordError}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={confirmId} className="block text-xs font-semibold text-primary mb-1.5">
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
            placeholder="Re-enter password"
            className={`${inputBase} ${
              confirmError
                ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                : "border-slate-300 focus:border-primary focus:ring-1 focus:ring-primary"
            }`}
          />
          <button
            type="button"
            onClick={() => setShowConfirm((prev) => !prev)}
            aria-pressed={showConfirm}
            aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded px-2 py-1 text-xs font-medium text-slate-600 hover:text-primary hover:bg-slate-100 cursor-pointer"
          >
            {showConfirm ? "Hide" : "Show"}
          </button>
        </div>
        {confirmError && (
          <p id={confirmErrId} className="mt-1.5 text-xs font-medium text-red-600" role="alert">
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
  onComplete?: (confirmation: RegistrationConfirmation) => void;
}

export function PreRegistrationForm({
  initialRole = "customer",
  initialPlan = "default",
  onSuccessToast,
  onComplete,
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
    if (!EMAIL_REGEX.test(trimmed)) return "Enter a valid email address (e.g., juan@bicolcraft.ph).";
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
    if (!val) return "Enter a password.";
    if (val.length < 8) return "Password must be at least 8 characters.";
    if (!/[A-Z]/.test(val)) return "Include at least 1 uppercase letter.";
    if (!/\d/.test(val)) return "Include at least 1 number.";
    return undefined;
  };

  const validateConfirmPassword = (pw: string, confirm: string): string | undefined => {
    if (!confirm) return "Confirm your password.";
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
      if (!businessName.trim()) nextErrors.businessName = "Business or store name is required.";
      if (!bizAddress.trim()) nextErrors.bizAddress = "Complete business address is required.";
      if (!bizDescription.trim()) nextErrors.bizDescription = "Short business description is required.";

      PERMIT_DOCUMENTS.forEach((doc) => {
        if (doc.required && !permits[doc.key]) {
          nextErrors[`permit_${doc.key}`] = `${doc.title} is required.`;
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
      onSuccessToast?.(`Pre-registration submitted. Ref: ${result.referenceId}`);
      onComplete?.(result);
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

  const inputStyle = (hasError: boolean) =>
    `w-full rounded-md border bg-white px-3 py-2 text-base sm:text-sm text-primary placeholder-slate-400 focus:outline-none ${
      hasError
        ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500"
        : "border-slate-300 focus:border-primary focus:ring-1 focus:ring-primary"
    }`;

  // Application Confirmation Card
  if (confirmation) {
    return (
      <section
        aria-labelledby="confirmation-heading"
        className="rounded-md bg-white border border-border p-6 sm:p-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
          <div>
            <p className="text-xs font-semibold text-slate-500">
              {confirmation.roleLabel}
              {confirmation.accountPlan ? ` · ${BUSINESS_PLAN_LABELS[confirmation.accountPlan]}` : ""}
            </p>
            <h1 id="confirmation-heading" className="mt-1 text-2xl font-extrabold text-primary">
              Pre-registration received
            </h1>
          </div>

          <div className="rounded-md bg-surface border border-border px-4 py-2.5 text-left sm:text-right shrink-0">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Reference ID
            </span>
            <span className="text-base font-mono font-bold text-primary">
              {confirmation.referenceId}
            </span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-md bg-surface border border-border p-4">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Applicant</span>
            <p className="text-sm font-bold text-primary mt-1">{confirmation.applicantName}</p>
            <p className="text-xs text-slate-600 mt-1">{confirmation.email}</p>
            <p className="text-xs text-slate-600">{confirmation.mobile}</p>
          </div>

          <div className="rounded-md bg-surface border border-border p-4 space-y-2">
            {confirmation.summaryLines.map((line) => (
              <div key={line.label}>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {line.label}:{" "}
                </span>
                <span className="text-xs sm:text-sm font-medium text-primary">{line.value}</span>
              </div>
            ))}
          </div>
        </div>

        {confirmation.uploadedPermits.length > 0 && (
          <div className="mt-5 rounded-md bg-surface border border-border p-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
              Submitted Business Permits ({confirmation.uploadedPermits.length})
            </h2>
            <ul className="space-y-2">
              {confirmation.uploadedPermits.map((doc) => (
                <li
                  key={doc.title}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-white border border-border px-3 py-2 text-xs"
                >
                  <span className="font-semibold text-primary">{doc.title}</span>
                  <span className="font-mono text-slate-600">{doc.fileName}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center rounded-md border border-slate-300 bg-white hover:bg-surface px-5 py-2.5 text-sm font-semibold text-primary transition-colors"
          >
            Back to Directory
          </Link>
          <button
            type="button"
            onClick={handleRegisterAnother}
            className="w-full sm:w-auto rounded-md bg-accent hover:bg-accent-hover px-5 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
          >
            Register Another Account
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-md bg-white border border-border p-5 sm:p-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-primary">
          Pre-register
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-slate-600">
          Sign up as a customer or list your business in Bicol.
        </p>
      </div>

      {/* Underline Role Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Registration Account Type"
        className="mt-6 flex items-center gap-6 border-b border-border"
      >
        <button
          type="button"
          role="tab"
          aria-selected={role === "customer"}
          onClick={() => handleRoleSwitch("customer")}
          className={`pb-3 text-sm font-semibold border-b-2 -mb-px transition-colors cursor-pointer ${
            role === "customer"
              ? "border-accent text-primary"
              : "border-transparent text-slate-500 hover:text-primary"
          }`}
        >
          Apply as a Customer
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={role === "business"}
          onClick={() => handleRoleSwitch("business")}
          className={`pb-3 text-sm font-semibold border-b-2 -mb-px transition-colors cursor-pointer ${
            role === "business"
              ? "border-accent text-primary"
              : "border-transparent text-slate-500 hover:text-primary"
          }`}
        >
          Apply as a Business Owner
        </button>
      </div>

      {/* Form */}
      <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-5">
        {role === "customer" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: Account Information */}
            <fieldset className="lg:col-span-6 space-y-4 rounded-md border border-border p-4 sm:p-5">
              <legend className="px-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                1. Account Information
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="cust-first-name" className="block text-xs font-semibold text-primary mb-1.5">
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
                  className={inputStyle(Boolean(errors.firstName))}
                />
                {errors.firstName && <p className="mt-1 text-xs font-medium text-red-600" role="alert">{errors.firstName}</p>}
              </div>

              <div>
                <label htmlFor="cust-last-name" className="block text-xs font-semibold text-primary mb-1.5">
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
                  className={inputStyle(Boolean(errors.lastName))}
                />
                {errors.lastName && <p className="mt-1 text-xs font-medium text-red-600" role="alert">{errors.lastName}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="cust-email" className="block text-xs font-semibold text-primary mb-1.5">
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
                  className={inputStyle(Boolean(errors.custEmail))}
                />
                {errors.custEmail && <p className="mt-1 text-xs font-medium text-red-600" role="alert">{errors.custEmail}</p>}
              </div>

              <div>
                <label htmlFor="cust-mobile" className="block text-xs font-semibold text-primary mb-1.5">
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
                  placeholder="0917-123-4567"
                  className={inputStyle(Boolean(errors.custMobile))}
                />
                {errors.custMobile && <p className="mt-1 text-xs font-medium text-red-600" role="alert">{errors.custMobile}</p>}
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
            </fieldset>

            {/* Right Column: Location & Interests */}
            <fieldset className="lg:col-span-6 space-y-4 rounded-md border border-border p-4 sm:p-5">
              <legend className="px-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                2. Location &amp; Interests
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="cust-province" className="block text-xs font-semibold text-primary mb-1.5">
                  Home Province *
                </label>
                <select
                  id="cust-province"
                  name="province"
                  value={custProvince}
                  onChange={(e) => setCustProvince(e.target.value as BicolProvince)}
                  className={inputStyle(false)}
                >
                  {BICOL_PROVINCES.map((prov) => (
                    <option key={prov} value={prov}>
                      {prov}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="cust-municipality" className="block text-xs font-semibold text-primary mb-1.5">
                  Municipality / City (Optional)
                </label>
                <input
                  id="cust-municipality"
                  name="municipality"
                  type="text"
                  value={custMunicipality}
                  onChange={(e) => setCustMunicipality(e.target.value)}
                  placeholder="e.g., Legazpi City, Naga City"
                  className={inputStyle(false)}
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-primary mb-2">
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
                      className={`rounded-md px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                        selected
                          ? "border-primary bg-primary text-white"
                          : "border-slate-300 bg-white hover:bg-surface text-slate-700"
                      }`}
                    >
                      {selected ? `✓ ${category}` : category}
                    </button>
                  );
                })}
              </div>
            </div>
            </fieldset>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Half: Account Credentials, Business Details & Plan */}
            <div className="lg:col-span-6 space-y-5">
              {/* Business Owner Account Credentials */}
            <fieldset className="space-y-4 rounded-md border border-border p-4 sm:p-5">
              <legend className="px-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                1. Account Credentials
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="biz-owner" className="block text-xs font-semibold text-primary mb-1.5">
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
                    onBlur={() => setFieldError("ownerName", !ownerName.trim() ? "Representative name is required." : undefined)}
                    aria-invalid={errors.ownerName ? "true" : undefined}
                    placeholder="e.g., Maria Santos"
                    className={inputStyle(Boolean(errors.ownerName))}
                  />
                  {errors.ownerName && <p className="mt-1 text-xs font-medium text-red-600" role="alert">{errors.ownerName}</p>}
                </div>

                <div>
                  <label htmlFor="biz-mobile" className="block text-xs font-semibold text-primary mb-1.5">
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
                    placeholder="0917-123-4567"
                    className={inputStyle(Boolean(errors.bizMobile))}
                  />
                  {errors.bizMobile && <p className="mt-1 text-xs font-medium text-red-600" role="alert">{errors.bizMobile}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="biz-email" className="block text-xs font-semibold text-primary mb-1.5">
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
                  placeholder="orders@mayonpili.ph"
                  className={inputStyle(Boolean(errors.bizEmail))}
                />
                {errors.bizEmail && <p className="mt-1 text-xs font-medium text-red-600" role="alert">{errors.bizEmail}</p>}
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
            <fieldset className="space-y-4 rounded-md border border-border p-4 sm:p-5">
              <legend className="px-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                2. Business Details
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="biz-name" className="block text-xs font-semibold text-primary mb-1.5">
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
                    onBlur={() => setFieldError("businessName", !businessName.trim() ? "Business or store name is required." : undefined)}
                    aria-invalid={errors.businessName ? "true" : undefined}
                    placeholder="e.g., Daraga Pili House"
                    className={inputStyle(Boolean(errors.businessName))}
                  />
                  {errors.businessName && <p className="mt-1 text-xs font-medium text-red-600" role="alert">{errors.businessName}</p>}
                </div>

                <div>
                  <label htmlFor="biz-kind" className="block text-xs font-semibold text-primary mb-1.5">
                    Kind of Business *
                  </label>
                  <select
                    id="biz-kind"
                    name="businessKind"
                    value={businessKindId}
                    onChange={(e) => handleBusinessKindChange(e.target.value as BusinessKindId)}
                    className={inputStyle(false)}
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
                <span className="block text-xs font-semibold text-primary mb-2">
                  Sub-Type Tags ({selectedBusinessKind.label})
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
                        className={`rounded-md px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                          selected
                            ? "border-primary bg-primary text-white"
                            : "border-slate-300 bg-white hover:bg-surface text-slate-700"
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
                  <label htmlFor="biz-province" className="block text-xs font-semibold text-primary mb-1.5">
                    Bicol Province *
                  </label>
                  <select
                    id="biz-province"
                    name="businessProvince"
                    value={bizProvince}
                    onChange={(e) => setBizProvince(e.target.value as BicolProvince)}
                    className={inputStyle(false)}
                  >
                    {BICOL_PROVINCES.map((prov) => (
                      <option key={prov} value={prov}>
                        {prov}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="biz-address" className="block text-xs font-semibold text-primary mb-1.5">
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
                    className={inputStyle(Boolean(errors.bizAddress))}
                  />
                  {errors.bizAddress && <p className="mt-1 text-xs font-medium text-red-600" role="alert">{errors.bizAddress}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="biz-desc" className="block text-xs font-semibold text-primary mb-1.5">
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
                      !bizDescription.trim() ? "Short business description is required." : undefined
                    )
                  }
                  aria-invalid={errors.bizDescription ? "true" : undefined}
                  placeholder="Describe the products or services you sell..."
                  className={inputStyle(Boolean(errors.bizDescription))}
                />
                {errors.bizDescription && <p className="mt-1 text-xs font-medium text-red-600" role="alert">{errors.bizDescription}</p>}
              </div>
            </fieldset>

            {/* Business Account Plan Selector (Visible Only on Business Owner Tab) */}
            <fieldset className="space-y-3 rounded-md border border-border p-4 sm:p-5">
              <legend className="px-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                3. Select Account Plan *
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <label
                  className={`rounded-md border p-4 cursor-pointer transition-colors flex flex-col justify-between gap-2 ${
                    accountPlan === "default"
                      ? "border-primary bg-surface ring-1 ring-primary"
                      : "border-border bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="block text-sm font-bold text-primary">
                        Default Account
                      </span>
                      <span className="block text-xs font-medium text-slate-500 mt-0.5">
                        Free
                      </span>
                    </div>
                    <input
                      type="radio"
                      name="accountPlan"
                      value="default"
                      checked={accountPlan === "default"}
                      onChange={() => setAccountPlan("default")}
                      className="mt-1 h-4 w-4 accent-primary cursor-pointer"
                    />
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Standard directory listing, contact details, Pasalubong List bookmarking, and verified badge.
                  </p>
                </label>

                <label
                  className={`rounded-md border border-t-2 border-t-primary p-4 cursor-pointer transition-colors flex flex-col justify-between gap-2 ${
                    accountPlan === "premium"
                      ? "border-primary bg-surface ring-1 ring-primary"
                      : "border-border bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="block text-sm font-bold text-primary">
                        Premium Business Account
                      </span>
                      <span className="block text-xs font-medium text-slate-500 mt-0.5">
                        Paid plan · pricing announced at launch
                      </span>
                    </div>
                    <input
                      type="radio"
                      name="accountPlan"
                      value="premium"
                      checked={accountPlan === "premium"}
                      onChange={() => setAccountPlan("premium")}
                      className="mt-1 h-4 w-4 accent-primary cursor-pointer"
                    />
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Higher search placement, multiple photos, menu or product list with PHP prices, and homepage promos.
                  </p>
                </label>
              </div>
            </fieldset>

            </div>

            {/* Right Half: Business Permit Uploads */}
            <div className="lg:col-span-6">
              {/* Philippine Business Permit Verification */}
              <fieldset className="space-y-3 rounded-md border border-border p-4 sm:p-5">
                <legend className="px-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  4. Business Permit Uploads
                </legend>

                <div className="space-y-3">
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
            </div>
          </div>
        )}

        <div className="border-t border-border pt-4 mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-xs text-slate-500">
            By submitting, you agree to our Bicol directory verification and privacy terms.
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center rounded-md bg-accent hover:bg-accent-hover disabled:opacity-60 disabled:cursor-not-allowed px-6 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
          >
            {isSubmitting
              ? "Submitting..."
              : role === "customer"
              ? "Complete Customer Pre-Registration"
              : "Submit Business Application"}
          </button>
        </div>
      </form>
    </section>
  );
}
