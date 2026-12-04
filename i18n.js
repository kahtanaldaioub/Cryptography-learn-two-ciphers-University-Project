const translations = {
  en: {
    homeTitle: "Cryptography: learn two ciphers | University Project",
    vigenerePageTitle: "Vigenère: learn the classic cipher | University Project",
    rsaPageTitle: "Toy RSA: learn public-key encryption | University Project",
    navHome: "Home & comparison",
    navVigenere: "Vigenère",
    navRsa: "RSA",
    languageSwitch: "العربية",
    languageSwitchAria: "Switch language to Arabic",
    projectLabel: "University project · Cryptography",
    homeHeading: "How do secret messages work?",
    homeLead: "Learn with two ciphers: an old letter-shifting method and RSA public-key encryption. Try them and compare what makes them different.",
    projectBy: "Project by",
    teamNames: "Kahtan Aldaioub, Kahtan Zaioud, Ali Ismail, and Mohamed Ahmed",
    learningTitle: "What you will learn",
    learningOne: "See how a key changes a message into ciphertext.",
    learningTwo: "Follow Vigenère letter by letter and see how RSA uses a public and private key.",
    learningThree: "Explain why an old cipher is easy to break and why real encryption needs careful implementation.",
    chooseLesson: "Choose a lesson",
    vigenereCardTitle: "Vigenère cipher",
    vigenereCardText: "A classic cipher that shifts each letter using a repeating keyword.",
    rsaCardTitle: "RSA (toy demo)",
    rsaCardText: "See public-key encryption math using small primes and modular exponentiation.",
    openLesson: "Open lesson",
    comparisonTitle: "Compare the two",
    comparisonCipher: "Cipher",
    comparisonPeriod: "When",
    comparisonMethod: "How it works",
    comparisonKey: "Key idea",
    comparisonLimit: "Learning point",
    vigenerePeriod: "16th century",
    vigenereMethod: "Shifts letters one at a time",
    vigenereKey: "Repeating word",
    vigenereLimit: "Patterns can reveal the message",
    rsaPeriod: "1977; still widely used",
    rsaMethod: "Encrypts with a public key; decrypts with a private key",
    rsaKey: "A public/private key pair",
    rsaLimit: "This tiny-prime demo is insecure; real RSA needs large keys and padding",
    safetyTitle: "Important safety note",
    safetyText: "These examples are for learning, not for protecting real messages. Vigenère is breakable. The RSA lesson is an insecure toy implementation with tiny primes and no padding. Real systems need vetted cryptographic libraries and typically use RSA to protect symmetric keys.",
    vigenerePageHeading: "Vigenère: shift letters with a key",
    vigenerePageLead: "A hands-on lesson in a historical cipher. Change the message or keyword and watch each letter move.",
    vigIdeaTitle: "The idea in one sentence",
    vigIdeaText: "Each message letter moves forward in the alphabet by an amount chosen by the matching letter of a repeating keyword.",
    vigStepsTitle: "Follow these steps",
    vigStepOneTitle: "Choose a message and a key",
    vigStepOneText: "For example, the message is ATTACK AT DAWN and the key is LEMON.",
    vigStepTwoTitle: "Repeat the key over the letters",
    vigStepTwoText: "Ignore spaces when matching letters: ATTACKATDAWN / LEMONLEMONLE.",
    vigStepThreeTitle: "Turn key letters into shifts",
    vigStepThreeText: "A means shift 0, B means 1, and so on. L shifts 11 places; E shifts 4.",
    vigStepFourTitle: "Shift each message letter",
    vigStepFourText: "The first A shifts by 11 to L. The result is LXFOPVEFRNHR. Spaces and punctuation stay as they are.",
    vigTryTitle: "Try an experiment",
    vigTryOne: "Encrypt ATTACK AT DAWN with LEMON. Then change the key and compare the result.",
    vigTryTwo: "Encrypt a message with repeated letters. Do those letters always become the same ciphertext letter?",
    vigWeaknessTitle: "Why is it not secure today?",
    vigWeaknessText: "The key repeats, so patterns in the message can show up in the ciphertext. Historical methods such as frequency analysis can recover the key and message. Vigenère is useful for learning, but it should not protect real information.",
    vigDemoTitle: "Try the cipher",
    vigModeLabel: "Choose an operation",
    encrypt: "Encrypt",
    decrypt: "Decrypt",
    vigMessageLabel: "Message",
    vigKeyLabel: "Keyword (letters A-Z)",
    vigResultLabel: "Result",
    vigSwap: "Use result as the new message",
    vigTapeTitle: "See each letter change",
    tapeInput: "input",
    tapeKey: "key shift",
    tapeOutput: "output",
    tapeMore: "+{count} more",
    showSource: "Show the source code",
    rsaPageHeading: "RSA: the arithmetic behind public-key encryption",
    rsaPageLead: "Follow the key-generation math, then encrypt and decrypt using plain JavaScript modular arithmetic.",
    rsaIdeaTitle: "The idea in one sentence",
    rsaIdeaText: "RSA builds a public key (e, n) and a private key (d, n). Encryption and decryption are modular exponentiation using those linked exponents.",
    rsaStepsTitle: "The RSA steps",
    rsaStepOneTitle: "Choose two primes",
    rsaStepOneText: "For the default example, p = 61 and q = 53. Real RSA uses enormous randomly generated primes; these tiny values are only for learning.",
    rsaStepTwoTitle: "Calculate the keys",
    rsaStepTwoText: "Calculate n = p × q and φ(n) = (p − 1)(q − 1). Choose e relatively prime to φ(n), then find d so e × d ≡ 1 (mod φ(n)).",
    rsaStepThreeTitle: "Encrypt each byte",
    rsaStepThreeText: "For each message byte m, calculate c = mᵉ mod n using the public key (e, n).",
    rsaStepFourTitle: "Decrypt each number",
    rsaStepFourText: "Recover each byte with m = cᵈ mod n using the private key (d, n).",
    rsaTryTitle: "Try an experiment",
    rsaTryOne: "Encrypt the same message twice. Textbook RSA is deterministic, so both ciphertexts will be identical—that is one reason real RSA needs secure padding.",
    rsaTryTwo: "Try different small prime values and compare n, φ(n), e, and d.",
    rsaSafetyTitle: "This is intentionally insecure",
    rsaSafetyText: "This hand-written textbook RSA is intentionally insecure: its primes are tiny, it has no OAEP padding, and it encrypts each byte independently. It is only a math demonstration. Real systems use vetted cryptographic libraries, secure randomness, large keys, and correct padding; never use this code to protect information.",
    rsaDemoTitle: "Try toy RSA in plain JavaScript",
    rsaDemoWarning: "INSECURE TOY EXAMPLE — never use this for real data. It uses tiny primes and textbook RSA without padding.",
    rsaPrimePLabel: "Prime p (17–1000)",
    rsaPrimeQLabel: "Prime q (17–1000, different from p)",
    rsaGenerateButton: "Calculate demo keys",
    rsaKeysReady: "Demo key pair calculated.",
    rsaParameters: "p = {p}, q = {q}, n = {n}, φ(n) = {phi}, public exponent e = {e}, private exponent d = {d}",
    rsaMessageLabel: "Message to encrypt, or comma-separated decimal ciphertext to decrypt",
    rsaEncryptButton: "Encrypt with public key",
    rsaDecryptButton: "Decrypt with private key",
    rsaSwap: "Use result as input",
    rsaResultLabel: "Result (decimal ciphertext values, separated by commas)",
    rsaTraceEncrypt: "Encryption steps: c = m^e mod n",
    rsaTraceDecrypt: "Decryption steps: m = c^d mod n",
    rsaTraceMore: "… and {count} more byte operations",
    selfCheckVigenere: "Vigenère example check",
    selfCheckPassed: "passed",
    selfCheckFailed: "failed",
    errorKeyLetters: "The key needs at least one letter (A-Z).",
    errorEnterKey: "Enter a key.",
    errorPrimeFormat: "Enter whole-number prime values.",
    errorPrimeRange: "Use prime values from 17 through 1000 for this toy demonstration.",
    errorPrimeInvalid: "Both values must be prime numbers.",
    errorPrimeSame: "Choose two different prime numbers.",
    errorModulusTooSmall: "The product p × q must be greater than 255 to encrypt UTF-8 bytes.",
    errorExponent: "Could not choose a public exponent for these primes.",
    errorInverse: "The public exponent has no modular inverse.",
    errorArithmetic: "Invalid RSA arithmetic parameters.",
    errorCiphertextFormat: "Enter comma-separated decimal ciphertext values.",
    errorCiphertextRange: "A ciphertext value is outside the RSA key range.",
    errorDecryptedRange: "Decryption produced a value outside the UTF-8 byte range.",
    errorInvalidUtf8: "Decryption did not produce valid UTF-8 text."
  },
  ar: {
    homeTitle: "التشفير: تعلّم خوارزميتين | مشروع جامعي",
    vigenerePageTitle: "فيجنير: تعلّم التشفير الكلاسيكي | مشروع جامعي",
    rsaPageTitle: "RSA التعليمي: تعلّم تشفير المفتاح العام | مشروع جامعي",
    navHome: "الرئيسية والمقارنة",
    navVigenere: "فيجنير",
    navRsa: "RSA",
    languageSwitch: "English",
    languageSwitchAria: "تغيير اللغة إلى الإنجليزية",
    projectLabel: "مشروع جامعي · علم التشفير",
    homeHeading: "كيف تعمل الرسائل السرية؟",
    homeLead: "تعلّم باستخدام خوارزميتين: طريقة قديمة لتحريك الحروف، وتشفير RSA بالمفتاح العام. جرّبهما وقارن بينهما.",
    projectBy: "إعداد",
    teamNames: "Kahtan Aldaioub, Kahtan Zaioud, Ali Ismail, and Mohamed Ahmed",
    learningTitle: "ماذا ستتعلّم؟",
    learningOne: "كيف يحوّل المفتاح الرسالة إلى نص مشفّر.",
    learningTwo: "تتبّع فيجنير حرفاً حرفاً، وتعرّف كيف يستخدم RSA مفتاحاً عاماً وآخر خاصاً.",
    learningThree: "لماذا يسهل كسر التشفير القديم، ولماذا يتطلب التشفير الحديث تطبيقاً دقيقاً.",
    chooseLesson: "اختر درساً",
    vigenereCardTitle: "خوارزمية فيجنير",
    vigenereCardText: "خوارزمية كلاسيكية تحرّك كل حرف باستخدام كلمة مفتاح متكررة.",
    rsaCardTitle: "RSA (عرض تعليمي)",
    rsaCardText: "تعرّف على رياضيات المفتاح العام باستخدام أعداد أولية صغيرة والأسس بترديد n.",
    openLesson: "افتح الدرس",
    comparisonTitle: "مقارنة بين الخوارزميتين",
    comparisonCipher: "الخوارزمية",
    comparisonPeriod: "الفترة",
    comparisonMethod: "طريقة العمل",
    comparisonKey: "فكرة المفتاح",
    comparisonLimit: "ما نتعلّمه",
    vigenerePeriod: "القرن السادس عشر",
    vigenereMethod: "تحريك الحروف واحداً تلو الآخر",
    vigenereKey: "كلمة متكررة",
    vigenereLimit: "قد تكشف الأنماط محتوى الرسالة",
    rsaPeriod: "1977؛ وما زال واسع الاستخدام",
    rsaMethod: "تشفير بالمفتاح العام وفكّه بالمفتاح الخاص",
    rsaKey: "زوج من المفاتيح العامة والخاصة",
    rsaLimit: "هذا المثال بأعداد صغيرة غير آمن؛ ويتطلب RSA الحقيقي مفاتيح كبيرة وحشوة",
    safetyTitle: "تنبيه مهم",
    safetyText: "هذه الأمثلة للتعلّم وليست لحماية الرسائل الحقيقية. يمكن كسر فيجنير. درس RSA تطبيق تعليمي غير آمن بأعداد أولية صغيرة ومن دون حشوة. تحتاج الأنظمة الحقيقية إلى مكتبات تشفير موثوقة، وتستخدم RSA عادةً لحماية مفاتيح التشفير المتماثل.",
    vigenerePageHeading: "فيجنير: حرّك الحروف باستخدام مفتاح",
    vigenerePageLead: "درس عملي في خوارزمية تاريخية. غيّر الرسالة أو كلمة المفتاح وشاهد حركة كل حرف.",
    vigIdeaTitle: "الفكرة باختصار",
    vigIdeaText: "يتحرّك كل حرف في الرسالة إلى الأمام بمقدار تحدده الحرف المقابل له في كلمة مفتاح متكررة.",
    vigStepsTitle: "اتبع هذه الخطوات",
    vigStepOneTitle: "اختر رسالة ومفتاحاً",
    vigStepOneText: "مثلاً، الرسالة هي ATTACK AT DAWN والمفتاح هو LEMON.",
    vigStepTwoTitle: "كرّر المفتاح فوق الحروف",
    vigStepTwoText: "تجاهل المسافات عند مطابقة الحروف: ATTACKATDAWN / LEMONLEMONLE.",
    vigStepThreeTitle: "حوّل حروف المفتاح إلى إزاحات",
    vigStepThreeText: "الحرف A يعني إزاحة 0، وB يعني 1، وهكذا. يزيح L بمقدار 11، وE بمقدار 4.",
    vigStepFourTitle: "حرّك كل حرف في الرسالة",
    vigStepFourText: "يتحوّل أول حرف A بعد إزاحته 11 مرتبة إلى L. وتكون النتيجة LXFOPVEFRNHR. تبقى المسافات وعلامات الترقيم كما هي.",
    vigTryTitle: "جرّب بنفسك",
    vigTryOne: "شفّر ATTACK AT DAWN باستخدام LEMON، ثم غيّر المفتاح وقارن النتيجة.",
    vigTryTwo: "شفّر رسالة فيها حروف متكررة. هل يتحوّل الحرف نفسه دائماً إلى الحرف المشفّر نفسه؟",
    vigWeaknessTitle: "لماذا لا تُعدّ آمنة اليوم؟",
    vigWeaknessText: "يتكرر المفتاح، لذلك قد تظهر أنماط الرسالة في النص المشفّر. يمكن لطرق تاريخية مثل تحليل تكرار الحروف استعادة المفتاح والرسالة. فيجنير مفيدة للتعلّم، لكنها لا تحمي المعلومات الحقيقية.",
    vigDemoTitle: "جرّب الخوارزمية",
    vigModeLabel: "اختر العملية",
    encrypt: "تشفير",
    decrypt: "فك التشفير",
    vigMessageLabel: "الرسالة",
    vigKeyLabel: "كلمة المفتاح (حروف A-Z)",
    vigResultLabel: "النتيجة",
    vigSwap: "استخدم النتيجة كرسالة جديدة",
    vigTapeTitle: "شاهد تغيّر كل حرف",
    tapeInput: "الإدخال",
    tapeKey: "إزاحة المفتاح",
    tapeOutput: "الإخراج",
    tapeMore: "+{count} أخرى",
    showSource: "عرض الشيفرة المصدرية",
    rsaPageHeading: "RSA: الرياضيات وراء التشفير بالمفتاح العام",
    rsaPageLead: "تتبّع رياضيات إنشاء المفاتيح، ثم شفّر وفك التشفير باستخدام الحساب بترديد n في JavaScript.",
    rsaIdeaTitle: "الفكرة باختصار",
    rsaIdeaText: "ينشئ RSA مفتاحاً عاماً (e, n) ومفتاحاً خاصاً (d, n). يعتمد التشفير وفكّه على الأسس بترديد n باستخدام هذين الأسّين المرتبطين.",
    rsaStepsTitle: "خطوات RSA",
    rsaStepOneTitle: "اختر عددين أوليين",
    rsaStepOneText: "في المثال الافتراضي p = 61 وq = 53. يستخدم RSA الحقيقي أعداداً أولية ضخمة مولّدة عشوائياً؛ وهذه القيم الصغيرة للتعلّم فقط.",
    rsaStepTwoTitle: "احسب المفاتيح",
    rsaStepTwoText: "احسب n = p × q وφ(n) = (p − 1)(q − 1). اختر e أولياً نسبياً مع φ(n)، ثم أوجد d بحيث e × d ≡ 1 (mod φ(n)).",
    rsaStepThreeTitle: "شفّر كل بايت",
    rsaStepThreeText: "لكل بايت m من الرسالة، احسب c = mᵉ mod n باستخدام المفتاح العام (e, n).",
    rsaStepFourTitle: "فك كل عدد",
    rsaStepFourText: "استعد كل بايت باستخدام m = cᵈ mod n والمفتاح الخاص (d, n).",
    rsaTryTitle: "جرّب بنفسك",
    rsaTryOne: "شفّر الرسالة نفسها مرتين. تشفير RSA النصي حتمي، لذا ستكون النتيجتان متطابقتين؛ وهذا أحد أسباب حاجة RSA الحقيقي إلى حشوة آمنة.",
    rsaTryTwo: "جرّب أعداداً أولية صغيرة مختلفة وقارن n وφ(n) وe وd.",
    rsaSafetyTitle: "هذا المثال غير آمن عمداً",
    rsaSafetyText: "تطبيق RSA النصي هذا غير آمن عمداً: أعداده الأولية صغيرة، ولا يستخدم حشوة OAEP، ويشفّر كل بايت منفرداً. إنه لشرح الرياضيات فقط. تستخدم الأنظمة الحقيقية مكتبات تشفير موثوقة وعشوائية آمنة ومفاتيح كبيرة وحشوة صحيحة؛ لا تستخدم هذا الرمز لحماية المعلومات.",
    rsaDemoTitle: "جرّب RSA تعليمياً باستخدام JavaScript",
    rsaDemoWarning: "مثال تعليمي غير آمن — لا تستخدمه للبيانات الحقيقية. يستخدم أعداداً أولية صغيرة وRSA النصي بلا حشوة.",
    rsaPrimePLabel: "العدد الأولي p (17–1000)",
    rsaPrimeQLabel: "العدد الأولي q (17–1000، مختلف عن p)",
    rsaGenerateButton: "احسب مفاتيح العرض",
    rsaKeysReady: "تم حساب زوج مفاتيح تعليمي.",
    rsaParameters: "p = {p}، q = {q}، n = {n}، φ(n) = {phi}، الأس العام e = {e}، الأس الخاص d = {d}",
    rsaMessageLabel: "رسالة للتشفير، أو نص مشفّر بأعداد عشرية مفصولة بفواصل لفكّه",
    rsaEncryptButton: "تشفير بالمفتاح العام",
    rsaDecryptButton: "فك التشفير بالمفتاح الخاص",
    rsaSwap: "استخدم النتيجة كمدخل",
    rsaResultLabel: "النتيجة (قيم مشفّرة عشرية مفصولة بفواصل)",
    rsaTraceEncrypt: "خطوات التشفير: c = m^e mod n",
    rsaTraceDecrypt: "خطوات فك التشفير: m = c^d mod n",
    rsaTraceMore: "… و{count} عملية بايت أخرى",
    selfCheckVigenere: "فحص مثال فيجنير",
    selfCheckPassed: "ناجح",
    selfCheckFailed: "فشل",
    errorKeyLetters: "يجب أن يحتوي المفتاح على حرف واحد على الأقل من A إلى Z.",
    errorEnterKey: "أدخل مفتاحاً.",
    errorPrimeFormat: "أدخل قيم أعداد أولية صحيحة.",
    errorPrimeRange: "استخدم أعداداً أولية من 17 إلى 1000 لهذا المثال التعليمي.",
    errorPrimeInvalid: "يجب أن تكون القيمتان عددين أوليين.",
    errorPrimeSame: "اختر عددين أوليين مختلفين.",
    errorModulusTooSmall: "يجب أن يكون حاصل p × q أكبر من 255 لتشفير بايتات UTF-8.",
    errorExponent: "تعذّر اختيار أس عام لهذين العددين الأوليين.",
    errorInverse: "لا يوجد معكوس ضربي للأس العام.",
    errorArithmetic: "معاملات حساب RSA غير صالحة.",
    errorCiphertextFormat: "أدخل قيماً عشرية مشفّرة مفصولة بفواصل.",
    errorCiphertextRange: "إحدى قيم النص المشفّر خارج نطاق مفتاح RSA.",
    errorDecryptedRange: "نتج عن فك التشفير قيمة خارج نطاق بايت UTF-8.",
    errorInvalidUtf8: "لم ينتج عن فك التشفير نص UTF-8 صالح."
  }
};

const errorKeys = {
  "The key needs at least one letter (A-Z).": "errorKeyLetters",
  "Enter a key.": "errorEnterKey",
  "Enter whole-number prime values.": "errorPrimeFormat",
  "Use prime values from 17 through 1000 for this toy demonstration.": "errorPrimeRange",
  "Both values must be prime numbers.": "errorPrimeInvalid",
  "Choose two different prime numbers.": "errorPrimeSame",
  "The product p × q must be greater than 255 to encrypt UTF-8 bytes.": "errorModulusTooSmall",
  "Could not choose a public exponent for these primes.": "errorExponent",
  "The public exponent has no modular inverse.": "errorInverse",
  "Invalid RSA arithmetic parameters.": "errorArithmetic",
  "Enter comma-separated decimal ciphertext values.": "errorCiphertextFormat",
  "A ciphertext value is outside the RSA key range.": "errorCiphertextRange",
  "Decryption produced a value outside the UTF-8 byte range.": "errorDecryptedRange",
  "Decryption did not produce valid UTF-8 text.": "errorInvalidUtf8"
};

function translateError(message, lang) {
  const key = errorKeys[message];
  return key && translations[lang] ? translations[lang][key] : message;
}

if (typeof module !== "undefined") {
  module.exports = { translations, translateError };
}

if (typeof document !== "undefined") {
  const params = new URLSearchParams(window.location.search);
  const language = params.get("lang") === "ar" ? "ar" : "en";
  const strings = translations[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (strings[key]) element.textContent = strings[key];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const key = element.dataset.i18nAria;
    if (strings[key]) element.setAttribute("aria-label", strings[key]);
  });

  document.querySelectorAll("[data-language-link]").forEach((link) => {
    const url = new URL(link.getAttribute("href"), window.location.href);
    url.searchParams.set("lang", language);
    link.href = url.href;
  });

  const switchButton = document.getElementById("language-switch");
  if (switchButton) {
    switchButton.textContent = strings.languageSwitch;
    switchButton.setAttribute("aria-label", strings.languageSwitchAria);
    switchButton.addEventListener("click", () => {
      params.set("lang", language === "en" ? "ar" : "en");
      window.location.search = params.toString();
    });
  }

  window.siteI18n = {
    language,
    text: (key, values) => {
      let value = strings[key] || key;
      if (values) {
        Object.keys(values).forEach((name) => {
          value = value.replace("{" + name + "}", String(values[name]));
        });
      }
      return value;
    },
    error: (message) => translateError(message, language),
  };
}
