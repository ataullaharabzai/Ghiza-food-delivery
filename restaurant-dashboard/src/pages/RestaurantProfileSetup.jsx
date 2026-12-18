import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  FileText,
  ImagePlus,
  Store,
  Upload,
} from "lucide-react";

const steps = [
  "Restaurant information",
  "Restaurant operations",
  "Business & payment",
  "Review & submit",
];

const categories = [
  "Fast Food",
  "Traditional Food",
  "Afghan Cuisine",
  "Pizza",
  "Burgers",
  "Bakery",
  "Desserts",
  "Beverages",
  "Other",
];

const initialForm = {
  restaurantName: "",
  logo: null,
  logoPreview: "",
  cover: null,
  coverPreview: "",
  description: "",
  category: "",
  cuisine: "",
  contactNumber: "",
  openingTime: "",
  closingTime: "",
  preparationTime: "",
  minimumOrder: "",
  deliveryAvailable: true,
  pickupAvailable: true,
  deliveryResponsibility: "",
  orderAcceptance: "",
  licenseNumber: "",
  licenseDocument: null,
  identificationDocument: null,
  settlementMethod: "",
  accountHolder: "",
  paymentDetails: "",
  settlementPhone: "",
};

const inputClass =
  "mt-1.5 w-full rounded-xl border border-[#e7dfd2] bg-white px-3.5 py-3 text-sm text-[#292929] outline-none transition placeholder:text-[#9b948b] focus:border-[#ff9500] focus:ring-2 focus:ring-[#ff9500]/15";

function Field({ label, htmlFor, required = false, hint, error, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-sm font-semibold text-[#292929]">
        {label}
        {required && <span className="ml-1 text-[#ff9500]" aria-hidden="true">*</span>}
      </label>
      {children}
      {hint && <p className="mt-1 text-xs text-[#766f66]">{hint}</p>}
      {error && <p className="mt-1.5 text-sm text-red-700">{error}</p>}
    </div>
  );
}

function FileUpload({ label, file, preview, accept, onChange, icon = false }) {
  const inputId = `upload-${label.toLowerCase().replaceAll(" ", "-")}`;

  return (
    <div>
      <label htmlFor={inputId} className="mb-1.5 block text-sm font-semibold text-[#292929]">
        {label}
      </label>
      <label
        htmlFor={inputId}
        className="flex min-h-32 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#d9cbb7] bg-[#fffdf9] text-center transition hover:border-[#ff9500] hover:bg-[#fffaf2]"
      >
        {preview ? (
          <img src={preview} alt={`${label} preview`} className="h-36 w-full object-cover" />
        ) : file ? (
          <div className="flex items-center gap-2 px-4 py-5 text-sm text-[#292929]">
            <FileText size={18} className="shrink-0 text-[#ff9500]" />
            <span className="break-all">{file.name}</span>
          </div>
        ) : (
          <div className="px-4 py-5">
            {icon ? (
              <ImagePlus size={23} className="mx-auto mb-2 text-[#ff9500]" />
            ) : (
              <Upload size={21} className="mx-auto mb-2 text-[#ff9500]" />
            )}
            <span className="block text-sm font-semibold text-[#292929]">Choose a file</span>
            <span className="mt-1 block text-xs text-[#766f66]">Tap to upload</span>
          </div>
        )}
      </label>
      <input
        id={inputId}
        type="file"
        accept={accept}
        onChange={onChange}
        className="sr-only"
      />
      {file && (
        <p className="mt-1.5 truncate text-xs text-[#766f66]" title={file.name}>
          {file.name}
        </p>
      )}
    </div>
  );
}

function ReviewSection({ title, onEdit, children }) {
  return (
    <section className="rounded-2xl border border-[#eee4d5] bg-white p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="font-bold text-[#292929]">{title}</h3>
        <button
          type="button"
          onClick={onEdit}
          className="rounded-lg px-3 py-1.5 text-sm font-semibold text-[#a85f00] hover:bg-[#fff3df] focus:outline-none focus:ring-2 focus:ring-[#ff9500]"
          aria-label={`Edit ${title.toLowerCase()}`}
        >
          Edit
        </button>
      </div>
      {children}
    </section>
  );
}

function SummaryRows({ rows }) {
  return (
    <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
      {rows.map(([label, value]) => (
        <div key={label} className="min-w-0">
          <dt className="text-xs font-medium text-[#766f66]">{label}</dt>
          <dd className="mt-0.5 wrap-break text-sm font-medium text-[#292929]">
            {value || "Not provided"}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function RestaurantProfileSetup() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const previewUrls = useRef([]);

  useEffect(
    () => () => {
      previewUrls.current.forEach((url) => URL.revokeObjectURL(url));
    },
    []
  );

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function updateFile(name, file) {
    if (!file) return;
    const isImage = name === "logo" || name === "cover";
    const preview = isImage ? URL.createObjectURL(file) : "";

    if (preview) previewUrls.current.push(preview);
    setForm((current) => ({
      ...current,
      [name]: file,
      ...(isImage ? { [`${name}Preview`]: preview } : {}),
    }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function validatePhone(value) {
    return /^\d{9}$/.test(value);
  }

  function validateStep(currentStep) {
    const nextErrors = {};

    if (currentStep === 0) {
      if (!form.restaurantName.trim()) nextErrors.restaurantName = "Enter your restaurant name.";
      if (!form.description.trim()) nextErrors.description = "Add a short restaurant description.";
      if (!form.category) nextErrors.category = "Choose a restaurant category.";
      if (!form.cuisine.trim()) nextErrors.cuisine = "Enter your cuisine type.";
      if (!validatePhone(form.contactNumber)) {
        nextErrors.contactNumber = "Enter 9 digits after the +93 country code.";
      }
    }

    if (currentStep === 1) {
      if (!form.openingTime) nextErrors.openingTime = "Choose an opening time.";
      if (!form.closingTime) nextErrors.closingTime = "Choose a closing time.";
      if (!form.preparationTime || Number(form.preparationTime) <= 0) {
        nextErrors.preparationTime = "Enter preparation time in minutes.";
      }
      if (form.minimumOrder === "" || Number(form.minimumOrder) < 0) {
        nextErrors.minimumOrder = "Enter a valid minimum order amount.";
      }
      if (!form.deliveryAvailable && !form.pickupAvailable) {
        nextErrors.services = "Select delivery, pickup, or both.";
      }
      if (form.deliveryAvailable && !form.deliveryResponsibility) {
        nextErrors.deliveryResponsibility = "Choose who handles delivery.";
      }
      if (!form.orderAcceptance) {
        nextErrors.orderAcceptance = "Choose an order acceptance preference.";
      }
    }

    if (currentStep === 2) {
      if (!form.settlementMethod) nextErrors.settlementMethod = "Choose a settlement method.";
      if (!form.accountHolder.trim()) nextErrors.accountHolder = "Enter the account holder name.";
      if (!form.paymentDetails.trim()) nextErrors.paymentDetails = "Enter your payment account details.";
      if (!validatePhone(form.settlementPhone)) {
        nextErrors.settlementPhone = "Enter 9 digits after the +93 country code.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function goNext(event) {
    event.preventDefault();
    if (!validateStep(step)) return;
    setStep((current) => Math.min(current + 1, steps.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goBack() {
    setStep((current) => Math.max(current - 1, 0));
    setErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function submitProfile(event) {
    event.preventDefault();
    if (!acceptedTerms) {
      setSubmitError("Please agree to the terms before submitting.");
      return;
    }
    setSubmitError("");
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function phoneInput(id, name, value, error) {
    return (
      <Field
        label={name === "contactNumber" ? "Restaurant contact number" : "Settlement phone number"}
        htmlFor={id}
        required
        hint="Enter the number without the leading zero."
        error={error}
      >
        <div className="mt-1.5 flex overflow-hidden rounded-xl border border-[#e7dfd2] bg-white focus-within:border-[#ff9500] focus-within:ring-2 focus-within:ring-[#ff9500]/15">
          <span className="flex items-center border-r border-[#e7dfd2] bg-[#fffdf9] px-3 text-sm font-semibold text-[#514a41]">
            +93
          </span>
          <input
            id={id}
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={9}
            value={value}
            onChange={(event) => updateField(name, event.target.value.replace(/\D/g, ""))}
            placeholder="700000000"
            className="min-w-0 flex-1 px-3.5 py-3 text-sm outline-none"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
          />
        </div>
      </Field>
    );
  }

  function renderInformation() {
    return (
      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Restaurant name" htmlFor="restaurantName" required error={errors.restaurantName}>
            <input id="restaurantName" value={form.restaurantName} onChange={(e) => updateField("restaurantName", e.target.value)} className={inputClass} placeholder="e.g. Kabul Kitchen" aria-invalid={Boolean(errors.restaurantName)} />
          </Field>
          <Field label="Restaurant category" htmlFor="category" required error={errors.category}>
            <select id="category" value={form.category} onChange={(e) => updateField("category", e.target.value)} className={inputClass} aria-invalid={Boolean(errors.category)}>
              <option value="">Select a category</option>
              {categories.map((category) => <option key={category}>{category}</option>)}
            </select>
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FileUpload label="Restaurant logo" file={form.logo} preview={form.logoPreview} accept="image/*" icon onChange={(e) => updateFile("logo", e.target.files?.[0])} />
          <FileUpload label="Restaurant cover image" file={form.cover} preview={form.coverPreview} accept="image/*" icon onChange={(e) => updateFile("cover", e.target.files?.[0])} />
        </div>

        <Field label="Restaurant description" htmlFor="description" required error={errors.description}>
          <textarea id="description" rows={4} value={form.description} onChange={(e) => updateField("description", e.target.value)} className={inputClass} placeholder="Tell customers what makes your restaurant special." aria-invalid={Boolean(errors.description)} />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Cuisine type" htmlFor="cuisine" required error={errors.cuisine}>
            <input id="cuisine" value={form.cuisine} onChange={(e) => updateField("cuisine", e.target.value)} className={inputClass} placeholder="e.g. Afghan, Uzbek" aria-invalid={Boolean(errors.cuisine)} />
          </Field>
          {phoneInput("contactNumber", "contactNumber", form.contactNumber, errors.contactNumber)}
        </div>
      </div>
    );
  }

  function renderOperations() {
    return (
      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Opening time" htmlFor="openingTime" required error={errors.openingTime}>
            <input id="openingTime" type="time" value={form.openingTime} onChange={(e) => updateField("openingTime", e.target.value)} className={inputClass} />
          </Field>
          <Field label="Closing time" htmlFor="closingTime" required error={errors.closingTime}>
            <input id="closingTime" type="time" value={form.closingTime} onChange={(e) => updateField("closingTime", e.target.value)} className={inputClass} />
          </Field>
          <Field label="Average preparation time (minutes)" htmlFor="preparationTime" required error={errors.preparationTime}>
            <input id="preparationTime" type="number" min="1" value={form.preparationTime} onChange={(e) => updateField("preparationTime", e.target.value)} className={inputClass} placeholder="30" />
          </Field>
          <Field label="Minimum order amount (AFN)" htmlFor="minimumOrder" required error={errors.minimumOrder}>
            <input id="minimumOrder" type="number" min="0" value={form.minimumOrder} onChange={(e) => updateField("minimumOrder", e.target.value)} className={inputClass} placeholder="200" />
          </Field>
        </div>

        <fieldset>
          <legend className="text-sm font-semibold text-[#292929]">Available services</legend>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {[
              ["deliveryAvailable", "Delivery"],
              ["pickupAvailable", "Pickup"],
            ].map(([name, label]) => (
              <label key={name} className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#e7dfd2] bg-white px-4 py-3 text-sm font-medium">
                <input type="checkbox" checked={form[name]} onChange={(e) => updateField(name, e.target.checked)} className="h-4 w-4 accent-[#ff9500]" />
                {label}
              </label>
            ))}
          </div>
          {errors.services && <p className="mt-1.5 text-sm text-red-700">{errors.services}</p>}
        </fieldset>

        {form.deliveryAvailable && (
          <Field label="Delivery responsibility" htmlFor="deliveryResponsibility" required error={errors.deliveryResponsibility}>
            <select id="deliveryResponsibility" value={form.deliveryResponsibility} onChange={(e) => updateField("deliveryResponsibility", e.target.value)} className={inputClass}>
              <option value="">Choose who delivers orders</option>
              <option value="Restaurant">Restaurant</option>
              <option value="Ghiza">Ghiza</option>
            </select>
          </Field>
        )}

        <Field label="Order acceptance preference" htmlFor="orderAcceptance" required error={errors.orderAcceptance}>
          <select id="orderAcceptance" value={form.orderAcceptance} onChange={(e) => updateField("orderAcceptance", e.target.value)} className={inputClass}>
            <option value="">Choose how orders are accepted</option>
            <option value="Automatic">Automatically accept orders</option>
            <option value="Manual">Manually accept each order</option>
          </select>
        </Field>
      </div>
    );
  }

  function renderBusiness() {
    return (
      <div className="space-y-5">
        <div className="rounded-xl bg-[#fff8ed] p-4 text-sm leading-6 text-[#514a41]">
          Business documents are optional. You can provide them now or add them later.
        </div>
        <Field label="Business license number" htmlFor="licenseNumber">
          <input id="licenseNumber" value={form.licenseNumber} onChange={(e) => updateField("licenseNumber", e.target.value)} className={inputClass} placeholder="Optional" />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <FileUpload label="Business license document (optional)" file={form.licenseDocument} accept=".pdf,image/*" onChange={(e) => updateFile("licenseDocument", e.target.files?.[0])} />
          <FileUpload label="Owner identification document (optional)" file={form.identificationDocument} accept=".pdf,image/*" onChange={(e) => updateFile("identificationDocument", e.target.files?.[0])} />
        </div>
        <Field label="Preferred settlement method" htmlFor="settlementMethod" required error={errors.settlementMethod}>
          <select id="settlementMethod" value={form.settlementMethod} onChange={(e) => updateField("settlementMethod", e.target.value)} className={inputClass}>
            <option value="">Select a settlement method</option>
            <option value="HesabPay">HesabPay</option>
            <option value="Bank Transfer">Bank transfer</option>
            <option value="Other">Other</option>
          </select>
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Account holder name" htmlFor="accountHolder" required error={errors.accountHolder}>
            <input id="accountHolder" value={form.accountHolder} onChange={(e) => updateField("accountHolder", e.target.value)} className={inputClass} placeholder="Name on the account" />
          </Field>
          {phoneInput("settlementPhone", "settlementPhone", form.settlementPhone, errors.settlementPhone)}
        </div>
        <Field label="Payment account details" htmlFor="paymentDetails" required hint="Enter a wallet number, bank account or other settlement details." error={errors.paymentDetails}>
          <textarea id="paymentDetails" rows={3} value={form.paymentDetails} onChange={(e) => updateField("paymentDetails", e.target.value)} className={inputClass} placeholder="Account or wallet details" />
        </Field>
      </div>
    );
  }

  function fileName(file) {
    return file?.name || "Not provided";
  }

  function renderReview() {
    return (
      <div className="space-y-4">
        <ReviewSection title="Restaurant information" onEdit={() => setStep(0)}>
          <div className="mb-4 flex flex-wrap gap-3">
            {form.logoPreview && <img src={form.logoPreview} alt="Restaurant logo" className="h-16 w-16 rounded-xl border border-[#eee4d5] object-cover" />}
            {form.coverPreview && <img src={form.coverPreview} alt="Restaurant cover" className="h-16 w-28 rounded-xl border border-[#eee4d5] object-cover" />}
          </div>
          <SummaryRows rows={[
            ["Restaurant name", form.restaurantName],
            ["Category", form.category],
            ["Cuisine type", form.cuisine],
            ["Restaurant contact", `+93 ${form.contactNumber}`],
            ["Logo", fileName(form.logo)],
            ["Cover image", fileName(form.cover)],
            ["Description", form.description],
          ]} />
        </ReviewSection>

        <ReviewSection title="Restaurant operations" onEdit={() => setStep(1)}>
          <SummaryRows rows={[
            ["Opening time", form.openingTime],
            ["Closing time", form.closingTime],
            ["Preparation time", `${form.preparationTime} minutes`],
            ["Minimum order", `AFN ${form.minimumOrder}`],
            ["Services", [form.deliveryAvailable && "Delivery", form.pickupAvailable && "Pickup"].filter(Boolean).join(" and ")],
            ["Delivery responsibility", form.deliveryAvailable ? form.deliveryResponsibility : "Not applicable"],
            ["Order acceptance", form.orderAcceptance],
          ]} />
        </ReviewSection>

        <ReviewSection title="Business & payment" onEdit={() => setStep(2)}>
          <SummaryRows rows={[
            ["Business license number", form.licenseNumber || "Not provided"],
            ["Business license document", fileName(form.licenseDocument)],
            ["Owner ID document", fileName(form.identificationDocument)],
            ["Settlement method", form.settlementMethod],
            ["Account holder", form.accountHolder],
            ["Payment details", form.paymentDetails],
            ["Settlement phone", `+93 ${form.settlementPhone}`],
          ]} />
        </ReviewSection>

        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#eee4d5] bg-white p-4 text-sm leading-6 text-[#514a41]">
          <input
            type="checkbox"
            checked={acceptedTerms}
            onChange={(event) => {
              setAcceptedTerms(event.target.checked);
              setSubmitError("");
            }}
            className="mt-1 h-4 w-4 shrink-0 accent-[#ff9500]"
          />
          <span>I confirm that the information provided is accurate and agree to Ghiza&apos;s terms and conditions.</span>
        </label>
        {submitError && <p role="alert" className="text-sm font-medium text-red-700">{submitError}</p>}
      </div>
    );
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-[#fff8ed] px-4 py-10 sm:px-6 sm:py-16">
        <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center rounded-3xl border border-[#f1e4d1] bg-white px-6 py-10 text-center shadow-sm sm:px-12">
          <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#fff1d9] text-[#c87500]">
            <CheckCircle2 size={34} aria-hidden="true" />
          </span>
          <h1 className="text-2xl font-bold text-[#292929] sm:text-3xl">Profile submitted</h1>
          <p className="mt-3 max-w-md text-sm leading-6 text-[#766f66] sm:text-base">
            Your restaurant profile has been submitted and is waiting for admin approval. We&apos;ll review the information you provided.
          </p>
          <div className="mt-7 flex items-center gap-2 rounded-full bg-[#fff8ed] px-4 py-2 text-sm font-semibold text-[#8c5100]">
            <Check size={16} aria-hidden="true" />
            Pending admin approval
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fff8ed] px-3 py-6 text-[#292929] sm:px-6 sm:py-10">
      <div className="mx-auto max-w-4xl">
        <header className="mb-6 flex items-center gap-3 sm:mb-8">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#ff9500] text-white">
            <Store size={22} aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#a85f00]">Ghiza for restaurants</p>
            <h1 className="mt-0.5 text-xl font-bold sm:text-2xl">Set up your restaurant profile</h1>
          </div>
        </header>

        <section className="rounded-3xl border border-[#f1e4d1] bg-white p-4 shadow-sm sm:p-7 md:p-8">
          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between gap-3 text-sm">
              <span className="font-semibold text-[#292929]">Step {step + 1} of 4</span>
              <span className="text-right text-[#766f66]">{steps[step]}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[#f2eadf]" role="progressbar" aria-valuemin={1} aria-valuemax={4} aria-valuenow={step + 1} aria-label={`Step ${step + 1} of 4`}>
              <div className="h-full rounded-full bg-[#ff9500] transition-all" style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
            </div>
            <div className="mt-4 hidden grid-cols-4 gap-2 sm:grid">
              {steps.map((label, index) => (
                <div key={label} className={`text-xs ${index === step ? "font-bold text-[#a85f00]" : index < step ? "font-medium text-[#514a41]" : "text-[#9b948b]"}`}>
                  <span className={`mb-1.5 flex h-7 w-7 items-center justify-center rounded-full ${index <= step ? "bg-[#fff1d9] text-[#a85f00]" : "bg-[#f5f2ed] text-[#766f66]"}`}>
                    {index < step ? <Check size={15} aria-hidden="true" /> : index + 1}
                  </span>
                  {label}
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={step === 3 ? submitProfile : goNext} noValidate>
            <div className="mb-6 border-b border-[#f0e8dc] pb-5">
              <h2 className="text-lg font-bold sm:text-xl">{steps[step]}</h2>
              <p className="mt-1 text-sm leading-6 text-[#766f66]">
                {step === 0 && "Add the details customers will see when they find your restaurant."}
                {step === 1 && "Set your hours, services, and how you want to handle orders."}
                {step === 2 && "Add settlement details so payments can be arranged after approval."}
                {step === 3 && "Review your details before sending your profile for approval."}
              </p>
            </div>

            {step === 0 && renderInformation()}
            {step === 1 && renderOperations()}
            {step === 2 && renderBusiness()}
            {step === 3 && renderReview()}

            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#f0e8dc] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={goBack}
                disabled={step === 0}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#e7dfd2] px-5 text-sm font-semibold text-[#514a41] transition hover:bg-[#fffaf2] disabled:invisible"
              >
                <ArrowLeft size={17} aria-hidden="true" />
                Back
              </button>
              <button
                type="submit"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#ff9500] px-5 text-sm font-bold text-white transition hover:bg-[#e98500] focus:outline-none focus:ring-4 focus:ring-[#ff9500]/25"
              >
                {step === 3 ? "Submit profile" : "Continue"}
                {step < 3 && <ArrowRight size={17} aria-hidden="true" />}
              </button>
            </div>
          </form>
        </section>
        <p className="mt-4 text-center text-xs leading-5 text-[#766f66]">
          Your progress stays on this page while you move between steps.
        </p>
      </div>
    </main>
  );
}

export default RestaurantProfileSetup;
