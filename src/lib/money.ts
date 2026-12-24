// Money calculators. Pure and client-safe. All amounts are in rupees.

export interface BudgetSummary {
  income: number;
  expenses: number;
  balance: number;
  savingsRate: number; // 0..1 of income, 0 when overspending
  overspent: boolean;
  suggested: { needs: number; wants: number; savings: number };
}

/** Remaining balance plus the 50/30/20 guideline split of income. */
export function summarizeBudget(income: number, expenses: number): BudgetSummary {
  const balance = income - expenses;
  return {
    income,
    expenses,
    balance,
    savingsRate: income > 0 && balance > 0 ? balance / income : 0,
    overspent: balance < 0,
    suggested: {
      needs: Math.round(income * 0.5),
      wants: Math.round(income * 0.3),
      savings: Math.round(income * 0.2),
    },
  };
}

export interface EmiResult {
  emi: number;
  totalPayment: number;
  totalInterest: number;
}

/** Standard reducing-balance EMI: P·r·(1+r)^n / ((1+r)^n − 1). */
export function calculateEmi(principal: number, annualRatePct: number, months: number): EmiResult {
  if (principal <= 0 || months <= 0) return { emi: 0, totalPayment: 0, totalInterest: 0 };
  const r = annualRatePct / 12 / 100;
  const emi = r === 0 ? principal / months : (principal * r * (1 + r) ** months) / ((1 + r) ** months - 1);
  const totalPayment = emi * months;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}

/** Months needed to reach a goal by saving a fixed amount each month (no interest assumed). */
export function monthsToGoal(target: number, alreadySaved: number, monthlySaving: number): number | null {
  const remaining = target - alreadySaved;
  if (remaining <= 0) return 0;
  if (monthlySaving <= 0) return null;
  return Math.ceil(remaining / monthlySaving);
}

/** Amount to save each month to reach a goal in the given number of months. */
export function monthlySavingNeeded(target: number, alreadySaved: number, months: number): number {
  if (months <= 0) return 0;
  return Math.max(0, (target - alreadySaved) / months);
}

/** Emergency fund target: essential monthly expenses × months of cover. */
export function emergencyFund(monthlyEssentials: number, monthsOfCover: number, alreadySaved = 0) {
  const target = Math.max(0, monthlyEssentials * monthsOfCover);
  return { target, gap: Math.max(0, target - alreadySaved) };
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}
