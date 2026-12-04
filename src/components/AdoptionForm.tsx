import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { PetProfile } from '../data/pets';

interface AdoptionFormProps {
  pets: PetProfile[];
  selectedPetId: string;
  onSelectPetId: (id: string) => void;
  onApplicationSubmitted: (petId: string, receipt: AdoptionReceipt) => void;
}

export interface AdoptionReceipt {
  referenceId: string;
  petId: string;
  petName: string;
  applicantName: string;
  applicantEmail: string;
  submittedAt: string;
}

interface FormValues {
  petId: string;
  fullName: string;
  email: string;
  phone: string;
  applicantAge: string;
  homeType: string;
  otherPets: string;
  reason: string;
  agreedToTerms: boolean;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES = (petId: string): FormValues => ({
  petId,
  fullName: '',
  email: '',
  phone: '',
  applicantAge: '',
  homeType: '',
  otherPets: 'None',
  reason: '',
  agreedToTerms: false,
});

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.petId.trim()) {
    errors.petId = 'Please choose a companion you would like to adopt.';
  }

  const trimmedName = values.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Full name is required.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Please enter at least 2 characters for your full name.';
  } else if (!/^[a-zA-Z\s'-]+$/.test(trimmedName)) {
    errors.fullName = 'Full name may only contain letters, spaces, apostrophes, or hyphens.';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address (for example, name@example.com).';
  }

  const digitsOnly = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Phone number is required.';
  } else if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Enter a valid phone number containing 10 to 15 digits.';
  }

  const parsedAge = Number(values.applicantAge);
  if (!values.applicantAge.trim()) {
    errors.applicantAge = 'Applicant age is required.';
  } else if (!Number.isInteger(parsedAge) || parsedAge < 18 || parsedAge > 110) {
    errors.applicantAge = 'Adopters must be at least 18 years old (enter a valid age 18–110).';
  }

  if (!values.homeType) {
    errors.homeType = 'Select your current housing type.';
  }

  const trimmedReason = values.reason.trim();
  if (!trimmedReason) {
    errors.reason = 'Please tell us briefly about your home and daily routine.';
  } else if (trimmedReason.length < 20) {
    errors.reason = `Please write at least 20 characters (${trimmedReason.length}/20 entered).`;
  }

  if (!values.agreedToTerms) {
    errors.agreedToTerms = 'Please confirm that your details are accurate and you consent to a brief sanctuary review.';
  }

  return errors;
}

export const AdoptionForm: React.FC<AdoptionFormProps> = ({
  pets,
  selectedPetId,
  onSelectPetId,
  onApplicationSubmitted,
}) => {
  const [values, setValues] = useState<FormValues>(() => INITIAL_VALUES(selectedPetId));
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [receipt, setReceipt] = useState<AdoptionReceipt | null>(null);

  useEffect(() => {
    setValues((prev) => ({ ...prev, petId: selectedPetId }));
    if (submitAttempted || touched.petId) {
      setErrors((prev) => {
        const next = validateForm({ ...values, petId: selectedPetId });
        return { ...prev, petId: next.petId };
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPetId]);

  const selectedPet = pets.find((p) => p.id === values.petId);

  const handleFieldChange = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);
    if (field === 'petId' && typeof value === 'string') {
      onSelectPetId(value);
    }

    if (submitAttempted || touched[field]) {
      const nextErrors = validateForm(nextValues);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateForm(values);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitAttempted(true);

    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    const errorKeys = Object.keys(validationErrors) as (keyof FormValues)[];
    if (errorKeys.length > 0) {
      const firstInvalidEl = document.getElementById(`field-${errorKeys[0]}`);
      firstInvalidEl?.focus();
      return;
    }

    const chosenPet = pets.find((p) => p.id === values.petId);
    const newReceipt: AdoptionReceipt = {
      referenceId: `PH-${Math.floor(100000 + Math.random() * 900000)}`,
      petId: values.petId,
      petName: chosenPet ? chosenPet.name : 'Selected Companion',
      applicantName: values.fullName.trim(),
      applicantEmail: values.email.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    };

    setReceipt(newReceipt);
    onApplicationSubmitted(values.petId, newReceipt);
  };

  const handleReset = () => {
    setReceipt(null);
    setValues(INITIAL_VALUES(selectedPetId || pets[0].id));
    setTouched({});
    setErrors({});
    setSubmitAttempted(false);
  };

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <section id="adoption-form" className="border-t border-slate-200 bg-[#F8FAFC]">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#1B4332]">Adoption Application</p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-slate-900 [text-wrap:balance]">
              Apply to welcome a companion home
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              All fields are validated before submission so our sanctuary coordinators receive
              complete contact and household details right away.
            </p>

            {selectedPet && (
              <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="flex items-center gap-4 p-4">
                  <img
                    src={selectedPet.imageUrl}
                    alt={selectedPet.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-20 w-24 rounded-lg object-cover shrink-0 bg-slate-100"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500">
                      Currently Selected Companion
                    </p>
                    <p className="mt-0.5 font-display text-xl font-semibold text-slate-900 truncate">
                      {selectedPet.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {selectedPet.type} · {selectedPet.breed} · {selectedPet.ageLabel} ·{' '}
                      <span className="tabular-nums font-semibold text-slate-900">
                        ${selectedPet.adoptionFee} fee
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            <dl className="mt-8 space-y-3 border-t border-slate-200 pt-6 text-sm text-slate-600">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Minimum Adopter Age</dt>
                <dd className="font-medium text-slate-900 tabular-nums">18 years</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Included Care</dt>
                <dd className="font-medium text-slate-900">Vaccinations, Microchip &amp; Wellness Exam</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Review Timeline</dt>
                <dd className="font-medium text-slate-900 tabular-nums">Within 48 hours</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            {receipt ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl border border-emerald-200 bg-white p-8 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#1B4332]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#1B4332] tabular-nums">
                      Confirmation #{receipt.referenceId}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-slate-900">
                      Adoption application submitted for {receipt.petName}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      Thank you, <strong className="font-semibold text-slate-900">{receipt.applicantName}</strong>.
                      We have recorded your inquiry and sent confirmation details to{' '}
                      <strong className="font-semibold text-slate-900">{receipt.applicantEmail}</strong> on{' '}
                      {receipt.submittedAt}. A coordinator will reach out within 48 hours to
                      arrange a sanctuary visit.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-6">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-lg bg-[#1B4332] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                  >
                    Submit Another Application
                  </button>
                  <a
                    href="#browse-pets"
                    className="text-sm font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-slate-900"
                  >
                    Return to Pet Profiles
                  </a>
                </div>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={handleSubmit}
                className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs"
              >
                {submitAttempted && errorCount > 0 && (
                  <div
                    role="alert"
                    className="mb-6 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">
                        Please fix {errorCount} {errorCount === 1 ? 'field' : 'fields'} before submitting:
                      </p>
                      <p className="mt-0.5 text-xs text-red-800">
                        Check the highlighted inputs below for specific formatting instructions.
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="field-petId"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Companion You Are Applying For <span className="text-red-700">*</span>
                    </label>
                    <select
                      id="field-petId"
                      value={values.petId}
                      onChange={(e) => handleFieldChange('petId', e.target.value)}
                      onBlur={() => handleBlur('petId')}
                      aria-invalid={Boolean(errors.petId)}
                      aria-describedby={errors.petId ? 'error-petId' : undefined}
                      className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1B4332] ${
                        errors.petId ? 'border-red-500' : 'border-slate-300'
                      }`}
                    >
                      <option value="">Select a pet...</option>
                      {pets.map((pet) => (
                        <option key={pet.id} value={pet.id}>
                          {pet.name} — {pet.type} ({pet.breed}, {pet.ageLabel})
                        </option>
                      ))}
                    </select>
                    {errors.petId && (
                      <p id="error-petId" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.petId}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="field-fullName"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Full Name <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="field-fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Clara Henderson"
                      value={values.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      onBlur={() => handleBlur('fullName')}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                      className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1B4332] ${
                        errors.fullName ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.fullName && (
                      <p id="error-fullName" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="field-email"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Email Address <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="field-email"
                      type="email"
                      autoComplete="email"
                      placeholder="clara@example.com"
                      value={values.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1B4332] ${
                        errors.email ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="field-phone"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Phone Number <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="field-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="(503) 555-0194"
                      value={values.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      onBlur={() => handleBlur('phone')}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1B4332] ${
                        errors.phone ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.phone && (
                      <p id="error-phone" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="field-applicantAge"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Your Age (18+) <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="field-applicantAge"
                      type="number"
                      min={18}
                      max={110}
                      placeholder="29"
                      value={values.applicantAge}
                      onChange={(e) => handleFieldChange('applicantAge', e.target.value)}
                      onBlur={() => handleBlur('applicantAge')}
                      aria-invalid={Boolean(errors.applicantAge)}
                      aria-describedby={errors.applicantAge ? 'error-applicantAge' : undefined}
                      className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1B4332] ${
                        errors.applicantAge ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.applicantAge && (
                      <p id="error-applicantAge" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.applicantAge}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="field-homeType"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Housing Type <span className="text-red-700">*</span>
                    </label>
                    <select
                      id="field-homeType"
                      value={values.homeType}
                      onChange={(e) => handleFieldChange('homeType', e.target.value)}
                      onBlur={() => handleBlur('homeType')}
                      aria-invalid={Boolean(errors.homeType)}
                      aria-describedby={errors.homeType ? 'error-homeType' : undefined}
                      className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1B4332] ${
                        errors.homeType ? 'border-red-500' : 'border-slate-300'
                      }`}
                    >
                      <option value="">Select housing...</option>
                      <option value="House with Yard">House with Yard</option>
                      <option value="Townhouse">Townhouse</option>
                      <option value="Apartment / Condo">Apartment / Condo</option>
                    </select>
                    {errors.homeType && (
                      <p id="error-homeType" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.homeType}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="field-otherPets"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Other Pets at Home
                    </label>
                    <select
                      id="field-otherPets"
                      value={values.otherPets}
                      onChange={(e) => handleFieldChange('otherPets', e.target.value)}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1B4332]"
                    >
                      <option value="None">None</option>
                      <option value="Dog(s)">Dog(s)</option>
                      <option value="Cat(s)">Cat(s)</option>
                      <option value="Small Pets">Small Pets</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="field-reason"
                        className="block text-sm font-semibold text-slate-900"
                      >
                        Daily Routine &amp; Care Plan <span className="text-red-700">*</span>
                      </label>
                      <span className="text-xs text-slate-500 tabular-nums">
                        {values.reason.trim().length} / 20 min chars
                      </span>
                    </div>
                    <textarea
                      id="field-reason"
                      rows={4}
                      placeholder="Describe your work schedule, outdoor access, and why this companion is a great match for your home..."
                      value={values.reason}
                      onChange={(e) => handleFieldChange('reason', e.target.value)}
                      onBlur={() => handleBlur('reason')}
                      aria-invalid={Boolean(errors.reason)}
                      aria-describedby={errors.reason ? 'error-reason' : undefined}
                      className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1B4332] ${
                        errors.reason ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.reason && (
                      <p id="error-reason" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.reason}</span>
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <div className="flex items-start gap-3">
                      <input
                        id="field-agreedToTerms"
                        type="checkbox"
                        checked={values.agreedToTerms}
                        onChange={(e) => handleFieldChange('agreedToTerms', e.target.checked)}
                        onBlur={() => handleBlur('agreedToTerms')}
                        aria-invalid={Boolean(errors.agreedToTerms)}
                        aria-describedby={errors.agreedToTerms ? 'error-agreedToTerms' : undefined}
                        className="mt-1 h-4 w-4 rounded border-slate-300 text-[#1B4332] focus:ring-[#1B4332]"
                      />
                      <label htmlFor="field-agreedToTerms" className="text-sm text-slate-600">
                        I confirm that the information above is accurate and agree to a brief
                        sanctuary meet-and-greet prior to finalizing adoption.
                      </label>
                    </div>
                    {errors.agreedToTerms && (
                      <p id="error-agreedToTerms" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.agreedToTerms}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-end gap-4 border-t border-slate-100 pt-6">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 whitespace-nowrap transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                  >
                    Clear Form
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                  >
                    Submit Adoption Application
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
