import { calculateEmi, emergencyFund, monthsToGoal, summarizeBudget } from "@/lib/money";

describe("money calculators", () => {
  it("income 20,000 and expenses 14,000 leaves 6,000", () => {
    const s = summarizeBudget(20000, 14000);
    expect(s.balance).toBe(6000);
    expect(s.savingsRate).toBeCloseTo(0.3);
    expect(s.suggested).toEqual({ needs: 10000, wants: 6000, savings: 4000 });
  });

  it("marks overspending", () => {
    expect(summarizeBudget(10000, 12000).overspent).toBe(true);
  });

  it("computes EMI for 1,00,000 at 12% over 12 months", () => {
    const r = calculateEmi(100000, 12, 12);
    expect(r.emi).toBeCloseTo(8884.88, 1);
    expect(r.totalInterest).toBeCloseTo(6618.55, 0);
  });

  it("handles a zero-interest loan", () => {
    expect(calculateEmi(12000, 0, 12).emi).toBe(1000);
  });

  it("computes months to a savings goal", () => {
    expect(monthsToGoal(50000, 5000, 6000)).toBe(8);
    expect(monthsToGoal(50000, 0, 0)).toBeNull();
  });

  it("computes an emergency fund of 6 months of essentials", () => {
    expect(emergencyFund(14000, 6, 20000)).toEqual({ target: 84000, gap: 64000 });
  });
});
