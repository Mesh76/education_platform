/* ===========================
   منصة تعليمية - data.js
   All Questions & Game Data
   =========================== */

const PLATFORM_DATA = {

  // ===== MATH QUIZ DATA =====
  mathQuiz: [
    {
      id: 1,
      question: "كم يساوي 7 + 8 ؟",
      options: ["13", "15", "14", "16"],
      correct: 1,
      explanation: "7 + 8 = 15، نجمع العددين معاً للحصول على الناتج",
      topic: "الجمع"
    },
    {
      id: 2,
      question: "كم يساوي 25 - 13 ؟",
      options: ["10", "11", "12", "13"],
      correct: 2,
      explanation: "25 - 13 = 12، نطرح العدد الأصغر من الأكبر",
      topic: "الطرح"
    },
    {
      id: 3,
      question: "كم يساوي 6 × 4 ؟",
      options: ["20", "22", "24", "26"],
      correct: 2,
      explanation: "6 × 4 = 24، نضرب العددين معاً",
      topic: "الضرب"
    },
    {
      id: 4,
      question: "كم يساوي 36 ÷ 6 ؟",
      options: ["4", "5", "6", "7"],
      correct: 2,
      explanation: "36 ÷ 6 = 6، نقسم 36 على 6",
      topic: "القسمة"
    },
    {
      id: 5,
      question: "ما هو العدد الذي يأتي بعد 99 ؟",
      options: ["98", "100", "101", "110"],
      correct: 1,
      explanation: "العدد الذي يأتي بعد 99 هو 100",
      topic: "الأعداد"
    },
    {
      id: 6,
      question: "كم يساوي 5 × 5 ؟",
      options: ["20", "25", "30", "35"],
      correct: 1,
      explanation: "5 × 5 = 25",
      topic: "الضرب"
    },
    {
      id: 7,
      question: "ما هو نصف العدد 20 ؟",
      options: ["5", "8", "10", "12"],
      correct: 2,
      explanation: "نصف 20 = 20 ÷ 2 = 10",
      topic: "الكسور"
    },
    {
      id: 8,
      question: "كم يساوي 100 - 45 ؟",
      options: ["55", "60", "65", "50"],
      correct: 0,
      explanation: "100 - 45 = 55",
      topic: "الطرح"
    },
    {
      id: 9,
      question: "كم يساوي 3 × 7 ؟",
      options: ["18", "19", "20", "21"],
      correct: 3,
      explanation: "3 × 7 = 21",
      topic: "الضرب"
    },
    {
      id: 10,
      question: "ما هو مضاعف العدد 4 من بين الخيارات التالية ؟",
      options: ["13", "16", "17", "19"],
      correct: 1,
      explanation: "16 هو مضاعف 4 لأن 4 × 4 = 16",
      topic: "المضاعفات"
    },
    {
      id: 11,
      question: "كم يساوي 48 ÷ 8 ؟",
      options: ["5", "6", "7", "8"],
      correct: 1,
      explanation: "48 ÷ 8 = 6",
      topic: "القسمة"
    },
    {
      id: 12,
      question: "ما هو ثلث العدد 30 ؟",
      options: ["8", "9", "10", "11"],
      correct: 2,
      explanation: "ثلث 30 = 30 ÷ 3 = 10",
      topic: "الكسور"
    }
  ],

  // ===== ARABIC QUIZ DATA =====
  arabicQuiz: [
    {
      id: 1,
      question: "ما جمع كلمة 'كتاب' ؟",
      options: ["كتابات", "كتب", "أكتاب", "كتيبات"],
      correct: 1,
      explanation: "جمع كلمة 'كتاب' هو 'كتب'",
      topic: "الجمع والمفرد"
    },
    {
      id: 2,
      question: "ما مفرد كلمة 'أقلام' ؟",
      options: ["قلمة", "قلم", "أقلم", "قلام"],
      correct: 1,
      explanation: "مفرد 'أقلام' هو 'قلم'",
      topic: "الجمع والمفرد"
    },
    {
      id: 3,
      question: "أي الكلمات التالية اسم ؟",
      options: ["يركض", "جميل", "مدرسة", "على"],
      correct: 2,
      explanation: "'مدرسة' هي اسم لأنها تدل على مكان",
      topic: "أنواع الكلمات"
    },
    {
      id: 4,
      question: "ما ضد كلمة 'كبير' ؟",
      options: ["ضخم", "عملاق", "صغير", "طويل"],
      correct: 2,
      explanation: "ضد 'كبير' هو 'صغير'",
      topic: "الأضداد"
    },
    {
      id: 5,
      question: "أكمل الجملة: 'ذهب الطالب إلى ___' ؟",
      options: ["المدرسة", "المدرسةَ", "المدرسةِ", "المدرسةُ"],
      correct: 0,
      explanation: "الجملة الصحيحة: ذهب الطالب إلى المدرسةِ (مجرورة بالكسرة)",
      topic: "الإعراب"
    },
    {
      id: 6,
      question: "ما مؤنث كلمة 'معلم' ؟",
      options: ["معلمة", "معلمات", "معلمان", "معلمون"],
      correct: 0,
      explanation: "مؤنث 'معلم' هو 'معلمة'",
      topic: "المذكر والمؤنث"
    },
    {
      id: 7,
      question: "كم حرفاً في كلمة 'الشمس' ؟",
      options: ["4", "5", "6", "3"],
      correct: 1,
      explanation: "كلمة 'الشمس' تتكون من 5 أحرف: ا-ل-ش-م-س",
      topic: "الحروف"
    },
    {
      id: 8,
      question: "ما مرادف كلمة 'سعيد' ؟",
      options: ["حزين", "مسرور", "غاضب", "خائف"],
      correct: 1,
      explanation: "مرادف 'سعيد' هو 'مسرور'",
      topic: "المرادفات"
    },
    {
      id: 9,
      question: "أي الجمل التالية صحيحة ؟",
      options: ["الولد يلعبون", "البنت يلعب", "الأطفال يلعبون", "الطفل يلعبون"],
      correct: 2,
      explanation: "'الأطفال يلعبون' جملة صحيحة لأن الفعل جاء مطابقاً للجمع",
      topic: "الجملة الفعلية"
    },
    {
      id: 10,
      question: "ما الحرف الناقص في كلمة 'م_رسة' ؟",
      options: ["د", "ذ", "ز", "ر"],
      correct: 0,
      explanation: "الكلمة هي 'مدرسة' والحرف الناقص هو 'د'",
      topic: "الإملاء"
    }
  ],

  // ===== ENGLISH QUIZ DATA =====
  englishQuiz: [
    {
      id: 1,
      question: "What is the correct spelling?",
      options: ["Scool", "School", "Skool", "Schol"],
      correct: 1,
      explanation: "The correct spelling is 'School'",
      topic: "Spelling"
    },
    {
      id: 2,
      question: "What is the plural of 'child'?",
      options: ["Childs", "Childes", "Children", "Childrens"],
      correct: 2,
      explanation: "The plural of 'child' is 'children'",
      topic: "Plurals"
    },
    {
      id: 3,
      question: "Choose the correct sentence:",
      options: ["She go to school", "She goes to school", "She going to school", "She gone to school"],
      correct: 1,
      explanation: "The correct sentence is 'She goes to school'",
      topic: "Grammar"
    },
    {
      id: 4,
      question: "What color is the sky?",
      options: ["Red", "Green", "Blue", "Yellow"],
      correct: 2,
      explanation: "The sky is blue",
      topic: "Colors"
    },
    {
      id: 5,
      question: "How many days are in a week?",
      options: ["5", "6", "7", "8"],
      correct: 2,
      explanation: "There are 7 days in a week",
      topic: "Numbers"
    },
    {
      id: 6,
      question: "What is the opposite of 'big'?",
      options: ["Large", "Huge", "Small", "Tall"],
      correct: 2,
      explanation: "The opposite of 'big' is 'small'",
      topic: "Opposites"
    },
    {
      id: 7,
      question: "Which animal says 'meow'?",
      options: ["Dog", "Cat", "Cow", "Bird"],
      correct: 1,
      explanation: "A cat says 'meow'",
      topic: "Animals"
    },
    {
      id: 8,
      question: "What comes after Monday?",
      options: ["Sunday", "Wednesday", "Tuesday", "Thursday"],
      correct: 2,
      explanation: "Tuesday comes after Monday",
      topic: "Days"
    },
    {
      id: 9,
      question: "Choose the correct article: '___ apple'",
      options: ["A", "An", "The", "Some"],
      correct: 1,
      explanation: "We use 'An' before words starting with vowels: An apple",
      topic: "Articles"
    },
    {
      id: 10,
      question: "What is 'كتاب' in English?",
      options: ["Pen", "Book", "Bag", "Table"],
      correct: 1,
      explanation: "'كتاب' means 'Book' in English",
      topic: "Vocabulary"
    }
  ],

  // ===== SCIENCE QUIZ DATA =====
  scienceQuiz: [
    {
      id: 1,
      question: "ما هو أكبر كوكب في المجموعة الشمسية ؟",
      options: ["الأرض", "المريخ", "المشتري", "زحل"],
      correct: 2,
      explanation: "المشتري هو أكبر كوكب في المجموعة الشمسية",
      topic: "الفضاء"
    },
    {
      id: 2,
      question: "كم عدد أضلاع المثلث ؟",
      options: ["2", "3", "4", "5"],
      correct: 1,
      explanation: "المثلث له 3 أضلاع",
      topic: "الأشكال الهندسية"
    },
    {
      id: 3,
      question: "ما الذي تحتاجه النباتات للنمو ؟",
      options: ["الماء فقط", "الشمس فقط", "الماء والشمس والتربة", "الهواء فقط"],
      correct: 2,
      explanation: "تحتاج النباتات إلى الماء والشمس والتربة للنمو",
      topic: "النباتات"
    },
    {
      id: 4,
      question: "ما حالة الماء عند التجمد ؟",
      options: ["سائل", "غاز", "صلب", "بخار"],
      correct: 2,
      explanation: "الماء عند التجمد يصبح في الحالة الصلبة (جليد)",
      topic: "حالات المادة"
    },
    {
      id: 5,
      question: "أي الحيوانات التالية من الثدييات ؟",
      options: ["السمكة", "الضفدع", "الحوت", "الطائر"],
      correct: 2,
      explanation: "الحوت من الثدييات رغم أنه يعيش في الماء",
      topic: "الحيوانات"
    },
    {
      id: 6,
      question: "ما مصدر الطاقة الرئيسي للأرض ؟",
      options: ["القمر", "الشمس", "النجوم", "الرياح"],
      correct: 1,
      explanation: "الشمس هي المصدر الرئيسي للطاقة على الأرض",
      topic: "الطاقة"
    },
    {
      id: 7,
      question: "كم عدد الكواكب في مجموعتنا الشمسية ؟",
      options: ["7", "8", "9", "10"],
      correct: 1,
      explanation: "يوجد 8 كواكب في مجموعتنا الشمسية",
      topic: "الفضاء"
    },
    {
      id: 8,
      question: "ما الذي يجعل الهواء ملوثاً ؟",
      options: ["المطر", "الأشجار", "الدخان والغازات الضارة", "الرياح"],
      correct: 2,
      explanation: "الدخان والغازات الضارة تلوث الهواء",
      topic: "البيئة"
    },
    {
      id: 9,
      question: "ما وظيفة القلب في جسم الإنسان ؟",
      options: ["التنفس", "ضخ الدم", "الهضم", "التفكير"],
      correct: 1,
      explanation: "القلب يعمل على ضخ الدم في جميع أنحاء الجسم",
      topic: "جسم الإنسان"
    },
    {
      id: 10,
      question: "ما الذي يحدث للماء عند تسخينه ؟",
      options: ["يتجمد", "يتبخر", "يصبح صلباً", "يختفي"],
      correct: 1,
      explanation: "الماء عند تسخينه يتحول إلى بخار (يتبخر)",
      topic: "حالات المادة"
    }
  ],

  // ===== MEMORY GAME DATA =====
  memoryCards: [
    { id: 1, content: "A", pair: 2 },
    { id: 2, content: "A", pair: 1 },
    { id: 3, content: "B", pair: 4 },
    { id: 4, content: "B", pair: 3 },
    { id: 5, content: "C", pair: 6 },
    { id: 6, content: "C", pair: 5 },
    { id: 7, content: "D", pair: 8 },
    { id: 8, content: "D", pair: 7 },
    { id: 9, content: "E", pair: 10 },
    { id: 10, content: "E", pair: 9 },
    { id: 11, content: "F", pair: 12 },
    { id: 12, content: "F", pair: 11 },
    { id: 13, content: "G", pair: 14 },
    { id: 14, content: "G", pair: 13 },
    { id: 15, content: "H", pair: 16 },
    { id: 16, content: "H", pair: 15 }
  ],

  memoryCardSets: {
    arabic: [
      { value: "أ", display: "أ" }, { value: "ب", display: "ب" },
      { value: "ت", display: "ت" }, { value: "ث", display: "ث" },
      { value: "ج", display: "ج" }, { value: "ح", display: "ح" },
      { value: "خ", display: "خ" }, { value: "د", display: "د" }
    ],
    english: [
      { value: "A", display: "A" }, { value: "B", display: "B" },
      { value: "C", display: "C" }, { value: "D", display: "D" },
      { value: "E", display: "E" }, { value: "F", display: "F" },
      { value: "G", display: "G" }, { value: "H", display: "H" }
    ],
    numbers: [
      { value: "1", display: "١" }, { value: "2", display: "٢" },
      { value: "3", display: "٣" }, { value: "4", display: "٤" },
      { value: "5", display: "٥" }, { value: "6", display: "٦" },
      { value: "7", display: "٧" }, { value: "8", display: "٨" }
    ],
    math: [
      { value: "2+2=4", display: "2+2" }, { value: "3+3=6", display: "3+3" },
      { value: "4+4=8", display: "4+4" }, { value: "5+5=10", display: "5+5" },
      { value: "6+6=12", display: "6+6" }, { value: "7+7=14", display: "7+7" },
      { value: "8+8=16", display: "8+8" }, { value: "9+9=18", display: "9+9" }
    ]
  },

  // ===== WORD MATCH GAME DATA =====
  wordMatchSets: {
    arabicEnglish: [
      { arabic: "كتاب", english: "Book" },
      { arabic: "قلم", english: "Pen" },
      { arabic: "مدرسة", english: "School" },
      { arabic: "معلم", english: "Teacher" },
      { arabic: "طالب", english: "Student" },
      { arabic: "فصل", english: "Classroom" }
    ],
    arabicMeaning: [
      { word: "سعيد", meaning: "مسرور" },
      { word: "كبير", meaning: "ضخم" },
      { word: "سريع", meaning: "خفيف" },
      { word: "جميل", meaning: "حسن" },
      { word: "قديم", meaning: "عتيق" },
      { word: "صعب", meaning: "عسير" }
    ],
    mathEquations: [
      { equation: "5 + 3", result: "8" },
      { equation: "10 - 4", result: "6" },
      { equation: "3 × 4", result: "12" },
      { equation: "20 ÷ 4", result: "5" },
      { equation: "7 + 8", result: "15" },
      { equation: "9 × 2", result: "18" }
    ]
  },

  // ===== SPELLING GAME DATA =====
  spellingWords: {
    easy: [
      { word: "CAT", hint: "حيوان يقول مياو", image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=200&h=200&fit=crop" },
      { word: "DOG", hint: "حيوان وفي", image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=200&h=200&fit=crop" },
      { word: "SUN", hint: "يضيء النهار", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop" },
      { word: "BUS", hint: "وسيلة نقل كبيرة", image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=200&h=200&fit=crop" },
      { word: "PEN", hint: "أداة للكتابة", image: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=200&h=200&fit=crop" }
    ],
    medium: [
      { word: "APPLE", hint: "فاكهة حمراء أو خضراء", image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=200&h=200&fit=crop" },
      { word: "WATER", hint: "نشرب منه", image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=200&h=200&fit=crop" },
      { word: "HOUSE", hint: "نسكن فيه", image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=200&h=200&fit=crop" },
      { word: "BREAD", hint: "طعام أساسي", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&h=200&fit=crop" },
      { word: "CHAIR", hint: "نجلس عليه", image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=200&h=200&fit=crop" }
    ],
    hard: [
      { word: "SCHOOL", hint: "نتعلم فيه", image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=200&h=200&fit=crop" },
      { word: "PENCIL", hint: "أداة رسم وكتابة", image: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=200&h=200&fit=crop" },
      { word: "FLOWER", hint: "نبات جميل", image: "https://images.unsplash.com/photo-1490750967868-88df5691cc17?w=200&h=200&fit=crop" },
      { word: "ORANGE", hint: "فاكهة برتقالية", image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=200&h=200&fit=crop" },
      { word: "RABBIT", hint: "حيوان أبيض ذو آذان طويلة", image: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=200&h=200&fit=crop" }
    ]
  },

  // ===== LEARNING PLAN TOPICS =====
  learningTopics: {
    math: [
      { topic: "الجمع", description: "جمع الأعداد حتى 100", level: "أساسي" },
      { topic: "الطرح", description: "طرح الأعداد حتى 100", level: "أساسي" },
      { topic: "الضرب", description: "جدول الضرب من 1 إلى 10", level: "متوسط" },
      { topic: "القسمة", description: "قسمة الأعداد البسيطة", level: "متوسط" },
      { topic: "الكسور", description: "الكسور البسيطة", level: "متقدم" },
      { topic: "المضاعفات", description: "مضاعفات الأعداد", level: "متقدم" }
    ],
    arabic: [
      { topic: "الحروف", description: "حروف الهجاء العربية", level: "أساسي" },
      { topic: "الجمع والمفرد", description: "تحويل المفرد إلى جمع", level: "أساسي" },
      { topic: "المذكر والمؤنث", description: "التمييز بين المذكر والمؤنث", level: "متوسط" },
      { topic: "الأضداد", description: "كلمات متضادة المعنى", level: "متوسط" },
      { topic: "الإملاء", description: "قواعد الإملاء الأساسية", level: "متقدم" },
      { topic: "الجملة الفعلية", description: "تركيب الجملة الفعلية", level: "متقدم" }
    ],
    english: [
      { topic: "Alphabet", description: "English letters A-Z", level: "أساسي" },
      { topic: "Spelling", description: "Correct word spelling", level: "أساسي" },
      { topic: "Vocabulary", description: "Common English words", level: "متوسط" },
      { topic: "Grammar", description: "Basic grammar rules", level: "متوسط" },
      { topic: "Plurals", description: "Singular and plural forms", level: "متقدم" },
      { topic: "Articles", description: "Using a, an, the", level: "متقدم" }
    ],
    science: [
      { topic: "الفضاء", description: "الكواكب والمجموعة الشمسية", level: "أساسي" },
      { topic: "النباتات", description: "أجزاء النبات واحتياجاته", level: "أساسي" },
      { topic: "الحيوانات", description: "تصنيف الحيوانات", level: "متوسط" },
      { topic: "حالات المادة", description: "الصلب والسائل والغاز", level: "متوسط" },
      { topic: "جسم الإنسان", description: "أعضاء جسم الإنسان", level: "متقدم" },
      { topic: "البيئة", description: "حماية البيئة", level: "متقدم" }
    ]
  },

  // ===== REMEDIAL TIPS =====
  remedialTips: {
    math: {
      "الجمع": [
        "استخدم الأصابع أو العصي للعد",
        "تدرب على الجمع بالأمثلة اليومية",
        "احفظ جدول الجمع الأساسي"
      ],
      "الطرح": [
        "تخيل أنك تأخذ أشياء من مجموعة",
        "استخدم خط الأعداد للمساعدة",
        "تدرب على الطرح بالأشياء الحقيقية"
      ],
      "الضرب": [
        "احفظ جدول الضرب بالترتيب",
        "استخدم الأغاني لحفظ جدول الضرب",
        "تدرب يومياً على جدول ضرب واحد"
      ],
      "القسمة": [
        "تذكر أن القسمة عكس الضرب",
        "استخدم جدول الضرب للمساعدة في القسمة",
        "قسّم الأشياء الحقيقية للفهم"
      ],
      "الكسور": [
        "استخدم الأشكال الهندسية لفهم الكسور",
        "قسّم الدائرة لأجزاء متساوية",
        "استخدم الطعام لشرح الكسور"
      ]
    },
    arabic: {
      "الحروف": [
        "تدرب على كتابة الحروف يومياً",
        "اقرأ كتباً للأطفال بصوت عالٍ",
        "استخدم بطاقات الحروف للحفظ"
      ],
      "الإملاء": [
        "اقرأ الكلمة ثم اكتبها من الذاكرة",
        "انتبه لقواعد الهمزة والتاء المربوطة",
        "تدرب على الكلمات الصعبة يومياً"
      ]
    },
    english: {
      "Spelling": [
        "Practice writing words 3 times each",
        "Use the Look-Cover-Write-Check method",
        "Group similar words together"
      ],
      "Grammar": [
        "Read English sentences aloud",
        "Practice with simple sentence patterns",
        "Watch English educational videos"
      ]
    },
    science: {
      "الفضاء": [
        "شاهد مقاطع فيديو عن الكواكب",
        "ارسم المجموعة الشمسية",
        "احفظ أسماء الكواكب بالترتيب"
      ],
      "حالات المادة": [
        "لاحظ الماء في حالاته المختلفة",
        "جرب تجارب بسيطة في المنزل",
        "ارسم مخططاً لحالات المادة"
      ]
    }
  }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PLATFORM_DATA;
}
