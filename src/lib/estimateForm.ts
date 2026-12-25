export const SERVICE_OPTIONS = [
  { value: "emergency", label: "Emergency Plumbing Response" },
  { value: "water-heater", label: "Water Heater Replacement & Repair" },
  { value: "general", label: "General Residential Plumbing" },
] as const;

export type ServiceValue = (typeof SERVICE_OPTIONS)[number]["value"];

export type EstimateFormValues = {
  name: string;
  phone: string;
  service: string;
  description: string;
};

export type EstimateFormErrors = Partial<
  Record<keyof EstimateFormValues, string>
>;

const SERVICE_VALUES = new Set<string>(
  SERVICE_OPTIONS.map((option) => option.value),
);

export function digitsOnly(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function isValidUsPhone(phone: string): boolean {
  const digits = digitsOnly(phone);
  if (digits.length === 10) {
    return true;
  }
  return digits.length === 11 && digits.startsWith("1");
}

export function validateEstimateForm(values: EstimateFormValues): {
  ok: boolean;
  errors: EstimateFormErrors;
} {
  const errors: EstimateFormErrors = {};
  const name = values.name.trim();
  const phone = values.phone.trim();
  const description = values.description.trim();

  if (!name) {
    errors.name = "Enter your name.";
  } else if (name.length < 2) {
    errors.name = "Enter a name with at least 2 characters.";
  }

  if (!phone) {
    errors.phone = "Enter a phone number.";
  } else if (!isValidUsPhone(phone)) {
    errors.phone = "Enter a 10-digit US phone number.";
  }

  if (!SERVICE_VALUES.has(values.service)) {
    errors.service = "Choose the service you need.";
  }

  if (!description) {
    errors.description = "Describe the plumbing issue.";
  } else if (description.length < 10) {
    errors.description = "Describe the issue in at least 10 characters.";
  }

  return { ok: Object.keys(errors).length === 0, errors };
}
