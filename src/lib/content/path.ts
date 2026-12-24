import type { Lang, Level } from "../langs";

export const PATHS: Record<Lang, Record<Level, string[]>> = {
  en: {
    beginner: ["Understanding money: needs, wants and saving", "Understanding bank accounts", "Understanding UPI and digital payments", "Identifying common scams", "Learning to save every month"],
    intermediate: ["Making a monthly budget", "Fixed and recurring deposits", "How interest and compound interest work", "Loans and EMIs", "Building an emergency fund"],
    advanced: ["Credit cards and how interest is charged", "Credit scores and how to improve them", "Insurance basics: health and life", "Investment fundamentals: risk, return and diversification", "Advanced scams: phishing, remote access and impersonation"],
  },
  hi: {
    beginner: ["पैसे को समझना: ज़रूरतें, इच्छाएं और बचत", "बैंक खातों को समझना", "UPI और डिजिटल भुगतान को समझना", "आम ठगी को पहचानना", "हर महीने बचत करना सीखना"],
    intermediate: ["महीने का बजट बनाना", "फिक्स्ड और रिकरिंग डिपॉज़िट", "ब्याज और चक्रवृद्धि ब्याज कैसे काम करते हैं", "लोन और EMI", "आपातकालीन फंड बनाना"],
    advanced: ["क्रेडिट कार्ड और उन पर ब्याज कैसे लगता है", "क्रेडिट स्कोर और उसे कैसे सुधारें", "बीमा की बुनियादी बातें: स्वास्थ्य और जीवन", "निवेश की बुनियाद: जोखिम, रिटर्न और विविधीकरण", "उन्नत ठगी: फ़िशिंग, रिमोट एक्सेस और नकली पहचान"],
  },
  kn: {
    beginner: ["ಹಣವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು: ಅಗತ್ಯ, ಬಯಕೆ ಮತ್ತು ಉಳಿತಾಯ", "ಬ್ಯಾಂಕ್ ಖಾತೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು", "UPI ಮತ್ತು ಡಿಜಿಟಲ್ ಪಾವತಿಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು", "ಸಾಮಾನ್ಯ ವಂಚನೆಗಳನ್ನು ಗುರುತಿಸುವುದು", "ಪ್ರತಿ ತಿಂಗಳು ಉಳಿತಾಯ ಮಾಡುವುದನ್ನು ಕಲಿಯುವುದು"],
    intermediate: ["ತಿಂಗಳ ಬಜೆಟ್ ಮಾಡುವುದು", "ಸ್ಥಿರ ಮತ್ತು ಆವರ್ತಕ ಠೇವಣಿಗಳು", "ಬಡ್ಡಿ ಮತ್ತು ಚಕ್ರಬಡ್ಡಿ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ", "ಸಾಲ ಮತ್ತು EMI", "ತುರ್ತು ನಿಧಿ ಕಟ್ಟುವುದು"],
    advanced: ["ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಮತ್ತು ಬಡ್ಡಿ ಹೇಗೆ ವಿಧಿಸಲಾಗುತ್ತದೆ", "ಕ್ರೆಡಿಟ್ ಸ್ಕೋರ್ ಮತ್ತು ಅದನ್ನು ಸುಧಾರಿಸುವುದು ಹೇಗೆ", "ವಿಮೆಯ ಮೂಲಭೂತ ಅಂಶಗಳು: ಆರೋಗ್ಯ ಮತ್ತು ಜೀವ", "ಹೂಡಿಕೆಯ ಮೂಲಭೂತ ಅಂಶಗಳು: ಅಪಾಯ, ಲಾಭ ಮತ್ತು ವೈವಿಧ್ಯೀಕರಣ", "ಮುಂದುವರಿದ ವಂಚನೆಗಳು: ಫಿಶಿಂಗ್, ರಿಮೋಟ್ ಆ್ಯಕ್ಸೆಸ್ ಮತ್ತು ಸೋಗು"],
  },
};
