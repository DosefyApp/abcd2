import { describe, expect, it } from "vitest";
import { abcd2Engine } from "@/features/clinical-calculators/engines/engine";

describe("abcd2Engine", () => {
  it("pontua 5 no cenário com idade, PA, fala e DM", () => {
    const parsed = abcd2Engine.parse({
      age: 65,
      systolicBloodPressure: 150,
      diastolicBloodPressure: 95,
      unilateralWeakness: "no",
      speechWithoutWeakness: "yes",
      symptomDuration: 20,
      diabetes: "yes",
    });
    expect(parsed.success).toBe(true);
    if (!parsed.success) return;

    expect(abcd2Engine.compute(parsed.data).headline.value).toBe("5");
  });

  it("pontua 6 em paciente com fraqueza unilateral prolongada", () => {
    const parsed = abcd2Engine.parse({
      age: 72,
      systolicBloodPressure: 120,
      diastolicBloodPressure: 80,
      unilateralWeakness: "yes",
      speechWithoutWeakness: "no",
      symptomDuration: 70,
      diabetes: "yes",
    });
    expect(parsed.success).toBe(true);
    if (!parsed.success) return;

    expect(abcd2Engine.compute(parsed.data).headline.value).toBe("6");
  });

  it("zera em cenário de baixo risco relativo", () => {
    const parsed = abcd2Engine.parse({
      age: 45,
      systolicBloodPressure: 120,
      diastolicBloodPressure: 80,
      unilateralWeakness: "no",
      speechWithoutWeakness: "no",
      symptomDuration: 5,
      diabetes: "no",
    });
    expect(parsed.success).toBe(true);
    if (!parsed.success) return;

    expect(abcd2Engine.compute(parsed.data).headline.value).toBe("0");
  });
});
