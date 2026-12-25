import { describe, expect, it } from "vitest";
import {
  SERVICE_OPTIONS,
  validateEstimateForm,
  type EstimateFormValues,
} from "./estimateForm";

const validValues: EstimateFormValues = {
  name: "Alex Rivera",
  phone: "(253) 200-4377",
  service: "emergency",
  description: "Kitchen sink is leaking under the cabinet.",
};

describe("validateEstimateForm", () => {
  it("rejects an empty form and reports every required field", () => {
    const result = validateEstimateForm({
      name: "",
      phone: "",
      service: "",
      description: "",
    });

    expect(result.ok).toBe(false);
    expect(result.errors.name).toBe("Enter your name.");
    expect(result.errors.phone).toBe("Enter a phone number.");
    expect(result.errors.service).toBe("Choose the service you need.");
    expect(result.errors.description).toBe("Describe the plumbing issue.");
  });

  it("rejects a whitespace-only name and a name shorter than 2 characters", () => {
    expect(
      validateEstimateForm({ ...validValues, name: "   " }).errors.name,
    ).toBe("Enter your name.");
    expect(validateEstimateForm({ ...validValues, name: "A" }).errors.name).toBe(
      "Enter a name with at least 2 characters.",
    );
  });

  it("accepts common US phone formats and rejects invalid numbers", () => {
    expect(
      validateEstimateForm({ ...validValues, phone: "253-200-4377" }).ok,
    ).toBe(true);
    expect(validateEstimateForm({ ...validValues, phone: "2532004377" }).ok).toBe(
      true,
    );
    expect(
      validateEstimateForm({ ...validValues, phone: "+1 253 200 4377" }).ok,
    ).toBe(true);
    expect(
      validateEstimateForm({ ...validValues, phone: "call-me" }).errors.phone,
    ).toBe("Enter a 10-digit US phone number.");
    expect(
      validateEstimateForm({ ...validValues, phone: "253-200" }).errors.phone,
    ).toBe("Enter a 10-digit US phone number.");
  });

  it("rejects a missing or unknown service selection", () => {
    expect(
      validateEstimateForm({ ...validValues, service: "" }).errors.service,
    ).toBe("Choose the service you need.");
    expect(
      validateEstimateForm({ ...validValues, service: "drain-special" }).errors
        .service,
    ).toBe("Choose the service you need.");
  });

  it("rejects a description shorter than 10 characters after trim", () => {
    expect(
      validateEstimateForm({ ...validValues, description: "   leak   " }).errors
        .description,
    ).toBe("Describe the issue in at least 10 characters.");
  });

  it("accepts a complete valid request", () => {
    const result = validateEstimateForm(validValues);
    expect(result.ok).toBe(true);
    expect(result.errors).toEqual({});
  });

  it("exposes only the three grounded service options", () => {
    expect(SERVICE_OPTIONS.map((option) => option.label)).toEqual([
      "Emergency Plumbing Response",
      "Water Heater Replacement & Repair",
      "General Residential Plumbing",
    ]);
  });
});
