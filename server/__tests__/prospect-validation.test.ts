import { validateProspect } from "../prospect-helpers";

describe("prospect creation validation", () => {
  test("rejects a blank company name", () => {
    const result = validateProspect({
      companyName: "",
      roleTitle: "Software Engineer",
    });

    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Company name is required");
  });

  test("rejects a blank role title", () => {
    const result = validateProspect({
      companyName: "Google",
      roleTitle: "",
    });

    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Role title is required");
  });
});

describe("salary validation", () => {
  test("rejects a salary over 10,000", () => {
    const result = validateProspect({
      companyName: "Google",
      roleTitle: "Software Engineer",
      salaryK: 10001,
    });

    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Salary must be a whole number between 0 and 10,000");
  });

  test("rejects a negative salary", () => {
    const result = validateProspect({
      companyName: "Google",
      roleTitle: "Software Engineer",
      salaryK: -1,
    });

    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Salary must be a whole number between 0 and 10,000");
  });

  test("rejects a non-integer salary", () => {
    const result = validateProspect({
      companyName: "Google",
      roleTitle: "Software Engineer",
      salaryK: 215.5,
    });

    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Salary must be a whole number between 0 and 10,000");
  });

  test("accepts a valid salary", () => {
    const result = validateProspect({
      companyName: "Google",
      roleTitle: "Software Engineer",
      salaryK: 215,
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test("accepts the maximum salary of 10,000", () => {
    const result = validateProspect({
      companyName: "Google",
      roleTitle: "Software Engineer",
      salaryK: 10000,
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test("accepts a null salary", () => {
    const result = validateProspect({
      companyName: "Google",
      roleTitle: "Software Engineer",
      salaryK: null,
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });
});
