import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { BUSINESS } from "../data/business";
import {
  SERVICE_OPTIONS,
  validateEstimateForm,
  type EstimateFormErrors,
  type EstimateFormValues,
} from "../lib/estimateForm";

const EMPTY_VALUES: EstimateFormValues = {
  name: "",
  phone: "",
  service: "",
  description: "",
};

export function EstimateForm() {
  const formId = useId();
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<EstimateFormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<EstimateFormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<keyof EstimateFormValues, boolean>>>(
    {},
  );

  useEffect(() => {
    if (submitted) {
      confirmationRef.current?.focus();
    }
  }, [submitted]);

  function updateField<K extends keyof EstimateFormValues>(
    field: K,
    value: EstimateFormValues[K],
  ) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (errors[field] || touched[field]) {
      setErrors(validateEstimateForm(next).errors);
    }
  }

  function markTouched(field: keyof EstimateFormValues) {
    setTouched((current) => ({ ...current, [field]: true }));
    setErrors(validateEstimateForm(values).errors);
  }

  function focusFirstError(nextErrors: EstimateFormErrors) {
    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.phone) {
      phoneRef.current?.focus();
      return;
    }
    if (nextErrors.service) {
      serviceRef.current?.focus();
      return;
    }
    if (nextErrors.description) {
      descriptionRef.current?.focus();
    }
  }

  function describedBy(field: keyof EstimateFormValues, hintId?: string) {
    const ids = [];
    if (hintId) {
      ids.push(hintId);
    }
    if (errors[field]) {
      ids.push(`${formId}-${field}-error`);
    }
    return ids.length > 0 ? ids.join(" ") : undefined;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateEstimateForm(values);
    setErrors(result.errors);
    setTouched({
      name: true,
      phone: true,
      service: true,
      description: true,
    });

    if (!result.ok) {
      focusFirstError(result.errors);
      return;
    }

    setSubmitted(true);
  }

  return (
    <section className="section section-paper" id="estimate" aria-labelledby="estimate-heading">
      <div className="section-inner estimate-layout">
        <div>
          <h2 id="estimate-heading">Estimate form</h2>
          <p className="section-lead">
            Use this form to preview an estimate request. It does not send a
            message to Rocket Rooter.
          </p>
          <p className="section-lead">
            To reach the shop, call{" "}
            <a href={BUSINESS.phoneTel}>{BUSINESS.phoneDisplay}</a>.
          </p>
        </div>

        {submitted ? (
          <div
            ref={confirmationRef}
            className="confirmation"
            role="status"
            aria-live="polite"
            tabIndex={-1}
          >
            <h3>Preview saved on this page</h3>
            <p>
              Thank you, {values.name.trim()}. This preview did not send your
              request to Rocket Rooter.
            </p>
            <p>
              Call{" "}
              <a href={BUSINESS.phoneTel}>{BUSINESS.phoneDisplay}</a> to reach
              the shop.
            </p>
            <a className="button button-copper" href={BUSINESS.phoneTel}>
              Call Rocket Rooter
            </a>
          </div>
        ) : (
          <form
            className="estimate-form"
            aria-labelledby="estimate-heading"
            noValidate
            onSubmit={handleSubmit}
          >
            <div className="field">
              <label htmlFor={`${formId}-name`}>
                Name <span aria-hidden="true">*</span>
              </label>
              <input
                ref={nameRef}
                id={`${formId}-name`}
                name="name"
                type="text"
                autoComplete="name"
                required
                value={values.name}
                aria-invalid={errors.name ? true : false}
                aria-describedby={describedBy("name")}
                onChange={(event) => updateField("name", event.target.value)}
                onBlur={() => markTouched("name")}
              />
              {errors.name ? (
                <p className="field-error" id={`${formId}-name-error`}>
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label htmlFor={`${formId}-phone`}>
                Phone <span aria-hidden="true">*</span>
              </label>
              <input
                ref={phoneRef}
                id={`${formId}-phone`}
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                value={values.phone}
                aria-invalid={errors.phone ? true : false}
                aria-describedby={describedBy("phone", `${formId}-phone-hint`)}
                onChange={(event) => updateField("phone", event.target.value)}
                onBlur={() => markTouched("phone")}
              />
              <p className="field-hint" id={`${formId}-phone-hint`}>
                Use a 10-digit US number, such as {BUSINESS.phoneDisplay}.
              </p>
              {errors.phone ? (
                <p className="field-error" id={`${formId}-phone-error`}>
                  {errors.phone}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label htmlFor={`${formId}-service`}>
                Service needed <span aria-hidden="true">*</span>
              </label>
              <select
                ref={serviceRef}
                id={`${formId}-service`}
                name="service"
                required
                value={values.service}
                aria-invalid={errors.service ? true : false}
                aria-describedby={describedBy("service")}
                onChange={(event) => updateField("service", event.target.value)}
                onBlur={() => markTouched("service")}
              >
                <option value="">Choose a service</option>
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.service ? (
                <p className="field-error" id={`${formId}-service-error`}>
                  {errors.service}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label htmlFor={`${formId}-description`}>
                Brief issue description <span aria-hidden="true">*</span>
              </label>
              <textarea
                ref={descriptionRef}
                id={`${formId}-description`}
                name="description"
                rows={5}
                required
                value={values.description}
                aria-invalid={errors.description ? true : false}
                aria-describedby={describedBy("description")}
                onChange={(event) => updateField("description", event.target.value)}
                onBlur={() => markTouched("description")}
              />
              {errors.description ? (
                <p className="field-error" id={`${formId}-description-error`}>
                  {errors.description}
                </p>
              ) : null}
            </div>

            <div className="form-actions">
              <button className="button button-copper" type="submit">
                Preview estimate request
              </button>
              <p className="form-disclosure">
                This preview does not email Rocket Rooter.
              </p>
              <p className="form-disclosure">
                Call{" "}
                <a href={BUSINESS.phoneTel}>{BUSINESS.phoneDisplay}</a> to speak
                with the shop.
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
