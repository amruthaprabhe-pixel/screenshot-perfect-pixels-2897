import type { Lang } from "../langs";

export interface Scenario {
  kind: string;
  message: string;
  options: [string, string, string];
  correct: 0 | 1 | 2;
  explain: string;
}

// Fictional practice scenarios. Names, numbers and links are invented.
export const QUIZ: Record<Lang, Scenario[]> = {
  en: [
    {
      kind: "Phone call · \"Bank officer\"",
      message: "\"Sir, I am calling from your bank's head office. Your debit card will be blocked in 2 hours. To keep it active, tell me the 6-digit code you just received by SMS.\"",
      options: ["Read out the code so the card stays active", "Hang up and call the number printed on the back of your card", "Ask the caller for his employee ID, then share the code"],
      correct: 1,
      explain: "The code is an OTP that approves a transaction. Banks never ask for it on a call, and an employee ID proves nothing. Hang up and call the official number yourself.",
    },
    {
      kind: "UPI app · Payment request",
      message: "A buyer for your old sofa says: \"I have sent ₹8,000. Just approve the request in your UPI app and enter your PIN to receive it.\"",
      options: ["Decline the request: a PIN is never needed to receive money", "Enter the PIN quickly before the buyer changes his mind", "Enter the PIN only if the buyer's name looks genuine"],
      correct: 0,
      explain: "Entering your UPI PIN always sends money out. To receive money you do nothing except share your UPI ID or QR code. This was a collect request, not a payment.",
    },
    {
      kind: "SMS · Lottery",
      message: "\"Congratulations! Your mobile number won ₹25,00,000 in the Lucky Draw. Pay ₹4,999 processing fee today to claim: http://claim-prize-now.xyz\"",
      options: ["Pay the small fee, the prize is much bigger", "Reply asking for more details", "Delete it: you cannot win a draw you never entered, and real prizes need no fee"],
      correct: 2,
      explain: "A prize you never entered for, a fee to be paid first, urgency and an odd link are all classic lottery scam signs. Replying only confirms your number is active.",
    },
    {
      kind: "WhatsApp · Job offer",
      message: "\"Work from home! Earn ₹3,000 daily by liking videos. No interview. Pay ₹1,500 registration to start and get your first task today.\"",
      options: ["Pay the registration, it is a small amount", "Ignore and block: genuine employers do not charge you to give you a job", "Share your bank details so they can pay you first"],
      correct: 1,
      explain: "Unrealistic pay for trivial work and an upfront fee are the warning signs. These scams often pay a little first to build trust, then ask for larger deposits.",
    },
    {
      kind: "SMS · KYC update",
      message: "\"Dear customer, your account KYC has expired. Your account will be suspended today. Update now: bit.ly/kyc-update-24\"",
      options: ["Visit your branch or use the bank's official app to check your KYC status", "Open the link and fill in your details to avoid suspension", "Forward it to family so they can update too"],
      correct: 0,
      explain: "The threat, the deadline and a shortened link point to phishing. The link leads to a fake page that collects card numbers and passwords. Check only through the branch or official app.",
    },
    {
      kind: "Phone call · \"Customer support\"",
      message: "You searched online for a refund helpline. The person who answers says: \"Install this screen-sharing app so I can process your refund directly from your phone.\"",
      options: ["Install it, they need access to help", "Install it but watch the screen carefully", "Refuse and end the call: find the support number inside the company's official app"],
      correct: 2,
      explain: "Screen-sharing apps let the caller see your OTPs and control your phone. Numbers found through search results are often fake. Use only the contact details inside the official app or website.",
    },
  ],
  hi: [
    {
      kind: "फ़ोन कॉल · \"बैंक अधिकारी\"",
      message: "\"सर, मैं आपके बैंक के मुख्य कार्यालय से बोल रहा हूँ। आपका डेबिट कार्ड 2 घंटे में ब्लॉक हो जाएगा। चालू रखने के लिए अभी SMS में आया 6 अंकों का कोड बताइए।\"",
      options: ["कोड बता दें ताकि कार्ड चालू रहे", "फ़ोन काटें और कार्ड के पीछे छपे नंबर पर खुद कॉल करें", "कॉल करने वाले से कर्मचारी ID पूछें, फिर कोड बताएं"],
      correct: 1,
      explain: "वह कोड OTP है जो लेनदेन को मंज़ूरी देता है। बैंक कभी कॉल पर OTP नहीं माँगते, और कर्मचारी ID से कुछ साबित नहीं होता। फ़ोन काटकर खुद आधिकारिक नंबर पर कॉल करें।",
    },
    {
      kind: "UPI ऐप · भुगतान अनुरोध",
      message: "आपका पुराना सोफ़ा खरीदने वाला कहता है: \"मैंने ₹8,000 भेज दिए हैं। बस अपने UPI ऐप में रिक्वेस्ट मंज़ूर करें और पैसे पाने के लिए PIN डालें।\"",
      options: ["रिक्वेस्ट अस्वीकार करें: पैसे पाने के लिए PIN की ज़रूरत नहीं होती", "खरीदार का मन बदलने से पहले जल्दी PIN डाल दें", "खरीदार का नाम असली लगे तभी PIN डालें"],
      correct: 0,
      explain: "UPI PIN डालने से हमेशा पैसे बाहर जाते हैं। पैसे पाने के लिए बस अपना UPI ID या QR देना होता है। यह कलेक्ट रिक्वेस्ट थी, भुगतान नहीं।",
    },
    {
      kind: "SMS · लॉटरी",
      message: "\"बधाई हो! आपके मोबाइल नंबर ने लकी ड्रॉ में ₹25,00,000 जीते हैं। पाने के लिए आज ही ₹4,999 प्रोसेसिंग शुल्क भरें: http://claim-prize-now.xyz\"",
      options: ["छोटा शुल्क भर दें, इनाम बहुत बड़ा है", "और जानकारी के लिए जवाब दें", "हटा दें: जिस ड्रॉ में भाग नहीं लिया उसे जीत नहीं सकते, और असली इनाम के लिए शुल्क नहीं लगता"],
      correct: 2,
      explain: "बिना भाग लिए इनाम, पहले शुल्क, जल्दबाज़ी और अजीब लिंक लॉटरी ठगी के पक्के संकेत हैं। जवाब देने से बस यह पता चलता है कि आपका नंबर चालू है।",
    },
    {
      kind: "WhatsApp · नौकरी का ऑफ़र",
      message: "\"घर बैठे काम! वीडियो लाइक करके रोज़ ₹3,000 कमाएं। कोई इंटरव्यू नहीं। शुरू करने के लिए ₹1,500 रजिस्ट्रेशन भरें और आज ही पहला टास्क पाएं।\"",
      options: ["रजिस्ट्रेशन भर दें, रकम छोटी है", "अनदेखा करें और ब्लॉक करें: असली नियोक्ता नौकरी देने के पैसे नहीं लेते", "अपने बैंक विवरण दें ताकि वे पहले भुगतान करें"],
      correct: 1,
      explain: "मामूली काम के लिए अवास्तविक कमाई और पहले शुल्क चेतावनी संकेत हैं। ऐसे ठग भरोसा जीतने के लिए पहले थोड़ा पैसा देते हैं, फिर बड़ी रकम माँगते हैं।",
    },
    {
      kind: "SMS · KYC अपडेट",
      message: "\"प्रिय ग्राहक, आपके खाते का KYC समाप्त हो गया है। आपका खाता आज निलंबित हो जाएगा। अभी अपडेट करें: bit.ly/kyc-update-24\"",
      options: ["KYC की स्थिति जानने के लिए शाखा जाएं या बैंक का आधिकारिक ऐप देखें", "निलंबन से बचने के लिए लिंक खोलकर जानकारी भरें", "परिवार को भेजें ताकि वे भी अपडेट कर लें"],
      correct: 0,
      explain: "धमकी, समय सीमा और छोटा किया हुआ लिंक फ़िशिंग के संकेत हैं। लिंक नकली पेज पर ले जाता है जो कार्ड नंबर और पासवर्ड चुराता है। केवल शाखा या आधिकारिक ऐप से जाँचें।",
    },
    {
      kind: "फ़ोन कॉल · \"कस्टमर सपोर्ट\"",
      message: "आपने रिफंड हेल्पलाइन ऑनलाइन खोजी। जवाब देने वाला कहता है: \"यह स्क्रीन-शेयरिंग ऐप डालिए ताकि मैं सीधे आपके फ़ोन से रिफंड कर सकूँ।\"",
      options: ["डाल लें, मदद के लिए उन्हें एक्सेस चाहिए", "डाल लें पर स्क्रीन ध्यान से देखते रहें", "मना करें और कॉल काटें: सपोर्ट नंबर कंपनी के आधिकारिक ऐप में खोजें"],
      correct: 2,
      explain: "स्क्रीन-शेयरिंग ऐप से कॉल करने वाला आपके OTP देख सकता है और फ़ोन चला सकता है। सर्च में मिले नंबर अक्सर नकली होते हैं। केवल आधिकारिक ऐप या वेबसाइट के संपर्क इस्तेमाल करें।",
    },
  ],
  kn: [
    {
      kind: "ಫೋನ್ ಕರೆ · \"ಬ್ಯಾಂಕ್ ಅಧಿಕಾರಿ\"",
      message: "\"ಸರ್, ನಾನು ನಿಮ್ಮ ಬ್ಯಾಂಕಿನ ಮುಖ್ಯ ಕಚೇರಿಯಿಂದ ಕರೆ ಮಾಡುತ್ತಿದ್ದೇನೆ. ನಿಮ್ಮ ಡೆಬಿಟ್ ಕಾರ್ಡ್ 2 ಗಂಟೆಯಲ್ಲಿ ಬ್ಲಾಕ್ ಆಗುತ್ತದೆ. ಚಾಲೂ ಇಡಲು ಈಗ SMS ನಲ್ಲಿ ಬಂದ 6 ಅಂಕಿಯ ಕೋಡ್ ಹೇಳಿ.\"",
      options: ["ಕಾರ್ಡ್ ಚಾಲೂ ಇರಲಿ ಎಂದು ಕೋಡ್ ಹೇಳುವುದು", "ಕರೆ ಕಡಿತಗೊಳಿಸಿ, ಕಾರ್ಡ್ ಹಿಂಭಾಗದಲ್ಲಿರುವ ಸಂಖ್ಯೆಗೆ ನೀವೇ ಕರೆ ಮಾಡುವುದು", "ಕರೆ ಮಾಡಿದವರ ಉದ್ಯೋಗಿ ID ಕೇಳಿ, ನಂತರ ಕೋಡ್ ಹೇಳುವುದು"],
      correct: 1,
      explain: "ಆ ಕೋಡ್ ವಹಿವಾಟಿಗೆ ಒಪ್ಪಿಗೆ ನೀಡುವ OTP. ಬ್ಯಾಂಕ್‌ಗಳು ಕರೆಯಲ್ಲಿ OTP ಕೇಳುವುದಿಲ್ಲ, ಮತ್ತು ಉದ್ಯೋಗಿ ID ಏನನ್ನೂ ಸಾಬೀತುಪಡಿಸುವುದಿಲ್ಲ. ಕರೆ ಕಡಿತಗೊಳಿಸಿ ನೀವೇ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ.",
    },
    {
      kind: "UPI ಆ್ಯಪ್ · ಪಾವತಿ ವಿನಂತಿ",
      message: "ನಿಮ್ಮ ಹಳೆಯ ಸೋಫಾ ಖರೀದಿಸುವವರು ಹೇಳುತ್ತಾರೆ: \"ನಾನು ₹8,000 ಕಳುಹಿಸಿದ್ದೇನೆ. ನಿಮ್ಮ UPI ಆ್ಯಪ್‌ನಲ್ಲಿ ವಿನಂತಿಯನ್ನು ಒಪ್ಪಿ, ಹಣ ಪಡೆಯಲು PIN ನಮೂದಿಸಿ.\"",
      options: ["ವಿನಂತಿಯನ್ನು ತಿರಸ್ಕರಿಸುವುದು: ಹಣ ಪಡೆಯಲು PIN ಬೇಕಿಲ್ಲ", "ಖರೀದಿದಾರ ಮನಸ್ಸು ಬದಲಿಸುವ ಮೊದಲು ಬೇಗ PIN ನಮೂದಿಸುವುದು", "ಖರೀದಿದಾರನ ಹೆಸರು ನಿಜವೆನಿಸಿದರೆ ಮಾತ್ರ PIN ನಮೂದಿಸುವುದು"],
      correct: 0,
      explain: "UPI PIN ನಮೂದಿಸಿದರೆ ಯಾವಾಗಲೂ ಹಣ ಹೊರಹೋಗುತ್ತದೆ. ಹಣ ಪಡೆಯಲು ನಿಮ್ಮ UPI ID ಅಥವಾ QR ಕೊಟ್ಟರೆ ಸಾಕು. ಇದು ಕಲೆಕ್ಟ್ ವಿನಂತಿ, ಪಾವತಿ ಅಲ್ಲ.",
    },
    {
      kind: "SMS · ಲಾಟರಿ",
      message: "\"ಅಭಿನಂದನೆಗಳು! ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಲಕ್ಕಿ ಡ್ರಾದಲ್ಲಿ ₹25,00,000 ಗೆದ್ದಿದೆ. ಪಡೆಯಲು ಇಂದೇ ₹4,999 ಪ್ರೊಸೆಸಿಂಗ್ ಶುಲ್ಕ ಪಾವತಿಸಿ: http://claim-prize-now.xyz\"",
      options: ["ಸಣ್ಣ ಶುಲ್ಕ ಪಾವತಿಸುವುದು, ಬಹುಮಾನ ತುಂಬಾ ದೊಡ್ಡದು", "ಹೆಚ್ಚಿನ ವಿವರ ಕೇಳಿ ಉತ್ತರಿಸುವುದು", "ಅಳಿಸುವುದು: ಭಾಗವಹಿಸದ ಡ್ರಾ ಗೆಲ್ಲಲು ಸಾಧ್ಯವಿಲ್ಲ, ನಿಜವಾದ ಬಹುಮಾನಕ್ಕೆ ಶುಲ್ಕ ಇರುವುದಿಲ್ಲ"],
      correct: 2,
      explain: "ಭಾಗವಹಿಸದ ಬಹುಮಾನ, ಮೊದಲು ಶುಲ್ಕ, ಅವಸರ ಮತ್ತು ವಿಚಿತ್ರ ಲಿಂಕ್ ಲಾಟರಿ ವಂಚನೆಯ ಸ್ಪಷ್ಟ ಸೂಚನೆಗಳು. ಉತ್ತರಿಸಿದರೆ ನಿಮ್ಮ ಸಂಖ್ಯೆ ಚಾಲೂ ಇದೆ ಎಂದು ಮಾತ್ರ ತಿಳಿಯುತ್ತದೆ.",
    },
    {
      kind: "WhatsApp · ಉದ್ಯೋಗ ಆಫರ್",
      message: "\"ಮನೆಯಿಂದ ಕೆಲಸ! ವೀಡಿಯೊ ಲೈಕ್ ಮಾಡಿ ದಿನಕ್ಕೆ ₹3,000 ಗಳಿಸಿ. ಸಂದರ್ಶನ ಇಲ್ಲ. ಆರಂಭಿಸಲು ₹1,500 ನೋಂದಣಿ ಶುಲ್ಕ ಪಾವತಿಸಿ ಮತ್ತು ಇಂದೇ ಮೊದಲ ಟಾಸ್ಕ್ ಪಡೆಯಿರಿ.\"",
      options: ["ನೋಂದಣಿ ಶುಲ್ಕ ಪಾವತಿಸುವುದು, ಮೊತ್ತ ಚಿಕ್ಕದು", "ನಿರ್ಲಕ್ಷಿಸಿ ಬ್ಲಾಕ್ ಮಾಡುವುದು: ನಿಜವಾದ ಉದ್ಯೋಗದಾತರು ಕೆಲಸ ಕೊಡಲು ಹಣ ಕೇಳುವುದಿಲ್ಲ", "ಅವರು ಮೊದಲು ಪಾವತಿಸಲಿ ಎಂದು ಬ್ಯಾಂಕ್ ವಿವರ ಕೊಡುವುದು"],
      correct: 1,
      explain: "ಸುಲಭ ಕೆಲಸಕ್ಕೆ ಅವಾಸ್ತವಿಕ ಗಳಿಕೆ ಮತ್ತು ಮೊದಲೇ ಶುಲ್ಕ ಎಚ್ಚರಿಕೆಯ ಸೂಚನೆಗಳು. ಇಂತಹ ವಂಚಕರು ನಂಬಿಕೆ ಗಳಿಸಲು ಮೊದಲು ಸ್ವಲ್ಪ ಹಣ ಕೊಟ್ಟು, ನಂತರ ದೊಡ್ಡ ಮೊತ್ತ ಕೇಳುತ್ತಾರೆ.",
    },
    {
      kind: "SMS · KYC ಅಪ್‌ಡೇಟ್",
      message: "\"ಪ್ರಿಯ ಗ್ರಾಹಕರೇ, ನಿಮ್ಮ ಖಾತೆಯ KYC ಅವಧಿ ಮುಗಿದಿದೆ. ನಿಮ್ಮ ಖಾತೆ ಇಂದು ಸ್ಥಗಿತಗೊಳ್ಳುತ್ತದೆ. ಈಗಲೇ ಅಪ್‌ಡೇಟ್ ಮಾಡಿ: bit.ly/kyc-update-24\"",
      options: ["KYC ಸ್ಥಿತಿ ತಿಳಿಯಲು ಶಾಖೆಗೆ ಹೋಗುವುದು ಅಥವಾ ಬ್ಯಾಂಕಿನ ಅಧಿಕೃತ ಆ್ಯಪ್ ನೋಡುವುದು", "ಸ್ಥಗಿತ ತಪ್ಪಿಸಲು ಲಿಂಕ್ ತೆರೆದು ವಿವರ ತುಂಬುವುದು", "ಕುಟುಂಬದವರೂ ಅಪ್‌ಡೇಟ್ ಮಾಡಲಿ ಎಂದು ಕಳುಹಿಸುವುದು"],
      correct: 0,
      explain: "ಬೆದರಿಕೆ, ಗಡುವು ಮತ್ತು ಚಿಕ್ಕದಾಗಿಸಿದ ಲಿಂಕ್ ಫಿಶಿಂಗ್‌ನ ಸೂಚನೆಗಳು. ಲಿಂಕ್ ಕಾರ್ಡ್ ಸಂಖ್ಯೆ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಕದಿಯುವ ನಕಲಿ ಪುಟಕ್ಕೆ ಕರೆದೊಯ್ಯುತ್ತದೆ. ಶಾಖೆ ಅಥವಾ ಅಧಿಕೃತ ಆ್ಯಪ್ ಮೂಲಕ ಮಾತ್ರ ಪರಿಶೀಲಿಸಿ.",
    },
    {
      kind: "ಫೋನ್ ಕರೆ · \"ಗ್ರಾಹಕ ಸೇವೆ\"",
      message: "ನೀವು ಮರುಪಾವತಿ ಸಹಾಯವಾಣಿಯನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಹುಡುಕಿದ್ದೀರಿ. ಉತ್ತರಿಸಿದವರು ಹೇಳುತ್ತಾರೆ: \"ಈ ಸ್ಕ್ರೀನ್ ಹಂಚಿಕೆ ಆ್ಯಪ್ ಹಾಕಿ, ನಾನು ನೇರವಾಗಿ ನಿಮ್ಮ ಫೋನ್‌ನಿಂದ ಮರುಪಾವತಿ ಮಾಡುತ್ತೇನೆ.\"",
      options: ["ಹಾಕುವುದು, ಸಹಾಯ ಮಾಡಲು ಅವರಿಗೆ ಪ್ರವೇಶ ಬೇಕು", "ಹಾಕಿ, ಆದರೆ ಪರದೆಯನ್ನು ಗಮನವಿಟ್ಟು ನೋಡುವುದು", "ನಿರಾಕರಿಸಿ ಕರೆ ಕಡಿತಗೊಳಿಸುವುದು: ಕಂಪನಿಯ ಅಧಿಕೃತ ಆ್ಯಪ್‌ನಲ್ಲಿ ಸಪೋರ್ಟ್ ಸಂಖ್ಯೆ ಹುಡುಕುವುದು"],
      correct: 2,
      explain: "ಸ್ಕ್ರೀನ್ ಹಂಚಿಕೆ ಆ್ಯಪ್ ಮೂಲಕ ಕರೆ ಮಾಡಿದವರು ನಿಮ್ಮ OTP ನೋಡಬಹುದು ಮತ್ತು ಫೋನ್ ನಿಯಂತ್ರಿಸಬಹುದು. ಹುಡುಕಾಟದಲ್ಲಿ ಸಿಗುವ ಸಂಖ್ಯೆಗಳು ಹೆಚ್ಚಾಗಿ ನಕಲಿ. ಅಧಿಕೃತ ಆ್ಯಪ್ ಅಥವಾ ವೆಬ್‌ಸೈಟ್‌ನ ಸಂಪರ್ಕ ಮಾತ್ರ ಬಳಸಿ.",
    },
  ],
};
