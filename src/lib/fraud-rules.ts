// Rule-based baseline for scam analysis. Pure and client-safe: it also powers
// the limited mode when the AI service cannot be reached.

export type RiskLevel = "low" | "medium" | "high";

export type IndicatorId =
  | "asksSecret"
  | "threat"
  | "urgency"
  | "link"
  | "suspiciousLink"
  | "prize"
  | "kyc"
  | "job"
  | "remoteApp"
  | "collectRequest"
  | "upfrontFee"
  | "impersonation";

export interface RuleResult {
  risk: RiskLevel;
  score: number;
  indicators: IndicatorId[];
}

const SECRET = "(upi\\s*pin|m-?pin|\\bpin\\b|\\botp\\b|one[- ]time password|\\bcvv\\b|password|passcode|card number|ओटीपी|पिन|पासवर्ड|ಒಟಿಪಿ|ಓಟಿಪಿ|ಪಿನ್|ಪಾಸ್‌?ವರ್ಡ್)";
const ASK = "(share|enter|verify|confirm|provide|send|update|tell|submit|give|type|बताएं|बताइए|भेजें|दर्ज|साझा|ನಮೂದಿಸಿ|ಹಂಚಿಕೊಳ್ಳಿ|ಕಳುಹಿಸಿ|ತಿಳಿಸಿ)";
const DO_NOT = /(do not|don't|never|kabhi na|न करें|ಮಾಡಬೇಡಿ|ಹಂಚಿಕೊಳ್ಳಬೇಡಿ)\s+(share|disclose|tell|give)|साझा न करें|ಹಂಚಿಕೊಳ್ಳಬೇಡಿ/i;

const PATTERNS: Record<Exclude<IndicatorId, "asksSecret" | "link" | "suspiciousLink">, RegExp> = {
  threat:
    /(block(ed)?|suspend(ed)?|deactivat|frozen|freeze|closed|terminate|legal action|arrest|police case|penalty|disconnect|ब्लॉक|बंद|निलंबित|गिरफ्तार|ಬ್ಲಾಕ್|ಸ್ಥಗಿತ|ನಿರ್ಬಂಧ|ಬಂಧನ)/i,
  urgency:
    /(immediately|urgent|today|right now|within \d+ ?(hours?|hrs?|minutes?|mins?)|last chance|expires?|final notice|act now|asap|तुरंत|आज ही|अभी|ತಕ್ಷಣ|ಇಂದೇ|ಕೂಡಲೇ)/i,
  prize:
    /(lottery|lucky draw|you (have )?won|winner|prize|jackpot|cashback of|free gift|reward of|kbc|लॉटरी|इनाम|जीत|ಲಾಟರಿ|ಬಹುಮಾನ|ಗೆದ್ದಿದ್ದೀರಿ)/i,
  kyc: /(kyc|pan (card )?(update|link)|aadhaar (update|link)|re-?verify your account|केवाईसी|ಕೆವೈಸಿ)/i,
  job: /(work from home|part[- ]time job|earn (rs\.?|₹|inr)? ?\d|daily income|easy money|like videos|task[- ]based|घर बैठे|कमाएं|ಮನೆಯಿಂದ ಕೆಲಸ|ಗಳಿಸಿ)/i,
  remoteApp: /(anydesk|teamviewer|quicksupport|rustdesk|screen ?share|remote access|install (this|the) app)/i,
  collectRequest:
    /((enter|use) (your )?(upi )?pin to (receive|get|accept)|to receive (the )?(money|payment|refund).{0,40}(pin|scan|approve)|scan (this |the )?qr (code )?to (receive|get)|collect request|payment request)/i,
  upfrontFee:
    /(processing fee|registration fee|advance payment|pay (rs\.?|₹|inr)? ?\d+.{0,30}(to (claim|release|activate|receive))|security deposit|customs (fee|charge)|शुल्क|ಶುಲ್ಕ)/i,
  impersonation:
    /(customer (care|support)|bank (manager|officer|official)|rbi|income tax|electricity (board|department)|courier|customs|cyber (cell|police)|ग्राहक सेवा|ಗ್ರಾಹಕ ಸೇವೆ)/i,
};

const WEIGHTS: Record<IndicatorId, number> = {
  asksSecret: 4,
  collectRequest: 4,
  remoteApp: 4,
  suspiciousLink: 3,
  threat: 2,
  prize: 2,
  upfrontFee: 2,
  kyc: 2,
  job: 2,
  link: 1,
  urgency: 1,
  impersonation: 1,
};

const URL_RE = /((https?:\/\/|www\.)[^\s<>"']+|\b[a-z0-9-]+(\.[a-z0-9-]+)*\.(com|in|net|org|xyz|top|info|club|online|site|live|link|click|buzz|cc|ru|tk|ml|ga|cf|gq|ly|me|co|io|app|shop|vip|icu)(\/[^\s<>"']*)?)/gi;
const SHORTENERS = /^(bit\.ly|tinyurl\.com|t\.co|goo\.gl|is\.gd|cutt\.ly|rb\.gy|ow\.ly|shorturl\.at|tiny\.cc|rebrand\.ly|t\.ly)$/i;
const ODD_TLD = /\.(xyz|top|club|online|site|live|link|click|buzz|cc|ru|tk|ml|ga|cf|gq|vip|icu)$/i;
const BRANDS = /(sbi|hdfc|icici|axis|kotak|pnb|canara|paytm|phonepe|gpay|googlepay|bhim|npci|upi|rbi|amazon|flipkart|aadhaar|uidai|incometax)/i;
const OFFICIAL = /(^|\.)(sbi\.co\.in|onlinesbi\.sbi|hdfcbank\.com|icicibank\.com|axisbank\.com|kotak\.com|pnbindia\.in|canarabank\.com|paytm\.com|phonepe\.com|google\.com|npci\.org\.in|bhimupi\.org\.in|rbi\.org\.in|amazon\.in|flipkart\.com|uidai\.gov\.in|incometax\.gov\.in|gov\.in|nic\.in)$/i;

export function extractUrls(text: string): string[] {
  return Array.from(text.matchAll(URL_RE), (m) => m[0].replace(/[.,;:!?)]+$/, ""));
}

export function isSuspiciousUrl(raw: string): boolean {
  const withScheme = /^https?:\/\//i.test(raw) ? raw : `http://${raw}`;
  let host: string;
  try {
    host = new URL(withScheme).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return true;
  }
  if (/^http:\/\//i.test(raw)) return true;
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return true;
  if (SHORTENERS.test(host)) return true;
  if (ODD_TLD.test(host)) return true;
  if (host.includes("xn--") || host.includes("@")) return true;
  if (host.split(".").length > 4) return true;
  if (BRANDS.test(host) && !OFFICIAL.test(host)) return true;
  return false;
}

export function riskFromScore(score: number): RiskLevel {
  if (score >= 6) return "high";
  if (score >= 3) return "medium";
  return "low";
}

export function analyzeWithRules(text: string): RuleResult {
  const indicators: IndicatorId[] = [];
  const t = text.normalize("NFKC");

  const secretMentioned = new RegExp(SECRET, "i").test(t);
  const askedFor =
    new RegExp(`${ASK}[^.!?\\n]{0,60}${SECRET}`, "i").test(t) ||
    new RegExp(`${SECRET}[^.!?\\n]{0,40}${ASK}`, "i").test(t);
  if (secretMentioned && askedFor && !DO_NOT.test(t)) indicators.push("asksSecret");

  for (const [id, re] of Object.entries(PATTERNS) as [keyof typeof PATTERNS, RegExp][]) {
    if (re.test(t)) indicators.push(id);
  }

  const urls = extractUrls(t);
  if (urls.some(isSuspiciousUrl)) indicators.push("suspiciousLink");
  else if (urls.length > 0 || /(click|tap|open) (this |the |on )?(link|here)|लिंक|ಲಿಂಕ್/i.test(t))
    indicators.push("link");

  const score = indicators.reduce((sum, id) => sum + WEIGHTS[id], 0);
  return { risk: riskFromScore(score), score, indicators };
}

const ORDER: RiskLevel[] = ["low", "medium", "high"];
/** The higher of two risk levels: AI may raise the rule baseline, never lower it. */
export function maxRisk(a: RiskLevel, b: RiskLevel): RiskLevel {
  return ORDER.indexOf(a) >= ORDER.indexOf(b) ? a : b;
}
