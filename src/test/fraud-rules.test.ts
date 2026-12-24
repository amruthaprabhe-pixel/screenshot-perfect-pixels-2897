import { analyzeWithRules, isSuspiciousUrl, maxRisk } from "@/lib/fraud-rules";

describe("fraud rule baseline", () => {
  it("rates the bank-block UPI PIN message as high risk", () => {
    const r = analyzeWithRules(
      "Your bank account will be blocked today. Click this link and verify your UPI PIN immediately.",
    );
    expect(r.risk).toBe("high");
    expect(r.indicators).toEqual(expect.arrayContaining(["asksSecret", "threat", "urgency"]));
  });

  it("does not flag a genuine OTP notice that says never to share it", () => {
    const r = analyzeWithRules("482913 is your OTP for login. Do not share it with anyone.");
    expect(r.indicators).not.toContain("asksSecret");
    expect(r.risk).toBe("low");
  });

  it("flags a request to enter the PIN to receive money", () => {
    expect(analyzeWithRules("Enter your UPI PIN to receive Rs 5000 refund").risk).toBe("high");
  });

  it("treats lookalike bank links as suspicious and official ones as not", () => {
    expect(isSuspiciousUrl("http://sbi-kyc-update.xyz/login")).toBe(true);
    expect(isSuspiciousUrl("https://bit.ly/3xyz")).toBe(true);
    expect(isSuspiciousUrl("https://www.onlinesbi.sbi/")).toBe(false);
  });

  it("never lets the AI lower the rule baseline", () => {
    expect(maxRisk("high", "low")).toBe("high");
    expect(maxRisk("low", "medium")).toBe("medium");
  });
});
