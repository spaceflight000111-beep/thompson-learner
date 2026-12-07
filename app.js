"use strict";

const LANGUAGES = [
  {
    id: "en", name: "Английский", flag: "🇬🇧", speech: "en-US",
    terms: [
      { word: "hello", translation: "привет", sentence: ["hello", ",", "my", "friend"], sentenceRu: "Привет, мой друг." },
      { word: "goodbye", translation: "до свидания", sentence: ["goodbye", ",", "see", "you", "soon"], sentenceRu: "До свидания, скоро увидимся." },
      { word: "please", translation: "пожалуйста", sentence: ["please", ",", "help", "me"], sentenceRu: "Пожалуйста, помоги мне." },
      { word: "thank you", translation: "спасибо", sentence: ["thank you", "for", "your", "help"], sentenceRu: "Спасибо за твою помощь." },
      { word: "friend", translation: "друг", sentence: ["my", "friend", "is", "kind"], sentenceRu: "Мой друг добрый." },
      { word: "water", translation: "вода", sentence: ["I", "drink", "water", "every", "day"], sentenceRu: "Я пью воду каждый день." },
      { word: "book", translation: "книга", sentence: ["this", "book", "is", "interesting"], sentenceRu: "Эта книга интересная." },
      { word: "study", translation: "учиться", sentence: ["we", "study", "English", "together"], sentenceRu: "Мы учим английский вместе." },
      { word: "family", translation: "семья", sentence: ["my", "family", "lives", "nearby"], sentenceRu: "Моя семья живёт неподалёку." }
    ]
  },
  {
    id: "zh", name: "Китайский (мандарин)", flag: "🇨🇳", speech: "zh-CN", joiner: "",
    terms: [
      { word: "你好", reading: "nǐ hǎo", translation: "привет", sentence: ["你好", "！"], sentenceRu: "Привет!" },
      { word: "谢谢", reading: "xièxie", translation: "спасибо", sentence: ["谢谢", "你", "！"], sentenceRu: "Спасибо тебе!" },
      { word: "再见", reading: "zàijiàn", translation: "до свидания", sentence: ["再见", "，", "明天见", "！"], sentenceRu: "До свидания, до встречи завтра." },
      { word: "朋友", reading: "péngyou", translation: "друг", sentence: ["我的", "朋友", "很好"], sentenceRu: "Мой друг хороший." },
      { word: "水", reading: "shuǐ", translation: "вода", sentence: ["我", "想", "喝", "水"], sentenceRu: "Я хочу пить воду." },
      { word: "书", reading: "shū", translation: "книга", sentence: ["这是", "我的", "书"], sentenceRu: "Это моя книга." },
      { word: "学校", reading: "xuéxiào", translation: "школа", sentence: ["我", "去", "学校"], sentenceRu: "Я иду в школу." },
      { word: "学习", reading: "xuéxí", translation: "учиться", sentence: ["我", "学习", "中文"], sentenceRu: "Я учу китайский." },
      { word: "家人", reading: "jiārén", translation: "семья", sentence: ["我", "爱", "我的", "家人"], sentenceRu: "Я люблю свою семью." }
    ]
  },
  {
    id: "es", name: "Испанский", flag: "🇪🇸", speech: "es-ES",
    terms: [
      { word: "hola", translation: "привет", sentence: ["hola", ",", "mi", "amigo"], sentenceRu: "Привет, мой друг." },
      { word: "adiós", translation: "до свидания", sentence: ["adiós", ",", "hasta", "mañana"], sentenceRu: "До свидания, до завтра." },
      { word: "por favor", translation: "пожалуйста", sentence: ["por favor", ",", "ayúdame"], sentenceRu: "Пожалуйста, помоги мне." },
      { word: "gracias", translation: "спасибо", sentence: ["muchas", "gracias", "por", "tu", "ayuda"], sentenceRu: "Большое спасибо за помощь." },
      { word: "amigo", translation: "друг", sentence: ["mi", "amigo", "es", "muy", "amable"], sentenceRu: "Мой друг очень добрый." },
      { word: "agua", translation: "вода", sentence: ["bebo", "agua", "cada", "día"], sentenceRu: "Я пью воду каждый день." },
      { word: "libro", translation: "книга", sentence: ["este", "libro", "es", "interesante"], sentenceRu: "Эта книга интересная." },
      { word: "estudiar", translation: "учиться", sentence: ["me", "gusta", "estudiar", "español"], sentenceRu: "Мне нравится учить испанский." },
      { word: "familia", translation: "семья", sentence: ["mi", "familia", "vive", "aquí"], sentenceRu: "Моя семья живёт здесь." }
    ]
  },
  {
    id: "de", name: "Немецкий", flag: "🇩🇪", speech: "de-DE",
    terms: [
      { word: "hallo", translation: "привет", sentence: ["hallo", ",", "mein", "Freund"], sentenceRu: "Привет, мой друг." },
      { word: "tschüss", translation: "пока", sentence: ["tschüss", ",", "bis", "morgen"], sentenceRu: "Пока, до завтра." },
      { word: "bitte", translation: "пожалуйста", sentence: ["bitte", ",", "hilf", "mir"], sentenceRu: "Пожалуйста, помоги мне." },
      { word: "danke", translation: "спасибо", sentence: ["danke", "für", "deine", "Hilfe"], sentenceRu: "Спасибо за твою помощь." },
      { word: "Freund", translation: "друг", sentence: ["mein", "Freund", "ist", "sehr", "nett"], sentenceRu: "Мой друг очень добрый." },
      { word: "Wasser", translation: "вода", sentence: ["ich", "trinke", "jeden", "Tag", "Wasser"], sentenceRu: "Я пью воду каждый день." },
      { word: "Buch", translation: "книга", sentence: ["dieses", "Buch", "ist", "interessant"], sentenceRu: "Эта книга интересная." },
      { word: "lernen", translation: "учиться", sentence: ["wir", "lernen", "zusammen", "Deutsch"], sentenceRu: "Мы учим немецкий вместе." },
      { word: "Familie", translation: "семья", sentence: ["meine", "Familie", "wohnt", "hier"], sentenceRu: "Моя семья живёт здесь." }
    ]
  },
  {
    id: "fr", name: "Французский", flag: "🇫🇷", speech: "fr-FR",
    terms: [
      { word: "bonjour", translation: "здравствуйте", sentence: ["bonjour", ",", "mon", "ami"], sentenceRu: "Здравствуйте, мой друг." },
      { word: "au revoir", translation: "до свидания", sentence: ["au revoir", ",", "à", "demain"], sentenceRu: "До свидания, до завтра." },
      { word: "s'il vous plaît", translation: "пожалуйста", sentence: ["s'il vous plaît", ",", "aidez-moi"], sentenceRu: "Пожалуйста, помогите мне." },
      { word: "merci", translation: "спасибо", sentence: ["merci", "pour", "votre", "aide"], sentenceRu: "Спасибо за вашу помощь." },
      { word: "ami", translation: "друг", sentence: ["mon", "ami", "est", "très", "gentil"], sentenceRu: "Мой друг очень добрый." },
      { word: "eau", translation: "вода", sentence: ["je", "bois", "de", "l'eau"], sentenceRu: "Я пью воду." },
      { word: "livre", translation: "книга", sentence: ["ce", "livre", "est", "intéressant"], sentenceRu: "Эта книга интересная." },
      { word: "apprendre", translation: "учиться", sentence: ["j'aime", "apprendre", "le", "français"], sentenceRu: "Мне нравится учить французский." },
      { word: "famille", translation: "семья", sentence: ["ma", "famille", "habite", "ici"], sentenceRu: "Моя семья живёт здесь." }
    ]
  },
  {
    id: "ko", name: "Корейский", flag: "🇰🇷", speech: "ko-KR",
    terms: [
      { word: "안녕하세요", translation: "здравствуйте", sentence: ["안녕하세요", "！"], sentenceRu: "Здравствуйте!" },
      { word: "안녕히 가세요", translation: "до свидания", sentence: ["안녕히 가세요", "！"], sentenceRu: "До свидания!" },
      { word: "제발", translation: "пожалуйста", sentence: ["제발", "도와주세요", "！"], sentenceRu: "Пожалуйста, помогите!" },
      { word: "감사합니다", translation: "спасибо", sentence: ["도와주셔서", "감사합니다", "！"], sentenceRu: "Спасибо за помощь!" },
      { word: "친구", translation: "друг", sentence: ["제", "친구는", "친절해요"], sentenceRu: "Мой друг добрый." },
      { word: "물", translation: "вода", sentence: ["저는", "물을", "마셔요"], sentenceRu: "Я пью воду." },
      { word: "책", translation: "книга", sentence: ["이", "책은", "재미있어요"], sentenceRu: "Эта книга интересная." },
      { word: "공부", translation: "учёба", sentence: ["저는", "한국어", "공부를", "해요"], sentenceRu: "Я занимаюсь корейским." },
      { word: "가족", translation: "семья", sentence: ["저는", "가족을", "사랑해요"], sentenceRu: "Я люблю свою семью." }
    ]
  },
  {
    id: "ja", name: "Японский", flag: "🇯🇵", speech: "ja-JP", joiner: "",
    terms: [
      { word: "こんにちは", translation: "здравствуйте", sentence: ["こんにちは", "！"], sentenceRu: "Здравствуйте!" },
      { word: "さようなら", translation: "до свидания", sentence: ["さようなら", "、", "また", "明日"], sentenceRu: "До свидания, до завтра." },
      { word: "お願いします", translation: "пожалуйста", sentence: ["お願いします", "、", "助けて", "ください"], sentenceRu: "Пожалуйста, помогите." },
      { word: "ありがとう", translation: "спасибо", sentence: ["手伝って", "くれて", "ありがとう"], sentenceRu: "Спасибо за помощь." },
      { word: "友達", translation: "друг", sentence: ["私", "の", "友達", "は", "親切", "です"], sentenceRu: "Мой друг добрый." },
      { word: "水", translation: "вода", sentence: ["私", "は", "水", "を", "飲みます"], sentenceRu: "Я пью воду." },
      { word: "本", translation: "книга", sentence: ["この", "本", "は", "面白い", "です"], sentenceRu: "Эта книга интересная." },
      { word: "勉強", translation: "учёба", sentence: ["私", "は", "日本語", "を", "勉強", "します"], sentenceRu: "Я учу японский." },
      { word: "家族", translation: "семья", sentence: ["私", "は", "家族", "が", "大好き", "です"], sentenceRu: "Я очень люблю свою семью." }
    ]
  },
  {
    id: "uz", name: "Узбекский", flag: "🇺🇿", speech: "uz-UZ",
    terms: [
      { word: "salom", translation: "привет", sentence: ["salom", ",", "do'stim"], sentenceRu: "Привет, мой друг." },
      { word: "xayr", translation: "до свидания", sentence: ["xayr", ",", "ertaga", "ko'rishamiz"], sentenceRu: "До свидания, увидимся завтра." },
      { word: "iltimos", translation: "пожалуйста", sentence: ["iltimos", ",", "menga", "yordam", "bering"], sentenceRu: "Пожалуйста, помогите мне." },
      { word: "rahmat", translation: "спасибо", sentence: ["yordamingiz", "uchun", "rahmat"], sentenceRu: "Спасибо за вашу помощь." },
      { word: "do'st", translation: "друг", sentence: ["mening", "do'stim", "juda", "mehribon"], sentenceRu: "Мой друг очень добрый." },
      { word: "suv", translation: "вода", sentence: ["men", "har", "kuni", "suv", "ichaman"], sentenceRu: "Я пью воду каждый день." },
      { word: "kitob", translation: "книга", sentence: ["bu", "kitob", "juda", "qiziqarli"], sentenceRu: "Эта книга очень интересная." },
      { word: "o'rgan", translation: "учить", sentence: ["biz", "o'zbek", "tilini", "o'rganamiz"], sentenceRu: "Мы учим узбекский." },
      { word: "oila", translation: "семья", sentence: ["oila", "muqaddas"], sentenceRu: "Семья — это святое." }
    ]
  },
  {
    id: "tr", name: "Турецкий", flag: "🇹🇷", speech: "tr-TR",
    terms: [
      { word: "merhaba", translation: "привет", sentence: ["merhaba", ",", "arkadaşım"], sentenceRu: "Привет, мой друг." },
      { word: "hoşça kal", translation: "до свидания", sentence: ["hoşça kal", ",", "yarın", "görüşürüz"], sentenceRu: "До свидания, до завтра." },
      { word: "lütfen", translation: "пожалуйста", sentence: ["lütfen", ",", "bana", "yardım", "et"], sentenceRu: "Пожалуйста, помоги мне." },
      { word: "teşekkürler", translation: "спасибо", sentence: ["yardımın", "için", "teşekkürler"], sentenceRu: "Спасибо за твою помощь." },
      { word: "arkadaş", translation: "друг", sentence: ["arkadaşım", "çok", "nazik"], sentenceRu: "Мой друг очень добрый." },
      { word: "su", translation: "вода", sentence: ["her", "gün", "su", "içiyorum"], sentenceRu: "Я пью воду каждый день." },
      { word: "kitap", translation: "книга", sentence: ["bu", "kitap", "çok", "ilginç"], sentenceRu: "Эта книга очень интересная." },
      { word: "öğren", translation: "учить", sentence: ["Türkçe", "öğrenmek", "istiyorum"], sentenceRu: "Я хочу учить турецкий." },
      { word: "aile", translation: "семья", sentence: ["ailem", "burada", "yaşıyor"], sentenceRu: "Моя семья живёт здесь." }
    ]
  },
  {
    id: "ar", name: "Арабский", flag: "🇸🇦", speech: "ar-SA",
    terms: [
      { word: "مرحبا", translation: "привет", sentence: ["مرحبا", "،", "يا", "صديقي"], sentenceRu: "Привет, мой друг." },
      { word: "إلى اللقاء", translation: "до свидания", sentence: ["إلى اللقاء", "،", "أراك", "غدا"], sentenceRu: "До свидания, до завтра." },
      { word: "من فضلك", translation: "пожалуйста", sentence: ["من فضلك", "،", "ساعدني"], sentenceRu: "Пожалуйста, помоги мне." },
      { word: "شكرا", translation: "спасибо", sentence: ["شكرا", "على", "مساعدتك"], sentenceRu: "Спасибо за твою помощь." },
      { word: "صديق", translation: "друг", sentence: ["هو", "صديق", "لطيف", "جدا"], sentenceRu: "Он очень добрый друг." },
      { word: "ماء", translation: "вода", sentence: ["هذا", "ماء", "بارد"], sentenceRu: "Это холодная вода." },
      { word: "كتاب", translation: "книга", sentence: ["هذا", "كتاب", "ممتع"], sentenceRu: "Это интересная книга." },
      { word: "أتعلم", translation: "учиться", sentence: ["أنا", "أتعلم", "اللغة", "العربية"], sentenceRu: "Я учу арабский язык." },
      { word: "عائلة", translation: "семья", sentence: ["هذه", "عائلة", "كبيرة"], sentenceRu: "Это большая семья." }
    ]
  }
];

const EN_UPPER_TERMS = [
  { word: "significant", translation: "значительный", sentence: ["the", "study", "shows", "a", "significant", "change"], sentenceRu: "Исследование показывает значительное изменение." },
  { word: "evidence", translation: "доказательство", sentence: ["the", "report", "provides", "strong", "evidence"], sentenceRu: "Отчёт содержит убедительные доказательства." },
  { word: "contribute", translation: "способствовать", sentence: ["education", "can", "contribute", "to", "growth"], sentenceRu: "Образование может способствовать развитию." },
  { word: "approximately", translation: "приблизительно", sentence: ["approximately", "half", "of", "the", "group", "agreed"], sentenceRu: "Приблизительно половина группы согласилась." },
  { word: "approach", translation: "подход", sentence: ["this", "approach", "may", "solve", "the", "problem"], sentenceRu: "Этот подход может решить проблему." },
  { word: "consequence", translation: "последствие", sentence: ["one", "consequence", "is", "increased", "demand"], sentenceRu: "Одно из последствий — рост спроса." },
  { word: "whereas", translation: "тогда как", sentence: ["sales", "rose", "whereas", "costs", "fell"], sentenceRu: "Продажи выросли, тогда как расходы снизились." },
  { word: "sustainable", translation: "устойчивый", sentence: ["cities", "need", "sustainable", "transport"], sentenceRu: "Городам нужен устойчивый транспорт." },
  { word: "indicate", translation: "указывать", sentence: ["the", "figures", "indicate", "a", "clear", "trend"], sentenceRu: "Данные указывают на явную тенденцию." }
];

const LEVEL_TERM_ROWS = {
  en: [
    ["improve", "улучшать", "we|want|to|improve|our|skills", "Мы хотим улучшить наши навыки."],
    ["experience", "опыт", "experience|helps|us|make|better|choices", "Опыт помогает нам делать лучший выбор."],
    ["advice", "совет", "her|advice|was|very|helpful", "Её совет был очень полезным."],
    ["decision", "решение", "they|made|a|careful|decision", "Они приняли взвешенное решение."],
    ["journey", "путешествие", "the|journey|took|three|hours", "Путешествие заняло три часа."],
    ["although", "хотя", "although|it|was|late|we|continued", "Хотя было поздно, мы продолжили."],
    ["confident", "уверенный", "she|feels|confident|before|the|exam", "Перед экзаменом она чувствует себя уверенно."],
    ["opportunity", "возможность", "this|is|a|great|opportunity|to|learn", "Это отличная возможность учиться."],
    ["reliable", "надёжный", "we|need|reliable|information", "Нам нужна надёжная информация."],
    ["achievement", "достижение", "finishing|the|course|was|a|real|achievement", "Закончить курс было настоящим достижением."]
  ],
  zh: [
    ["练习", "практиковаться", "我|每天|练习|中文", "Я каждый день практикую китайский.", "liànxí"],
    ["旅行", "путешествовать", "我|想|去|中国|旅行", "Я хочу поехать путешествовать в Китай.", "lǚxíng"],
    ["选择", "выбирать", "你|可以|选择|一本|书", "Ты можешь выбрать книгу.", "xuǎnzé"],
    ["需要", "нуждаться", "我|需要|一点|时间", "Мне нужно немного времени.", "xūyào"],
    ["重要", "важный", "学习|很|重要", "Учёба очень важна.", "zhòngyào"],
    ["经验", "опыт", "经验|帮助|我们|成长", "Опыт помогает нам расти.", "jīngyàn"],
    ["解决", "решать", "我们|一起|解决|问题", "Мы вместе решаем проблему.", "jiějué"],
    ["影响", "влиять", "天气|会|影响|计划", "Погода может повлиять на планы.", "yǐngxiǎng"],
    ["机会", "возможность", "这是|一个|好|机会", "Это хорошая возможность.", "jīhuì"],
    ["提高", "улучшать", "每天|练习|可以|提高|水平", "Ежедневная практика может улучшить уровень.", "tígāo"]
  ],
  es: [
    ["mejorar", "улучшать", "quiero|mejorar|mi|español", "Я хочу улучшить свой испанский."],
    ["experiencia", "опыт", "la|experiencia|nos|ayuda|a|aprender", "Опыт помогает нам учиться."],
    ["consejo", "совет", "tu|consejo|fue|muy|útil", "Твой совет был очень полезным."],
    ["decisión", "решение", "tomamos|una|decisión|juntos", "Мы приняли решение вместе."],
    ["viaje", "путешествие", "el|viaje|fue|muy|largo", "Путешествие было очень долгим."],
    ["aunque", "хотя", "aunque|llovía|salimos|a|caminar", "Хотя шёл дождь, мы вышли гулять."],
    ["confianza", "уверенность", "ahora|tengo|más|confianza", "Теперь я увереннее в себе."],
    ["oportunidad", "возможность", "es|una|buena|oportunidad|para|aprender", "Это хорошая возможность учиться."],
    ["lograr", "добиваться", "con|práctica|podemos|lograr|mucho", "С практикой мы можем многого добиться."],
    ["resultado", "результат", "el|resultado|fue|mejor|de|lo|esperado", "Результат оказался лучше ожидаемого."]
  ],
  de: [
    ["verbessern", "улучшать", "ich|möchte|mein|Deutsch|verbessern", "Я хочу улучшить свой немецкий."],
    ["Erfahrung", "опыт", "Erfahrung|hilft|uns|beim|Lernen", "Опыт помогает нам в учёбе."],
    ["Rat", "совет", "dein|Rat|war|sehr|hilfreich", "Твой совет был очень полезным."],
    ["Entscheidung", "решение", "wir|treffen|die|Entscheidung|zusammen", "Мы принимаем решение вместе."],
    ["Reise", "путешествие", "die|Reise|dauert|zwei|Stunden", "Путешествие длится два часа."],
    ["obwohl", "хотя", "obwohl|es|regnete|gingen|wir|spazieren", "Хотя шёл дождь, мы пошли гулять."],
    ["Möglichkeit", "возможность", "das|ist|eine|gute|Möglichkeit", "Это хорошая возможность."],
    ["zuverlässig", "надёжный", "wir|brauchen|zuverlässige|Informationen", "Нам нужна надёжная информация."],
    ["Ergebnis", "результат", "das|Ergebnis|war|sehr|gut", "Результат был очень хорошим."],
    ["erreichen", "достигать", "mit|Übung|kannst|du|dein|Ziel|erreichen", "С практикой ты можешь достичь цели."]
  ],
  fr: [
    ["améliorer", "улучшать", "je|veux|améliorer|mon|français", "Я хочу улучшить свой французский."],
    ["expérience", "опыт", "l'expérience|nous|aide|à|apprendre", "Опыт помогает нам учиться."],
    ["conseil", "совет", "ton|conseil|était|très|utile", "Твой совет был очень полезным."],
    ["décision", "решение", "nous|avons|pris|une|décision|ensemble", "Мы приняли решение вместе."],
    ["voyage", "путешествие", "le|voyage|a|duré|trois|heures", "Путешествие длилось три часа."],
    ["pourtant", "однако", "il|pleuvait|pourtant|nous|sommes|sortis", "Шёл дождь, однако мы вышли."],
    ["occasion", "возможность", "c'est|une|bonne|occasion|d'apprendre", "Это хороший шанс учиться."],
    ["confiant", "уверенный", "elle|est|plus|confiante|maintenant", "Теперь она увереннее в себе."],
    ["résultat", "результат", "le|résultat|est|meilleur|que|prévu", "Результат лучше, чем ожидалось."],
    ["réussir", "добиваться успеха", "avec|du|travail|on|peut|réussir", "С упорной работой можно добиться успеха."]
  ],
  ko: [
    ["연습", "практика", "매일|한국어를|연습해요", "Я каждый день практикую корейский."],
    ["경험", "опыт", "경험은|우리에게|도움이|돼요", "Опыт помогает нам."],
    ["조언", "совет", "그|조언은|정말|유용해요", "Этот совет действительно полезный."],
    ["결정", "решение", "우리는|함께|결정했어요", "Мы решили вместе."],
    ["여행", "путешествие", "여행은|세|시간|걸려요", "Путешествие займёт три часа."],
    ["기회", "возможность", "좋은|기회를|놓치지|마세요", "Не упусти хорошую возможность."],
    ["목표", "цель", "목표를|정하고|계획을|세워요", "Поставь цель и составь план."],
    ["선택", "выбор", "이것은|좋은|선택이에요", "Это хороший выбор."],
    ["변화", "изменение", "작은|변화가|큰|차이를|만들어요", "Небольшие изменения создают большую разницу."],
    ["성공", "успех", "꾸준한|연습은|성공으로|이어져요", "Постоянная практика ведёт к успеху."]
  ],
  ja: [
    ["練習", "практика", "毎日|日本語を|練習します", "Я каждый день практикую японский."],
    ["経験", "опыт", "経験は|学びに|役立ちます", "Опыт полезен для учёбы."],
    ["助言", "совет", "その|助言は|とても|役立ちます", "Этот совет очень полезен."],
    ["決定", "решение", "私たちは|一緒に|決定しました", "Мы решили вместе."],
    ["旅行", "путешествие", "旅行は|三時間|かかります", "Путешествие займёт три часа."],
    ["機会", "возможность", "良い|機会を|逃さないで", "Не упусти хорошую возможность."],
    ["目標", "цель", "目標を|決めて|計画を|立てます", "Я ставлю цель и составляю план."],
    ["選択", "выбор", "これは|良い|選択です", "Это хороший выбор."],
    ["変化", "изменение", "小さな|変化が|大きな|違いを|作ります", "Небольшие изменения создают большую разницу."],
    ["成功", "успех", "毎日の|練習が|成功に|つながります", "Ежедневная практика ведёт к успеху."]
  ],
  uz: [
    ["rivojlan", "развиваться", "har|kuni|mashq|qilsak|rivojlanamiz", "Если практиковаться каждый день, мы будем развиваться."],
    ["tajriba", "опыт", "tajriba|bizga|yordam|beradi", "Опыт помогает нам."],
    ["maslahat", "совет", "bu|maslahat|juda|foydali", "Этот совет очень полезный."],
    ["qaror", "решение", "biz|birga|qaror|qildik", "Мы приняли решение вместе."],
    ["sayohat", "путешествие", "sayohat|uch|soat|davom|etadi", "Путешествие длится три часа."],
    ["imkoniyat", "возможность", "bu|yaxshi|imkoniyat", "Это хорошая возможность."],
    ["maqsad", "цель", "maqsad|qo'yib|reja|tuzamiz", "Мы ставим цель и составляем план."],
    ["tanlov", "выбор", "bu|to'g'ri|tanlov", "Это правильный выбор."],
    ["o'zgarish", "изменение", "kichik|o'zgarish|katta|natija|beradi", "Небольшое изменение даёт большой результат."],
    ["muvaffaqiyat", "успех", "mehnat|muvaffaqiyatga|olib|keladi", "Упорный труд приводит к успеху."]
  ],
  tr: [
    ["geliştirmek", "улучшать", "Türkçemi|geliştirmek|istiyorum", "Я хочу улучшить свой турецкий."],
    ["deneyim", "опыт", "deneyim|öğrenmemize|yardımcı|olur", "Опыт помогает нам учиться."],
    ["tavsiye", "совет", "bu|tavsiye|çok|yararlı", "Этот совет очень полезный."],
    ["karar", "решение", "birlikte|bir|karar|verdik", "Мы приняли решение вместе."],
    ["seyahat", "путешествие", "seyahat|üç|saat|sürüyor", "Путешествие длится три часа."],
    ["fırsat", "возможность", "bu|iyi|bir|fırsat", "Это хорошая возможность."],
    ["amaç", "цель", "amaç|belirleyip|plan|yapalım", "Давай определим цель и составим план."],
    ["seçim", "выбор", "bu|doğru|bir|seçim", "Это правильный выбор."],
    ["değişim", "изменение", "küçük|bir|değişim|büyük|fark|yaratır", "Маленькое изменение создаёт большую разницу."],
    ["başarı", "успех", "düzenli|çalışma|başarı|getirir", "Регулярная работа приносит успех."]
  ],
  ar: [
    ["تطوير", "развитие", "التدريب|يساعد|على|تطوير|المهارات", "Практика помогает развивать навыки."],
    ["تجربة", "опыт", "التجربة|تساعدنا|على|التعلم", "Опыт помогает нам учиться."],
    ["نصيحة", "совет", "هذه|النصيحة|مفيدة|جدا", "Этот совет очень полезный."],
    ["قرار", "решение", "اتخذنا|القرار|معا", "Мы приняли решение вместе."],
    ["رحلة", "путешествие", "الرحلة|تستغرق|ثلاث|ساعات", "Путешествие занимает три часа."],
    ["فرصة", "возможность", "هذه|فرصة|جيدة", "Это хорошая возможность."],
    ["هدف", "цель", "نحدد|الهدف|ونضع|خطة", "Мы определяем цель и составляем план."],
    ["اختيار", "выбор", "هذا|اختيار|جيد", "Это хороший выбор."],
    ["تغيير", "изменение", "تغيير|صغير|يصنع|فرقا|كبيرا", "Небольшое изменение создаёт большую разницу."],
    ["نجاح", "успех", "العمل|المستمر|يؤدي|إلى|النجاح", "Постоянная работа ведёт к успеху."]
  ]
};

const ZH_UPPER_ROWS = [
  ["观点", "точка зрения", "我|理解|你的|观点", "Я понимаю твою точку зрения.", "guāndiǎn"],
  ["责任", "ответственность", "每个人|都有|自己的|责任", "У каждого есть своя ответственность.", "zérèn"],
  ["影响", "влияние", "这个|变化|产生了|很大|影响", "Это изменение оказало большое влияние.", "yǐngxiǎng"],
  ["结果", "результат", "最后|的|结果|令人|满意", "Итоговый результат удовлетворительный.", "jiéguǒ"],
  ["建议", "рекомендация", "我|接受|这个|建议", "Я принимаю эту рекомендацию.", "jiànyì"],
  ["发展", "развитие", "教育|推动|社会|发展", "Образование способствует развитию общества.", "fāzhǎn"],
  ["适应", "приспосабливаться", "我们|需要|适应|新的|环境", "Нам нужно приспособиться к новой обстановке.", "shìyìng"],
  ["措施", "мера", "学校|采取了|新的|措施", "Школа приняла новые меры.", "cuòshī"],
  ["趋势", "тенденция", "这是|一个|明显的|趋势", "Это заметная тенденция.", "qūshì"],
  ["改善", "улучшать", "我们|可以|改善|学习|环境", "Мы можем улучшить условия обучения.", "gǎishàn"]
];

const HSK_TERM_ROWS = {
  "hsk-1": [
    ["你好", "привет", "你好|！", "Привет!", "nǐ hǎo"],
    ["谢谢", "спасибо", "谢谢|你|！", "Спасибо тебе!", "xièxie"],
    ["再见", "до свидания", "再见|，|明天见|！", "До свидания, до встречи завтра.", "zàijiàn"],
    ["朋友", "друг", "我的|朋友|很好", "Мой друг хороший.", "péngyou"],
    ["水", "вода", "我|想|喝|水", "Я хочу пить воду.", "shuǐ"]
  ],
  "hsk-2": [
    ["书", "книга", "这是|我的|书", "Это моя книга.", "shū"],
    ["学校", "школа", "我|去|学校", "Я иду в школу.", "xuéxiào"],
    ["学习", "учиться", "我|学习|中文", "Я учу китайский.", "xuéxí"],
    ["喜欢", "нравиться", "我|喜欢|喝茶", "Мне нравится пить чай.", "xǐhuan"],
    ["今天", "сегодня", "今天|天气|很好", "Сегодня хорошая погода.", "jīntiān"]
  ],
  "hsk-3": LEVEL_TERM_ROWS.zh.slice(0, 5),
  "hsk-4": LEVEL_TERM_ROWS.zh.slice(5, 10),
  "hsk-5": ZH_UPPER_ROWS.slice(0, 5),
  "hsk-6": ZH_UPPER_ROWS.slice(5, 10)
};

const UPPER_TERM_ROWS = {
  es: [
    ["desafío", "вызов", "este|desafío|requiere|una|respuesta|creativa", "Эта задача требует творческого ответа."],
    ["beneficioso", "полезный", "el|ejercicio|regular|es|beneficioso|para|la|salud", "Регулярная физическая активность полезна для здоровья."],
    ["perspectiva", "точка зрения", "desde|otra|perspectiva|el|problema|parece|distinto", "С другой точки зрения проблема кажется иной."],
    ["lograr", "достигать", "con|esfuerzo|podemos|lograr|nuestro|objetivo", "С усилиями мы можем достичь своей цели."],
    ["sostenible", "устойчивый", "la|ciudad|busca|un|transporte|sostenible", "Город стремится к устойчивому транспорту."]
  ],
  de: [
    ["Herausforderung", "вызов", "diese|Herausforderung|erfordert|eine|kreative|Lösung", "Этот вызов требует творческого решения."],
    ["nachhaltig", "устойчивый", "die|Stadt|braucht|nachhaltige|Verkehrsmittel", "Городу нужен устойчивый транспорт."],
    ["beeinflussen", "влиять", "soziale|Medien|beeinflussen|unsere|Meinung", "Социальные сети влияют на наше мнение."],
    ["Zusammenhang", "связь", "es|gibt|einen|Zusammenhang|zwischen|Lernen|und|Übung", "Между учёбой и практикой есть связь."],
    ["verfügbar", "доступный", "die|Informationen|sind|online|verfügbar", "Информация доступна онлайн."]
  ],
  fr: [
    ["enjeu", "важная задача", "ce|projet|représente|un|enjeu|important", "Этот проект представляет собой важную задачу."],
    ["durable", "устойчивый", "nous|cherchons|une|solution|durable", "Мы ищем устойчивое решение."],
    ["approfondir", "углублять", "elle|veut|approfondir|ses|connaissances", "Она хочет углубить свои знания."],
    ["pourtant", "однако", "le|plan|est|simple|pourtant|efficace", "План прост, но эффективен."],
    ["atteindre", "достигать", "nous|pouvons|atteindre|cet|objectif", "Мы можем достичь этой цели."]
  ],
  ko: [
    ["복잡하다", "сложный", "문제가|복잡하다", "Проблема сложная."],
    ["다양한", "разнообразный", "다양한|문화가|있습니다", "Здесь есть разные культуры."],
    ["해결책", "решение", "이|해결책은|효과적입니다", "Это решение эффективно."],
    ["환경", "окружающая среда", "환경을|보호해야|합니다", "Нужно защищать окружающую среду."],
    ["지속적인", "постоянный", "지속적인|연습이|중요합니다", "Постоянная практика важна."]
  ],
  ja: [
    ["複雑", "сложный", "この|問題|は|複雑|です", "Эта проблема сложная."],
    ["解決策", "решение", "効果的な|解決策を|探します", "Мы ищем эффективное решение."],
    ["持続可能", "устойчивый", "持続可能な|社会を|目指します", "Мы стремимся к устойчивому обществу."],
    ["影響", "влияние", "環境への|影響を|考えます", "Мы учитываем влияние на окружающую среду."],
    ["達成", "достижение", "目標を|達成|しました", "Мы достигли цели."]
  ],
  uz: [
    ["mas'uliyat", "ответственность", "bu|bizning|mas'uliyatimiz", "Это наша ответственность."],
    ["samarali", "эффективный", "samarali|usul|natija|beradi", "Эффективный метод даёт результат."],
    ["barqaror", "устойчивый", "barqaror|rivojlanish|muhim", "Устойчивое развитие важно."],
    ["tahlil", "анализ", "natijalarni|tahlil|qilamiz", "Мы анализируем результаты."],
    ["yondashuv", "подход", "bu|yangi|yondashuv", "Это новый подход."]
  ],
  tr: [
    ["sürdürülebilir", "устойчивый", "sürdürülebilir|bir|gelecek|için|çalışıyoruz", "Мы работаем ради устойчивого будущего."],
    ["karmaşık", "сложный", "bu|karmaşık|sorunu|çözelim", "Давай решим эту сложную проблему."],
    ["çözüm", "решение", "birlikte|etkili|bir|çözüm|bulduk", "Мы вместе нашли эффективное решение."],
    ["sorumluluk", "ответственность", "sorumluluk|paylaşılmalıdır", "Ответственность следует разделять."],
    ["yaklaşım", "подход", "bu|yaklaşım|daha|başarılı", "Этот подход более успешный."]
  ],
  ar: [
    ["مستدام", "устойчивый", "نحتاج|إلى|حل|مستدام", "Нам нужно устойчивое решение."],
    ["معقد", "сложный", "هذا|الموضوع|معقد", "Эта тема сложная."],
    ["تحليل", "анализ", "نقوم|بتحليل|النتائج", "Мы анализируем результаты."],
    ["مسؤولية", "ответственность", "هذه|مسؤولية|الجميع", "Это всеобщая ответственность."],
    ["فعّال", "эффективный", "هذا|أسلوب|فعّال", "Это эффективный метод."]
  ]
};

const STANDARD_LEVELS = [
  { id: "beginner", name: "Beginner", ru: "Начинающий", tag: "A1", detail: "Простые слова, выбор ответа и задания на слух.", modes: ["choice", "listen", "choice", "listen", "choice"], offset: 0 },
  { id: "elementary", name: "Elementary", ru: "Элементарный", tag: "A2", detail: "Базовые фразы, перевод и короткие ответы.", modes: ["choice", "type", "context", "listen", "choice"], offset: 1 },
  { id: "pre-intermediate", name: "Pre-Intermediate", ru: "Ниже среднего", tag: "A2–B1", detail: "Новые тематические слова, контекст и сборка фраз.", modes: ["context", "type", "choice", "reorder", "listen"], offset: 2 },
  { id: "intermediate", name: "Intermediate", ru: "Средний", tag: "B1", detail: "Сложнее контекст: чтение, порядок слов и самостоятельный ответ.", modes: ["reading", "context", "reorder", "type", "reading"], offset: 3 },
  { id: "upper-intermediate", name: "Upper-Intermediate", ru: "Выше среднего", tag: "B2", detail: "Продвинутые выражения, чтение и построение сложных фраз.", modes: ["reading", "reorder", "context", "type", "listen"], offset: 4 }
];
const HSK_LEVELS = [
  { id: "hsk-1", name: "HSK 1", ru: "Начальный", tag: "HSK 1", detail: "Базовые иероглифы, простые слова и короткие фразы.", modeLevel: "beginner", modes: ["choice", "listen", "choice", "listen", "choice"] },
  { id: "hsk-2", name: "HSK 2", ru: "Базовый", tag: "HSK 2", detail: "Повседневные слова, чтение и короткие предложения.", modeLevel: "elementary", modes: ["choice", "type", "context", "listen", "choice"] },
  { id: "hsk-3", name: "HSK 3", ru: "Ниже среднего", tag: "HSK 3", detail: "Новые тематические слова и фразы в контексте.", modeLevel: "pre-intermediate", modes: ["context", "type", "choice", "reorder", "listen"] },
  { id: "hsk-4", name: "HSK 4", ru: "Средний", tag: "HSK 4", detail: "Чтение, контекст, порядок слов и самостоятельные ответы.", modeLevel: "intermediate", modes: ["reading", "context", "reorder", "type", "reading"] },
  { id: "hsk-5", name: "HSK 5", ru: "Выше среднего", tag: "HSK 5", detail: "Более сложная лексика, чтение и построение фраз.", modeLevel: "upper-intermediate", modes: ["reading", "reorder", "context", "type", "listen"] },
  { id: "hsk-6", name: "HSK 6", ru: "Продвинутый", tag: "HSK 6", detail: "Продвинутые выражения, чтение и точный выбор значений.", modeLevel: "upper-intermediate", modes: ["reading", "reorder", "context", "type", "listen"] }
];
const LEVELS = [...STANDARD_LEVELS, ...HSK_LEVELS];

const LESSONS = [
  { title: "Новые слова", description: "Слова и значения", icon: "✦", focus: "words" },
  { title: "Фразы в контексте", description: "Подбери фразу", icon: "▤", focus: "phrases" },
  { title: "Аудирование", description: "Слушай и выбирай", icon: "◖", focus: "listening" },
  { title: "Собери фразу", description: "Порядок слов", icon: "↔", focus: "phrases" },
  { title: "Чтение и смысл", description: "Короткий текст", icon: "▧", focus: "reading" },
  { title: "Повтори пройденное", description: "Смешанная практика", icon: "◎", focus: "review" },
  { title: "Слова на практике", description: "Закрепи новые слова", icon: "✦", focus: "words" },
  { title: "Полезные фразы", description: "Выбери подходящий ответ", icon: "▤", focus: "phrases" },
  { title: "Узнай на слух", description: "Слушай и отвечай", icon: "◖", focus: "listening" },
  { title: "Напиши ответ", description: "Вспомни слово сам", icon: "✎", focus: "writing" },
  { title: "Прочитай и пойми", description: "Текст на изучаемом языке", icon: "▧", focus: "reading" },
  { title: "Финальная практика", description: "Проверь, что запомнил", icon: "◎", focus: "review" }
];
const CHAT_LEVELS = [
  { id: "beginner", name: "Beginner", promptStyle: 0 },
  { id: "elementary", name: "Elementary", promptStyle: 0 },
  { id: "pre-intermediate", name: "Pre-Intermediate", promptStyle: 1 },
  { id: "intermediate", name: "Intermediate", promptStyle: 1 },
  { id: "upper-intermediate", name: "Upper-Intermediate", promptStyle: 2 }
];
const CHAT_TOPICS = [
  {
    id: "travel", title: "Путешествия", icon: "✈", description: "Аэропорт, отель и новые места",
    questions: [
      ["Where would you like to travel?", "Which place would you recommend to a visitor?", "What kind of trip do you enjoy most?"],
      ["What do you usually pack for a trip?", "Tell me about a memorable journey.", "How do you like to explore a new city?"],
      ["How can tourism benefit a local community?", "What makes a destination worth visiting?", "How do you balance planning and spontaneity when travelling?"]
    ],
    examples: ["I would like to visit London.", "I enjoy exploring new cities."]
  },
  {
    id: "school", title: "Школа и учёба", icon: "📚", description: "Предметы, уроки и планы",
    questions: [
      ["What is your favourite subject?", "What do you like learning about?", "What do you usually do after class?"],
      ["Which skill would you like to improve this year?", "How do you prepare for a test?", "What makes a lesson interesting for you?"],
      ["How can schools help students become independent learners?", "Which skills will be most useful in your future?", "What would you change about the way people learn?"]
    ],
    examples: ["My favourite subject is English.", "I want to learn something new."]
  },
  {
    id: "food", title: "Еда и кафе", icon: "☕", description: "Закажи любимое блюдо",
    questions: [
      ["What is your favourite food?", "What would you like to order?", "Do you prefer sweet or savoury food?"],
      ["Can you describe how to make a dish you like?", "What food would you recommend to a visitor?", "Do you prefer eating at home or at a restaurant?"],
      ["How do food traditions bring people together?", "What factors influence the food people choose?", "How can restaurants make their menus more sustainable?"]
    ],
    examples: ["I would like a cup of tea, please.", "My favourite dish is plov."]
  },
  {
    id: "hobbies", title: "Хобби", icon: "🎨", description: "Интересы и свободное время",
    questions: [
      ["What do you like doing in your free time?", "Do you enjoy music or sports more?", "What is a fun activity you do with friends?"],
      ["How did you get interested in your favourite hobby?", "What hobby would you like to try next?", "How often do you make time for your interests?"],
      ["Why do you think people need creative hobbies?", "How have digital platforms changed people's hobbies?", "Can a hobby become a career? Why or why not?"]
    ],
    examples: ["I enjoy playing football.", "I like drawing in my free time."]
  },
  {
    id: "daily-life", title: "Каждый день", icon: "☀", description: "Распорядок и привычки",
    questions: [
      ["What time do you usually wake up?", "What do you like doing in the morning?", "What is your favourite day of the week?"],
      ["What is one habit you would like to build?", "How do you organize a busy day?", "What helps you relax after a long day?"],
      ["How have people's daily routines changed in recent years?", "Which small habit has had a positive effect on your life?", "Do you think people have enough free time nowadays?"]
    ],
    examples: ["I usually wake up at seven.", "I like reading before bed."]
  },
  {
    id: "friends", title: "Друзья", icon: "💬", description: "Знакомство и разговоры",
    questions: [
      ["What do you like doing with your friends?", "How do you usually meet new people?", "What makes someone a good friend?"],
      ["Tell me about a fun day with your friends.", "How do you stay in touch with people who live far away?", "What do you value most in a friendship?"],
      ["How do friendships change as people get older?", "Can online friendships be as meaningful as in-person ones?", "What helps people resolve disagreements with friends?"]
    ],
    examples: ["I like spending time with my friends.", "A good friend is kind and honest."]
  }
];
const DAILY_PHRASES = [
  { phrase: "Could you say that again, please?", translation: "Не могли бы вы повторить, пожалуйста?", example: "Полезно, если не расслышал собеседника." },
  { phrase: "I'm looking forward to it.", translation: "Я с нетерпением этого жду.", example: "Например: I'm looking forward to the weekend." },
  { phrase: "That sounds like a great idea.", translation: "Звучит как отличная идея.", example: "Дружелюбный ответ в обычном разговоре." },
  { phrase: "Could I have the menu, please?", translation: "Можно мне меню, пожалуйста?", example: "Удобная фраза для кафе или ресторана." },
  { phrase: "I'm not sure, but I think…", translation: "Я не уверен, но думаю…", example: "Начни так ответ, если хочешь немного подумать." },
  { phrase: "What do you recommend?", translation: "Что вы посоветуете?", example: "Спроси совета в кафе или в новом городе." },
  { phrase: "It was nice talking to you.", translation: "Было приятно с вами поговорить.", example: "Подходит для вежливого завершения беседы." }
];
const STORAGE_KEY = "lingua-trail-progress-v2";
const LEGACY_KEY = "lingua-trail-progress-v1";
const INTERFACE_LOCALES = {
  ru: {
    nav_learn: "Курс", nav_chat: "Практика", nav_words: "Слова", nav_profile: "Прогресс",
    menu: "МЕНЮ", my_path: "Мой путь", streak: "дней", theme_dark: "Тёмная", theme_light: "Светлая",
    greeting: "Продолжай в своём темпе", language: "Язык", level: "Уровень", course: "ТВОЙ КУРС",
    description: "короткие уроки по уровню", start: "Начать урок", repeat: "Повторить курс",
    continue: "Продолжить · урок", practice: "Практика", practice_hint: "Короткий разговор на выбранную тему",
    phrase_day: "ФРАЗА ДНЯ", listen: "Послушать", challenge_min: "1 МИНУТА", challenge: "Вопрос дня",
    question: "Что означает «", question_end: "»?", correct: "Верно! +5 XP", wrong: "Не совсем. Попробуй ещё раз.",
    complete_today: "Готово на сегодня · +5 XP уже получены.", lessons: "Уроки", lesson: "Урок",
    all: "Все", words: "Слова", phrases: "Фразы", listening: "На слух", reading: "Чтение", writing: "Письмо", review: "Повтор",
    unit: "Уроки курса", choose: "Выбери урок", completed: "Пройдено · повторить", progress: "уроков",
    profile_title: "Мой прогресс", profile_course: "Текущий курс", xp: "XP", streak_label: "дней подряд",
    practice_title: "Разговорная практика", topic: "Тема", start_chat: "Начать", submit: "Отправить",
    words_title: "Мои слова", words_hint: "Слова из уроков", interface_language: "Язык интерфейса",
    weekly_goal_label: "НЕДЕЛЬНАЯ ЦЕЛЬ", weekly_goal_title: "Учись регулярно", weekly_goal_more: "Ещё немного — и цель выполнена.",
    weekly_goal_done: "Цель выполнена!", study_time_label: "ВРЕМЯ УЧЁБЫ", study_time_today: "Сегодня",
    study_time_start: "Начни короткую сессию.", study_time_practice: "Отличная короткая сессия.",
    next_goal_label: "СЛЕДУЮЩАЯ ЦЕЛЬ", next_goal_title: "Сделай первый шаг", next_goal_lesson: "урок",
    next_goal_desc: "Пройди урок и получи XP.", goal_streak_label: "Продолжай", goal_streak_desc: "Сохрани серию занятий.",
    today: "СЕГОДНЯ", streak_short: "Стрик", xp_total: "XP всего"
  },
  en: {
    nav_learn: "Course", nav_chat: "Practice", nav_words: "Words", nav_profile: "Progress",
    menu: "MENU", my_path: "My path", streak: "days", theme_dark: "Dark", theme_light: "Light",
    greeting: "Keep going at your pace", language: "Language", level: "Level", course: "YOUR COURSE",
    description: "short lessons for your level", start: "Start lesson", repeat: "Repeat course",
    continue: "Continue · lesson", practice: "Practice", practice_hint: "A short conversation on a chosen topic",
    phrase_day: "PHRASE OF THE DAY", listen: "Listen", challenge_min: "1 MINUTE", challenge: "Daily question",
    question: "What does «", question_end: "» mean?", correct: "Correct! +5 XP", wrong: "Not quite. Try again.",
    complete_today: "Done for today · +5 XP already earned.", lessons: "Lessons", lesson: "Lesson",
    all: "All", words: "Words", phrases: "Phrases", listening: "Listening", reading: "Reading", writing: "Writing", review: "Review",
    unit: "Course lessons", choose: "Choose a lesson", completed: "Completed · repeat", progress: "lessons",
    profile_title: "My progress", profile_course: "Current course", xp: "XP", streak_label: "day streak",
    practice_title: "Speaking practice", topic: "Topic", start_chat: "Start", submit: "Send",
    words_title: "My words", words_hint: "Words from lessons", interface_language: "Interface language",
    weekly_goal_label: "WEEKLY GOAL", weekly_goal_title: "Stay consistent", weekly_goal_more: "A little more — and the goal is complete.",
    weekly_goal_done: "Goal complete!", study_time_label: "STUDY TIME", study_time_today: "Today",
    study_time_start: "Start a short session.", study_time_practice: "Great short session.",
    next_goal_label: "NEXT GOAL", next_goal_title: "Take the first step", next_goal_lesson: "lesson",
    next_goal_desc: "Complete a lesson and earn XP.", goal_streak_label: "Keep going", goal_streak_desc: "Maintain your study streak.",
    today: "TODAY", streak_short: "Streak", xp_total: "Total XP"
  },
  uz: {
    nav_learn: "Kurs", nav_chat: "Mashq", nav_words: "So‘zlar", nav_profile: "Natija",
    menu: "MENYU", my_path: "Mening yo‘lim", streak: "kun", theme_dark: "Qorong‘i", theme_light: "Yorug‘",
    greeting: "O‘zingning suratingda davom et", language: "Til", level: "Daraja", course: "SENING KURSING",
    description: "darajangiz uchun qisqa darslar", start: "Darsni boshlash", repeat: "Kursni takrorlash",
    continue: "Davom etish · dars", practice: "Mashq", practice_hint: "Tanlangan mavzuda qisqa suhbat",
    phrase_day: "KUNNING IBORASI", listen: "Tinglash", challenge_min: "1 DAQIQA", challenge: "Kun savoli",
    question: "«", question_end: "» nimani anglatadi?", correct: "To‘g‘ri! +5 XP", wrong: "Hali emas. Yana urining.",
    complete_today: "Bugun tugadi · +5 XP oldin olingan.", lessons: "Darslar", lesson: "Dars",
    all: "Hammasi", words: "So‘zlar", phrases: "Ibora", listening: "Eshitish", reading: "O‘qish", writing: "Yozish", review: "Takrorlash",
    unit: "Kurs darslari", choose: "Darsni tanlang", completed: "Tugallangan · takrorlash", progress: "dars",
    profile_title: "Mening natijam", profile_course: "Joriy kurs", xp: "XP", streak_label: "kun ketma-ket",
    practice_title: "Og‘zaki mashq", topic: "Mavzu", start_chat: "Boshlash", submit: "Yuborish",
    words_title: "Mening so‘zlarim", words_hint: "Darslardan so‘zlar", interface_language: "Interfeys tili",
    weekly_goal_label: "HAFTALIK MAQSAD", weekly_goal_title: "Muntazam o‘rgan", weekly_goal_more: "Biroz yana — maqsad bajariladi.",
    weekly_goal_done: "Maqsad bajarildi!", study_time_label: "O‘QISH VAQTI", study_time_today: "Bugun",
    study_time_start: "Qisqa mashg‘ulotni boshlang.", study_time_practice: "Yaxshi qisqa mashg‘ulot.",
    next_goal_label: "KEYINGI MAQSAD", next_goal_title: "Birinchi qadam", next_goal_lesson: "dars",
    next_goal_desc: "Darsni tugating va XP oling.", goal_streak_label: "Davom eting", goal_streak_desc: "Mashg‘ulot seriyasini saqlang.",
    today: "BUGUN", streak_short: "Seriya", xp_total: "Jami XP"
  }
};
const defaultState = { xp: 0, streak: 0, lastStudyDate: null, completedChallenges: [], currentLanguage: "en", currentLevel: "beginner", interfaceLanguage: "ru", theme: "light", speechVoiceURI: "", speechRate: 0.9, autoSpeak: true, courses: {} };
let state = loadState();
let activeLesson = 0;
let activeLessonFocus = "all";
let questionIndex = 0;
let activeQuestions = [];
let selectedAnswer = null;
let selectedTokens = [];
let hearts = 5;
let earnedThisLesson = 0;
let activeChatTopic = null;
let activeChatTurn = 0;
let chatHistory = [];
let chatRecognition = null;
let speechVoices = [];

const $ = (selector) => document.querySelector(selector);
function t(key) {
  const locale = INTERFACE_LOCALES[state.interfaceLanguage] || INTERFACE_LOCALES.ru;
  return locale[key] || INTERFACE_LOCALES.ru[key] || key;
}

function applyInterfaceLanguage() {
  const locale = state.interfaceLanguage;
  document.documentElement.lang = locale;
  $("#interface-language-select").value = locale;
  $("#interface-language-select").setAttribute("aria-label", t("interface_language"));

  const labels = {
    greeting: "greeting",
    "sidebar-language": null,
    "sidebar-level": null
  };
  document.querySelectorAll("[data-view='learn']").forEach((button) => {
    button.innerHTML = `<span aria-hidden="true">⌂</span> ${t("nav_learn")}`;
  });
  document.querySelectorAll("[data-view='chat']").forEach((button) => {
    if (button.classList.contains("nav-item")) button.innerHTML = `<span aria-hidden="true">◌</span> ${t("nav_chat")}`;
  });
  document.querySelectorAll("[data-view='words']").forEach((button) => {
    if (button.classList.contains("nav-item")) button.innerHTML = `<span aria-hidden="true">▤</span> ${t("nav_words")}`;
  });
  document.querySelectorAll("[data-view='profile']").forEach((button) => {
    if (button.classList.contains("nav-item")) button.innerHTML = `<span aria-hidden="true">◉</span> ${t("nav_profile")}`;
  });

  $("#greeting").textContent = t("greeting");
  $("#sidebar-language").closest(".sidebar-course").querySelector("strong");
  const sideBottom = document.querySelector(".sidebar-bottom");
  if (sideBottom) {
    sideBottom.querySelector("strong").textContent = t("my_path");
  }
  const chatLaunch = document.querySelector(".chat-launch-copy");
  if (chatLaunch) {
    chatLaunch.querySelector("strong").textContent = `${t("practice")} ${getLanguage().name}`;
    chatLaunch.querySelector("small").textContent = t("practice_hint");
  }
  const phraseEyebrow = document.querySelector(".daily-phrase-copy .eyebrow");
  if (phraseEyebrow) phraseEyebrow.textContent = t("phrase_day");
  $("#daily-phrase-speak").textContent = `▶ ${t("listen")}`;

  document.querySelectorAll("[data-lesson-focus]").forEach((button) => {
    const key = button.dataset.lessonFocus;
    button.textContent = t(key);
  });
  $("#unit-title").textContent = t("unit");
  $("#unit-description").textContent = t("choose");
  $("#words-description").textContent = t("words_hint");
  $("#check-answer").textContent = t("start_chat") === "Start" ? "Check" : t("start_chat") === "Boshlash" ? "Tekshirish" : "Проверить";
  $("#chat-send-button").textContent = t("submit");
  $("#start-chat-button").textContent = t("start_chat");
  $("#chat-input").setAttribute("placeholder", locale === "en" ? "Write a reply…" : locale === "uz" ? "Javob yozing…" : "Напиши ответ…");
  $("#weekly-goal-label").textContent = t("weekly_goal_label");
  $("#weekly-goal-title").textContent = t("weekly_goal_title");
  $("#study-time-label").textContent = t("study_time_label");
  $("#study-time-title").textContent = t("study_time_today");
  $("#next-achievement-label").textContent = t("next_goal_label");
  $("#next-achievement-title").textContent = t("next_goal_title");
  $("#sidebar-daily-label").textContent = t("today");
  $("#sidebar-streak-label").textContent = t("streak_short");
  $("#sidebar-xp-label").textContent = t("xp_total");
  $("#profile-today-label").textContent = t("today");
  $("#profile-streak-label").textContent = locale === "en" ? "DAYS IN A ROW" : locale === "uz" ? "KETMA-KET KUN" : "ДНЕЙ ПОДРЯД";
  $("#profile-words-label").textContent = locale === "en" ? "WORDS LEARNED" : locale === "uz" ? "O‘RGANILGAN SO‘ZLAR" : "ВЫУЧЕНО СЛОВ";
  $("#profile-week-label").textContent = locale === "en" ? "ACTIVITY" : locale === "uz" ? "FAOLLIK" : "АКТИВНОСТЬ";
  $("#profile-week-title").textContent = locale === "en" ? "Last 7 days" : locale === "uz" ? "So‘nggi 7 kun" : "За последние 7 дней";

  applyTheme(state.theme);
  renderCourseInfo();
  renderDailyChallenge();
  renderLessons();
  renderProfile();
}
const views = {
  learn: $("#learn-view"),
  chat: $("#chat-view"),
  words: $("#words-view"),
  profile: $("#profile-view"),
  lesson: $("#lesson-view")
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && typeof saved === "object") {
      const clean = {
        ...defaultState,
        ...saved,
        xp: Number.isFinite(saved.xp) ? Math.max(0, saved.xp) : 0,
        streak: Number.isFinite(saved.streak) ? Math.max(0, saved.streak) : 0,
        completedChallenges: Array.isArray(saved.completedChallenges)
          ? saved.completedChallenges.filter((id) => typeof id === "string").slice(-30)
          : [],
        speechRate: Number.isFinite(saved.speechRate) ? Math.min(1.15, Math.max(0.7, saved.speechRate)) : defaultState.speechRate,
        speechVoiceURI: typeof saved.speechVoiceURI === "string" ? saved.speechVoiceURI : "",
        autoSpeak: typeof saved.autoSpeak === "boolean" ? saved.autoSpeak : defaultState.autoSpeak,
        interfaceLanguage: ["ru", "en", "uz"].includes(saved.interfaceLanguage) ? saved.interfaceLanguage : "ru",
        theme: saved.theme === "dark" ? "dark" : "light",
        courses: saved.courses && typeof saved.courses === "object" ? saved.courses : {}
      };
      Object.entries(clean.courses).forEach(([key, course]) => {
        if (!course || typeof course !== "object") {
          delete clean.courses[key];
          return;
        }
        course.completed = Array.isArray(course.completed)
          ? course.completed.filter((id) => Number.isInteger(id) && id >= 0 && id < LESSONS.length)
          : [];
        course.learnedWords = Array.isArray(course.learnedWords)
          ? course.learnedWords.filter((item) => item && typeof item.word === "string" && typeof item.translation === "string")
          : [];
      });
      if (!getLanguage(clean.currentLanguage)) clean.currentLanguage = "en";
      if (clean.currentLanguage === "zh" && clean.currentLevel === "upper-intermediate") {
        clean.currentLevel = "hsk-6";
        if (!clean.courses["zh:hsk-6"] && clean.courses["zh:upper-intermediate"]) {
          clean.courses["zh:hsk-6"] = clean.courses["zh:upper-intermediate"];
        }
      }
      if (!getAvailableLevels(clean.currentLanguage).some((level) => level.id === clean.currentLevel)) {
        clean.currentLevel = clean.currentLanguage === "zh" ? "hsk-1" : "beginner";
      }
      return clean;
    }

    const legacy = JSON.parse(localStorage.getItem(LEGACY_KEY));
    if (legacy && typeof legacy === "object") {
      const legacyCourse = {
        completed: Array.isArray(legacy.completed) ? legacy.completed : [],
        learnedWords: Array.isArray(legacy.learnedWords)
          ? legacy.learnedWords.map((item) => ({ word: item.word, translation: item.answer }))
          : []
      };
      return {
        ...defaultState,
        xp: Number.isFinite(legacy.xp) ? legacy.xp : 0,
        streak: Number.isFinite(legacy.streak) ? legacy.streak : 0,
        lastStudyDate: legacy.lastStudyDate || null,
        courses: { "en:beginner": legacyCourse }
      };
    }
  } catch (error) {
    console.warn("Could not load saved learning progress:", error);
  }
  return { ...defaultState };
}

function getLanguage(id = state.currentLanguage) {
  return LANGUAGES.find((language) => language.id === id);
}

function getAvailableLevels(languageId = state.currentLanguage) {
  return languageId === "zh" ? HSK_LEVELS : STANDARD_LEVELS;
}

function getLevel(id = state.currentLevel) {
  return LEVELS.find((level) => level.id === id);
}

function getCourseKey() {
  return `${state.currentLanguage}:${state.currentLevel}`;
}

function getCourseProgress() {
  const key = getCourseKey();
  if (!state.courses[key]) state.courses[key] = { completed: [], learnedWords: [] };
  return state.courses[key];
}

function termsFromRows(rows) {
  return rows.map(([word, translation, sentence, sentenceRu, reading = ""]) => ({
    word,
    translation,
    sentence: sentence.split("|"),
    sentenceRu,
    reading
  }));
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("Could not save learning progress:", error);
    showNotice("Не удалось сохранить прогресс в этом браузере.");
  }
}

function showNotice(message) {
  const notice = $("#notice");
  notice.textContent = message;
  notice.hidden = false;
  window.setTimeout(() => { notice.hidden = true; }, 5000);
}

function showView(name) {
  Object.entries(views).forEach(([key, element]) => { element.hidden = key !== name; });
  document.querySelectorAll("[data-view]").forEach((item) => {
    const active = item.dataset.view === name;
    item.classList.toggle("active", active && item.classList.contains("nav-item"));
    if (active) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
  if (name === "learn") renderLessons();
  if (name === "chat") renderChatSelectors();
  if (name === "words") renderWords();
  if (name === "profile") renderProfile();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

function getTerms() {
  const language = getLanguage();
  if (language.id === "zh" && HSK_TERM_ROWS[state.currentLevel]) {
    return termsFromRows(HSK_TERM_ROWS[state.currentLevel]);
  }
  if (state.currentLevel === "upper-intermediate") {
    if (language.id === "en") return EN_UPPER_TERMS;
    return termsFromRows(UPPER_TERM_ROWS[language.id] || []);
  }
  if (state.currentLevel === "intermediate") {
    return termsFromRows((LEVEL_TERM_ROWS[language.id] || []).slice(5, 10));
  }
  if (state.currentLevel === "pre-intermediate") {
    return termsFromRows((LEVEL_TERM_ROWS[language.id] || []).slice(0, 5));
  }
  return language.terms;
}

function getLessonMode(level, lessonIndex, questionIndex) {
  const modeLevel = level.modeLevel || level.id;
  if (lessonIndex === 0) return level.modes[questionIndex];
  if (lessonIndex === 1) {
    if (modeLevel === "beginner") return ["choice", "choice", "listen", "choice", "choice"][questionIndex];
    return ["context", "choice", "context", "reorder", "context"][questionIndex];
  }
  if (lessonIndex === 2) {
    if (modeLevel === "beginner") return ["listen", "choice", "listen", "choice", "listen"][questionIndex];
    return ["listen", "context", "listen", "choice", "listen"][questionIndex];
  }
  if (lessonIndex === 3) {
    if (modeLevel === "beginner") return ["choice", "choice", "choice", "choice", "choice"][questionIndex];
    if (modeLevel === "elementary") return ["choice", "context", "choice", "context", "choice"][questionIndex];
    return ["reorder", "reorder", "context", "reorder", "choice"][questionIndex];
  }
  if (lessonIndex === 4) {
    if (modeLevel === "beginner") return ["choice", "choice", "context", "choice", "choice"][questionIndex];
    if (modeLevel === "elementary" || modeLevel === "pre-intermediate") return ["context", "choice", "context", "choice", "context"][questionIndex];
    return ["reading", "context", "reading", "choice", "reading"][questionIndex];
  }
  if (lessonIndex === 6) {
    if (modeLevel === "beginner") return ["choice", "choice", "listen", "choice", "choice"][questionIndex];
    return ["choice", "context", "type", "choice", "type"][questionIndex];
  }
  if (lessonIndex === 7) {
    if (modeLevel === "beginner") return ["choice", "context", "choice", "choice", "context"][questionIndex];
    return ["context", "reorder", "context", "choice", "reorder"][questionIndex];
  }
  if (lessonIndex === 8) return ["listen", "listen", "choice", "listen", "listen"][questionIndex];
  if (lessonIndex === 9) {
    if (modeLevel === "beginner") return ["choice", "type", "choice", "type", "choice"][questionIndex];
    return ["type", "context", "type", "reading", "type"][questionIndex];
  }
  if (lessonIndex === 10) {
    if (modeLevel === "beginner") return ["choice", "context", "choice", "context", "choice"][questionIndex];
    return ["reading", "context", "reading", "choice", "reading"][questionIndex];
  }
  return level.modes[(questionIndex + lessonIndex) % level.modes.length];
}

function getLessonQuestions(lessonIndex) {
  const level = getLevel();
  const language = getLanguage();
  const bank = getTerms();
  const questions = [];
  for (let index = 0; index < 5; index += 1) {
    const levelOffset = level.id === "elementary" ? 1 : 0;
    const entry = bank[(levelOffset + lessonIndex * 2 + index) % bank.length];
    const requestedMode = getLessonMode(level, lessonIndex, index);
    const mode = language.id === "zh" && requestedMode === "type" ? "characters" : requestedMode;
    questions.push({ entry, mode, bank, levelId: level.id });
  }
  return questions;
}

function renderLanguagePicker() {
  const menu = $("#language-picker-menu");
  const button = $("#language-picker-button");
  const picker = $("#language-picker");
  const current = getLanguage();
  $("#language-picker-image").src = `flags/${current.id}.png`;
  $("#language-picker-image").alt = current.name;
  $("#language-picker-name").textContent = current.name;
  menu.replaceChildren();

  LANGUAGES.forEach((language) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "language-option";
    option.classList.toggle("active", language.id === state.currentLanguage);
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", String(language.id === state.currentLanguage));
    const flag = document.createElement("img");
    flag.src = `flags/${language.id}.png`;
    flag.alt = "";
    flag.loading = "lazy";
    const name = document.createElement("span");
    name.textContent = language.name;
    option.append(flag, name);
    option.addEventListener("click", () => {
      $("#language-select").value = language.id;
      $("#language-select").dispatchEvent(new Event("change", { bubbles: true }));
      menu.hidden = true;
      picker.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
    });
    menu.append(option);
  });
}

function renderSelectors() {
  const languageSelect = $("#language-select");
  const levelSelect = $("#level-select");
  languageSelect.replaceChildren();
  levelSelect.replaceChildren();

  LANGUAGES.forEach((language) => {
    const option = document.createElement("option");
    option.value = language.id;
    option.textContent = `${language.flag}  ${language.name}`;
    languageSelect.append(option);
  });
  renderLanguagePicker();
  getAvailableLevels().forEach((level) => {
    const option = document.createElement("option");
    option.value = level.id;
    option.textContent = `${level.name} · ${level.ru}`;
    levelSelect.append(option);
  });
  languageSelect.value = state.currentLanguage;
  levelSelect.value = state.currentLevel;
}

function renderCourseInfo() {
  const language = getLanguage();
  const level = getLevel();
  $("#sidebar-flag").textContent = language.flag;
  $("#sidebar-language").textContent = language.name;
  $("#sidebar-level").textContent = level.name;
  $("#course-title").textContent = language.name;
  $("#course-description").textContent = `${level.name} · короткие уроки по уровню.`;
  $("#course-pill").textContent = level.tag;
  $("#path-title").textContent = `${language.name} · ${level.name}`;
  $("#unit-title").textContent = "Уроки курса";
  $("#unit-description").textContent = "Выбери урок";
  $("#unit-tag").textContent = level.tag;
  $("#level-description").textContent = level.detail;
  $("#profile-course").textContent = `${level.name} · ${language.name}`;
  $("#words-description").textContent = `${language.name} · ${level.name}`;
  renderStats();
  renderDailyChallenge();
}

function renderDailyPhrase() {
  const today = new Date();
  const yearStart = Date.UTC(today.getFullYear(), 0, 1);
  const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const dayIndex = Math.floor((todayUtc - yearStart) / 86400000) % DAILY_PHRASES.length;
  const phrase = DAILY_PHRASES[dayIndex];
  $("#daily-phrase-text").textContent = phrase.phrase;
  $("#daily-phrase-translation").textContent = phrase.translation;
  $("#daily-phrase-example").textContent = phrase.example;
  $("#daily-phrase-speak").onclick = () => speak(phrase.phrase, "en-US");
}

function getDailyChallengeId() {
  return `${getLocalDateKey(new Date())}:${getCourseKey()}`;
}

function renderDailyChallenge() {
  const bank = getTerms();
  if (!bank.length) return;

  const today = getLocalDateKey(new Date());
  const dayNumber = Math.floor(Date.UTC(
    Number(today.slice(0, 4)),
    Number(today.slice(5, 7)) - 1,
    Number(today.slice(8, 10))
  ) / 86400000);
  const answer = bank[dayNumber % bank.length];
  const choices = shuffle([
    answer,
    ...shuffle(bank.filter((entry) => entry.word !== answer.word)).slice(0, 3)
  ]);
  const options = $("#daily-challenge-options");
  const feedback = $("#daily-challenge-feedback");
  const alreadyComplete = state.completedChallenges.includes(getDailyChallengeId());

  $("#daily-challenge-question").textContent = `Что означает «${answer.word}»?`;
  options.replaceChildren();
  feedback.textContent = alreadyComplete ? "Готово на сегодня · +5 XP уже получены." : "";
  feedback.classList.toggle("success", alreadyComplete);

  choices.forEach((entry) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "daily-challenge-option";
    option.textContent = entry.translation;
    option.disabled = alreadyComplete;
    option.addEventListener("click", () => {
      if (state.completedChallenges.includes(getDailyChallengeId())) return;
      if (entry.word !== answer.word) {
        feedback.textContent = "Не совсем. Попробуй ещё раз.";
        feedback.classList.remove("success");
        option.classList.add("incorrect");
        option.disabled = true;
        return;
      }

      state.completedChallenges.push(getDailyChallengeId());
      state.completedChallenges = state.completedChallenges.slice(-30);
      state.xp += 5;
      saveState();
      options.querySelectorAll("button").forEach((button) => {
        button.disabled = true;
        if (button === option) button.classList.add("correct");
      });
      feedback.textContent = "Верно! +5 XP";
      feedback.classList.add("success");
      renderStats();
    });
    options.append(option);
  });
}

function renderSidebarDaily() {
  const todayIdPrefix = `${getLocalDateKey(new Date())}:`;
  const challengeDoneToday = state.completedChallenges.some((id) => id.startsWith(todayIdPrefix));
  const todayXp = challengeDoneToday ? 5 : 0;
  $("#sidebar-daily-xp").textContent = `+${todayXp} XP`;
  $("#sidebar-daily-fill").style.width = `${challengeDoneToday ? 100 : 0}%`;
  $("#sidebar-daily-streak").textContent = String(state.streak);
  $("#sidebar-daily-total-xp").textContent = String(state.xp);
}

function renderStats() {
  const progress = getCourseProgress();
  const completedCount = progress.completed.length;
  const nextLessonIndex = getNextLessonIndex(progress);
  const progressText = `${completedCount} из ${LESSONS.length} уроков`;
  $("#xp-count").textContent = state.xp;
  $("#streak-count").textContent = state.streak;
  $("#progress-label").textContent = progressText;
  $("#course-progress-track").setAttribute("aria-valuenow", String(completedCount));
  $("#course-progress-track").setAttribute("aria-valuetext", progressText);
  $("#course-progress-fill").style.width = `${(completedCount / LESSONS.length) * 100}%`;
  let continueLabel = "Повторить курс";
  if (nextLessonIndex !== -1) {
    continueLabel = completedCount === 0 ? "Начать урок" : `Продолжить · урок ${nextLessonIndex + 1}`;
  } else if (activeLessonFocus !== "all") {
    continueLabel = "Сначала пройди предыдущие уроки";
  }
  $("#continue-button-label").textContent = continueLabel;
  $("#continue-button").disabled = nextLessonIndex === -1 && activeLessonFocus !== "all";
  renderDashboardWidgets();
  renderSidebarDaily();
}

function renderDashboardWidgets() {
  const progress = getCourseProgress();
  const completedCount = progress.completed.length;
  const weeklyCount = Math.min(5, Math.max(0, state.streak));
  const weeklyPercent = weeklyCount * 20;
  $("#weekly-goal-count").textContent = `${weeklyCount} / 5`;
  $("#goal-ring-value").textContent = `${weeklyPercent}%`;
  $(".goal-ring").style.background = `conic-gradient(var(--purple) ${weeklyPercent}%, #eee9e3 ${weeklyPercent}% 100%)`;
  $("#weekly-goal-fill").style.width = `${weeklyPercent}%`;
  $("#weekly-goal-description").textContent = weeklyCount >= 5 ? t("weekly_goal_done") : t("weekly_goal_more");

  const studiedToday = state.lastStudyDate === getLocalDateKey(new Date());
  const studyMinutes = studiedToday ? Math.min(45, 10 + completedCount * 3) : 0;
  $("#study-time-value").textContent = state.interfaceLanguage === "en"
    ? `${studyMinutes} min`
    : state.interfaceLanguage === "uz"
      ? `${studyMinutes} daq`
      : `${studyMinutes} мин`;
  $("#study-time-description").textContent = studiedToday ? t("study_time_practice") : t("study_time_start");

  const nextLessonIndex = getNextLessonIndex(progress);
  const remaining = nextLessonIndex === -1 ? 0 : 1;
  $("#next-achievement-value").textContent = state.interfaceLanguage === "en"
    ? `${remaining} ${t("next_goal_lesson")}`
    : state.interfaceLanguage === "uz"
      ? `${remaining} ${t("next_goal_lesson")}`
      : `${remaining} ${t("next_goal_lesson")}`;
  $("#next-achievement-description").textContent = nextLessonIndex === -1 ? t("weekly_goal_done") : t("next_goal_desc");
}

function getNextLessonIndex(progress = getCourseProgress()) {
  const matchesFocus = (lesson) => activeLessonFocus === "all" || lesson.focus === activeLessonFocus;
  const nextLesson = LESSONS.findIndex((lesson, index) => {
    const unlocked = index === 0 || progress.completed.includes(index - 1);
    return matchesFocus(lesson) && unlocked && !progress.completed.includes(index);
  });
  if (nextLesson !== -1) return nextLesson;
  return LESSONS.findIndex((lesson, index) =>
    matchesFocus(lesson) && (index === 0 || progress.completed.includes(index - 1))
  );
}

function applyTheme(theme) {
  state.theme = theme === "dark" ? "dark" : "light";
  document.body.dataset.theme = state.theme;
  const isDark = state.theme === "dark";
  const button = $("#theme-toggle");
  button.setAttribute("aria-pressed", String(isDark));
  button.setAttribute("aria-label", isDark ? "Включить светлую тему" : "Включить тёмную тему");
  $("#theme-toggle-label").textContent = isDark ? "Светлая" : "Тёмная";
  button.querySelector("[aria-hidden='true']").textContent = isDark ? "☀" : "☾";
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#111111" : "#faf8f5";
}

function isWinterSeason(date = new Date()) {
  const month = date.getMonth();
  return month === 11 || month === 0 || month === 1;
}

function drawSnowflake(context, flake) {
  const { size, type, opacity } = flake;
  context.save();
  context.translate(flake.x, flake.y);
  context.rotate(flake.rotation);
  context.globalAlpha = opacity;

  if (type === 0) {
    context.beginPath();
    context.arc(0, 0, size * 0.34, 0, Math.PI * 2);
    context.fill();
    context.restore();
    return;
  }

  context.lineWidth = Math.max(0.7, size * 0.17);
  context.lineCap = "round";
  for (let arm = 0; arm < 6; arm += 1) {
    context.save();
    context.rotate((Math.PI / 3) * arm);
    context.beginPath();
    context.moveTo(0, 0);
    context.lineTo(0, -size);
    context.moveTo(0, -size * 0.55);
    context.lineTo(-size * 0.25, -size * 0.76);
    context.moveTo(0, -size * 0.55);
    context.lineTo(size * 0.25, -size * 0.76);
    if (type === 2) {
      context.moveTo(0, -size * 0.78);
      context.lineTo(-size * 0.16, -size * 0.94);
      context.moveTo(0, -size * 0.78);
      context.lineTo(size * 0.16, -size * 0.94);
    }
    context.stroke();
    context.restore();
  }
  context.restore();
}

function initializeSeasonalSnow() {
  const canvas = $("#seasonal-snow");
  if (!isWinterSeason() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const context = canvas.getContext("2d");
  if (!context) return;
  canvas.hidden = false;
  let width = 0;
  let height = 0;
  const flakes = [];
  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const targetCount = Math.min(42, Math.max(16, Math.round(width / 26)));
    while (flakes.length < targetCount) {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 2 + Math.random() * 2.6,
        type: Math.floor(Math.random() * 3),
        opacity: 0.4 + Math.random() * 0.4,
        speed: 0.3 + Math.random() * 0.85,
        drift: (Math.random() - 0.5) * 0.55,
        phase: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.012
      });
    }
    flakes.length = Math.min(flakes.length, targetCount);
  };
  let previousFrame = 0;
  const draw = (timestamp) => {
    if (timestamp - previousFrame >= 32) {
      previousFrame = timestamp;
      context.clearRect(0, 0, width, height);
      context.fillStyle = document.body.dataset.theme === "dark" ? "#fff" : "#6e91b4";
      context.strokeStyle = context.fillStyle;
      flakes.forEach((flake) => {
        flake.phase += 0.012;
        flake.x += flake.drift + Math.sin(flake.phase) * 0.25;
        flake.y += flake.speed;
        flake.rotation += flake.spin;
        if (flake.y > height + flake.size) {
          flake.y = -flake.size;
          flake.x = Math.random() * width;
        }
        if (flake.x < -flake.size) flake.x = width + flake.size;
        if (flake.x > width + flake.size) flake.x = -flake.size;
        drawSnowflake(context, flake);
      });
    }
    window.requestAnimationFrame(draw);
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });
  window.requestAnimationFrame(draw);
}

function renderLessons() {
  const list = $("#lesson-list");
  const progress = getCourseProgress();
  list.replaceChildren();
  LESSONS.forEach((lesson, index) => {
    if (activeLessonFocus !== "all" && lesson.focus !== activeLessonFocus) return;
    const complete = progress.completed.includes(index);
    const unlocked = index === 0 || progress.completed.includes(index - 1);
    const card = document.createElement("button");
    card.type = "button";
    card.className = `lesson-card${complete ? " done" : ""}`;
    card.disabled = !unlocked;
    card.innerHTML = `<span class="lesson-card-top"><span>УРОК ${String(index + 1).padStart(2, "0")}</span><span class="lesson-icon">${complete ? "✓" : unlocked ? lesson.icon : "🔒"}</span></span><strong></strong><small></small>`;
    card.querySelector("strong").textContent = lesson.title;
    card.querySelector("small").textContent = complete ? "Пройдено · повторить" : lesson.description;
    card.addEventListener("click", () => startLesson(index));
    list.append(card);
  });
  renderStats();
}

function renderWords() {
  const list = $("#word-list");
  const words = getCourseProgress().learnedWords;
  list.replaceChildren();
  if (!words.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Здесь появятся слова из уроков.";
    list.append(empty);
    return;
  }
  words.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "word-card";
    const label = document.createElement("small");
    label.textContent = `${getLanguage().flag} ${getLanguage().name}`;
    const word = document.createElement("strong");
    word.textContent = entry.word;
    word.dir = "auto";
    const translation = document.createElement("span");
    translation.textContent = entry.translation;
    const reading = document.createElement("small");
    reading.className = "word-reading";
    reading.textContent = entry.reading || "";
    card.append(label, word, reading, translation);
    list.append(card);
  });
}

function renderProfile() {
  const progress = getCourseProgress();
  const today = getLocalDateKey(new Date());
  const studiedToday = state.lastStudyDate === today;
  const todayMinutes = studiedToday
    ? Math.min(45, 10 + progress.completed.length * 3)
    : 0;
  const wordsCount = progress.learnedWords.length;

  $("#profile-xp").textContent = state.xp;
  $("#profile-lessons").textContent = `${progress.completed.length} / ${LESSONS.length}`;
  $("#profile-streak").textContent = state.streak;
  $("#profile-today-time").textContent = state.interfaceLanguage === "en"
    ? `${todayMinutes} min`
    : state.interfaceLanguage === "uz"
      ? `${todayMinutes} daq`
      : `${todayMinutes} мин`;
  $("#profile-today-status").textContent = studiedToday
    ? (state.interfaceLanguage === "en" ? "Study session complete" : state.interfaceLanguage === "uz" ? "Mashg‘ulot tugadi" : "Занятие завершено")
    : (state.interfaceLanguage === "en" ? "Not studied yet" : state.interfaceLanguage === "uz" ? "Hali mashq qilinmagan" : "Ещё не занимался");
  $("#profile-streak-big").textContent = String(state.streak);
  $("#profile-streak-status").textContent = state.streak > 0
    ? (state.interfaceLanguage === "en" ? "Keep it going" : state.interfaceLanguage === "uz" ? "Davom eting" : "Продолжай серию")
    : (state.interfaceLanguage === "en" ? "Start a streak" : state.interfaceLanguage === "uz" ? "Seriyani boshlang" : "Начни серию занятий");
  $("#profile-words-count").textContent = String(wordsCount);
  $("#profile-words-status").textContent = wordsCount > 0
    ? (state.interfaceLanguage === "en" ? "Words saved in your course" : state.interfaceLanguage === "uz" ? "Kursdagi saqlangan so‘zlar" : "Слова сохранены в курсе")
    : (state.interfaceLanguage === "en" ? "Complete a lesson" : state.interfaceLanguage === "uz" ? "Darsni tugating" : "Пройди урок");

  const chart = $("#profile-week-chart");
  chart.replaceChildren();
  const dayNames = state.interfaceLanguage === "en"
    ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    : state.interfaceLanguage === "uz"
      ? ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"]
      : ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
  const weekday = (new Date().getDay() + 6) % 7;
  let weekTotal = 0;
  dayNames.forEach((name, index) => {
    const minutes = index === weekday ? todayMinutes : 0;
    weekTotal += minutes;
    const day = document.createElement("div");
    day.className = `profile-week-day${index === weekday ? " today" : ""}`;
    const bar = document.createElement("div");
    bar.className = "profile-week-bar";
    bar.style.height = `${minutes ? Math.max(18, Math.min(100, minutes * 2)) : 5}%`;
    const label = document.createElement("span");
    label.textContent = name;
    day.append(bar, label);
    chart.append(day);
  });
  $("#profile-week-total").textContent = state.interfaceLanguage === "en"
    ? `${weekTotal} min`
    : state.interfaceLanguage === "uz"
      ? `${weekTotal} daq`
      : `${weekTotal} мин`;
}

function getLocalDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function startLesson(index) {
  const progress = getCourseProgress();
  const isUnlocked = index === 0 || progress.completed.includes(index - 1);
  if (!isUnlocked) return;
  activeLesson = index;
  activeQuestions = getLessonQuestions(index);
  questionIndex = 0;
  selectedAnswer = null;
  selectedTokens = [];
  hearts = 5;
  earnedThisLesson = 0;
  $("#heart-count").textContent = hearts;
  showView("lesson");
  renderQuestion();
}

function createOptionButton(label, value, correctValue) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "answer-option";
  button.textContent = label;
  button.addEventListener("click", () => {
    selectedAnswer = value;
    document.querySelectorAll(".answer-option").forEach((option) => option.classList.remove("selected"));
    button.classList.add("selected");
    $("#check-answer").disabled = false;
  });
  button.dataset.correct = String(value === correctValue);
  return button;
}

function renderQuestion() {
  const question = activeQuestions[questionIndex];
  const language = getLanguage();
  const { entry, mode, bank } = question;
  const prompt = $("#prompt-word");
  const reading = $("#word-reading");
  const label = $("#prompt-label");
  const options = $("#answer-options");
  const speakButton = $("#speak-word");
  $("#question-count").textContent = `ВОПРОС ${questionIndex + 1} ИЗ ${activeQuestions.length} · ${getLevel().name.toUpperCase()}`;
  $("#lesson-progress-fill").style.width = `${(questionIndex / activeQuestions.length) * 100}%`;
  $("#answer-feedback").hidden = true;
  $("#answer-feedback").className = "answer-feedback";
  $("#check-answer").hidden = false;
  $("#check-answer").disabled = true;
  $("#next-question").hidden = true;
  $("#check-answer").textContent = "Проверить";
  $("#next-question").textContent = "Дальше";
  $("#heart-count").textContent = hearts;
  options.replaceChildren();
  selectedAnswer = null;
  selectedTokens = [];
  prompt.dir = language.joiner === "" || language.id === "ar" ? "auto" : "ltr";
  reading.textContent = entry.reading || "";
  reading.hidden = !entry.reading;
  speakButton.hidden = true;

  if (mode === "characters") {
    $("#question-title").textContent = "Выбери правильные иероглифы";
    label.textContent = "КАК ПИШЕТСЯ ЭТО СЛОВО?";
    prompt.textContent = entry.translation;
    const choices = shuffle([entry, ...shuffle(bank.filter((item) => item.word !== entry.word)).slice(0, 3)]);
    choices.forEach((item) => {
      const option = createOptionButton(
        item.reading ? `${item.word} · ${item.reading}` : item.word,
        item.word,
        entry.word
      );
      option.classList.add("character-option");
      option.dir = "auto";
      options.append(option);
    });
    return;
  }

  if (mode === "type") {
    $("#question-title").textContent = "Напиши слово на изучаемом языке";
    label.textContent = "ПЕРЕВЕДИ НА ИЗУЧАЕМЫЙ ЯЗЫК";
    prompt.textContent = entry.translation;
    const input = document.createElement("input");
    input.className = "answer-input";
    input.type = "text";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.dir = "auto";
    input.placeholder = "Напиши ответ…";
    input.setAttribute("aria-label", "Твой перевод");
    input.addEventListener("input", () => { $("#check-answer").disabled = !input.value.trim(); });
    options.append(input);
    input.focus({ preventScroll: true });
    return;
  }

  if (mode === "context") {
    $("#question-title").textContent = "Выбери перевод слова в контексте";
    label.textContent = "ПЕРЕВЕДИ ПРЕДЛОЖЕНИЕ";
    prompt.textContent = entry.sentenceRu;
    const wordIndex = entry.sentence.findIndex((token) => token.includes(entry.word));
    const context = document.createElement("p");
    context.className = "context-sentence";
    context.dir = "auto";
    context.textContent = formatTokens(entry.sentence.map((token, index) => index === wordIndex ? "____" : token), language);
    options.append(context);
    const choices = shuffle([entry, ...shuffle(bank.filter((item) => item.word !== entry.word)).slice(0, 3)]);
    choices.forEach((item) => options.append(createOptionButton(item.word, item.word, entry.word)));
    return;
  }

  if (mode === "reading") {
    $("#question-title").textContent = "Прочитай предложение и найди перевод";
    label.textContent = "ТЕКСТ НА ИЗУЧАЕМОМ ЯЗЫКЕ";
    prompt.textContent = formatTokens(entry.sentence, language);
    const choices = shuffle([entry, ...shuffle(bank.filter((item) => item.word !== entry.word)).slice(0, 3)]);
    choices.forEach((item) => options.append(createOptionButton(item.translation, item.translation, entry.translation)));
    return;
  }

  if (mode === "reorder") {
    $("#question-title").textContent = "Собери предложение из слов";
    label.textContent = "ПРЕДЛОЖЕНИЕ НА РУССКОМ";
    prompt.textContent = entry.sentenceRu;
    const assembled = document.createElement("div");
    assembled.className = "order-answer";
    assembled.id = "order-answer";
    assembled.textContent = "Нажимай на слова в правильном порядке";
    assembled.dir = language.id === "ar" ? "rtl" : "auto";
    options.append(assembled);
    const tiles = document.createElement("div");
    tiles.className = "word-tiles";
    shuffle(entry.sentence.map((token, index) => ({ token, index }))).forEach(({ token, index }) => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "word-tile";
      tile.textContent = token;
      tile.dir = "auto";
      tile.dataset.tokenIndex = String(index);
      tile.addEventListener("click", () => toggleWordTile(index, tile, entry.sentence));
      tiles.append(tile);
    });
    options.append(tiles);
    return;
  }

  const isListening = mode === "listen";
  $("#question-title").textContent = isListening ? "Прослушай и выбери перевод" : "Что означает это слово?";
  label.textContent = isListening ? "НАЖМИ, ЧТОБЫ ПРОСЛУШАТЬ" : "ПЕРЕВЕДИ НА РУССКИЙ";
  prompt.textContent = isListening ? "Слово на слух" : entry.word;
  prompt.dir = "auto";
  if (isListening) {
    speakButton.hidden = false;
    speakButton.onclick = () => speak(entry.word, language.speech);
  }
  const choices = shuffle([entry, ...shuffle(bank.filter((item) => item.word !== entry.word)).slice(0, 3)]);
  choices.forEach((item) => options.append(createOptionButton(item.translation, item.translation, entry.translation)));
}

function toggleWordTile(index, tile, sentence) {
  if (selectedTokens.includes(index)) {
    selectedTokens = selectedTokens.filter((tokenIndex) => tokenIndex !== index);
    tile.classList.remove("used");
  } else {
    selectedTokens.push(index);
    tile.classList.add("used");
  }
  const assembled = $("#order-answer");
  assembled.textContent = selectedTokens.length
    ? formatTokens(selectedTokens.map((tokenIndex) => sentence[tokenIndex]))
    : "Нажимай на слова в правильном порядке";
  assembled.classList.toggle("has-answer", selectedTokens.length > 0);
  $("#check-answer").disabled = selectedTokens.length !== sentence.length;
}

function formatTokens(tokens, language = getLanguage()) {
  const joiner = language.joiner ?? " ";
  if (!tokens.length) return joiner;
  return tokens.join(joiner).replace(/\s+([,!.?;:])/g, "$1").replace(/([¿¡])\s+/g, "$1");
}

function normalizeAnswer(value) {
  return value.trim().normalize("NFC").toLocaleLowerCase();
}

function speak(text, locale) {
  if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
    showNotice("В этом браузере нет озвучивания текста. Продолжай с другими заданиями.");
    return;
  }
  const synthesis = window.speechSynthesis;
  const voices = speechVoices.length ? speechVoices : synthesis.getVoices();
  const languagePrefix = locale.toLowerCase().split("-")[0];
  const requestedLocale = locale.toLowerCase();
  const selectedVoice = voices.find((voice) => voice.voiceURI === state.speechVoiceURI);
  const matchingSelectedVoice = selectedVoice?.lang.toLowerCase().startsWith(languagePrefix) ? selectedVoice : null;
  const voice = matchingSelectedVoice
    || voices.find((item) => item.lang.toLowerCase() === requestedLocale)
    || voices.find((item) => item.lang.toLowerCase().startsWith(languagePrefix));
  synthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = locale;
  utterance.rate = state.speechRate;
  if (voice) utterance.voice = voice;
  const stopButton = $("#stop-chat-speech");
  if (stopButton) {
    stopButton.hidden = false;
    utterance.onend = () => { stopButton.hidden = true; };
    utterance.onerror = () => { stopButton.hidden = true; };
  }
  synthesis.speak(utterance);
}

function stopChatSpeech() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  const stopButton = $("#stop-chat-speech");
  if (stopButton) stopButton.hidden = true;
}

function refreshSpeechVoices() {
  if (!("speechSynthesis" in window)) return;
  speechVoices = window.speechSynthesis.getVoices();
  const englishVoices = speechVoices
    .filter((voice) => voice.lang.toLowerCase().startsWith("en"))
    .sort((left, right) => speechVoiceScore(right) - speechVoiceScore(left));
  const select = $("#speech-voice-select");
  const selectedUri = state.speechVoiceURI;
  select.replaceChildren();
  if (!englishVoices.length) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = speechVoices.length ? "Английский голос не найден" : "Голос браузера по умолчанию";
    select.append(option);
    state.speechVoiceURI = "";
    $("#speech-voice-hint").textContent = speechVoices.length
      ? "Английский голос не найден. В Windows добавь его в Параметры → Время и язык → Речь → Голоса, затем обнови страницу."
      : "Браузер использует системную речь. Для английского произношения добавь English voice в настройках речи устройства.";
    return;
  }
  englishVoices.forEach((voice) => {
    const option = document.createElement("option");
    option.value = voice.voiceURI;
    option.textContent = `${voice.name} · ${voice.lang}${voice.localService ? "" : " · онлайн"}`;
    select.append(option);
  });
  const savedVoiceAvailable = englishVoices.some((voice) => voice.voiceURI === selectedUri);
  if (!savedVoiceAvailable) {
    const preferredVoice = englishVoices[0];
    state.speechVoiceURI = preferredVoice.voiceURI;
  }
  select.value = state.speechVoiceURI;
  $("#speech-voice-hint").textContent = `${englishVoices.length} английских голосов доступно. Голос и скорость применяются к озвучке диалога.`;
}

function speechVoiceScore(voice) {
  let score = voice.lang.toLowerCase() === "en-us" ? 4 : 0;
  if (!voice.localService) score += 1;
  if (/natural|neural|premium|google us english|aria|jenny|samantha/i.test(voice.name)) score += 3;
  return score;
}

function initializeSpeechControls() {
  const voiceSelect = $("#speech-voice-select");
  const rateInput = $("#speech-rate");
  const autoSpeak = $("#auto-speech");
  rateInput.value = String(state.speechRate);
  $("#speech-rate-value").value = `${state.speechRate.toFixed(2)}×`;
  $("#speech-rate-value").textContent = `${state.speechRate.toFixed(2)}×`;
  autoSpeak.checked = state.autoSpeak;
  refreshSpeechVoices();
  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = refreshSpeechVoices;
  } else {
    voiceSelect.disabled = true;
    $("#speech-test-button").disabled = true;
    $("#speech-voice-hint").textContent = "Озвучивание не поддерживается этим браузером.";
  }
  voiceSelect.addEventListener("change", () => {
    state.speechVoiceURI = voiceSelect.value;
    saveState();
  });
  rateInput.addEventListener("input", () => {
    state.speechRate = Number(Number(rateInput.value).toFixed(2));
    const rateLabel = `${state.speechRate.toFixed(2)}×`;
    $("#speech-rate-value").value = rateLabel;
    $("#speech-rate-value").textContent = rateLabel;
  });
  rateInput.addEventListener("change", saveState);
  autoSpeak.addEventListener("change", () => {
    state.autoSpeak = autoSpeak.checked;
    saveState();
  });
  $("#speech-test-button").addEventListener("click", () => speak("Hello! It's nice to practice English with you.", "en-US"));
}

function checkAnswer() {
  const question = activeQuestions[questionIndex];
  const input = $(".answer-input");
  let correct = false;
  if (question.mode === "type") {
    correct = normalizeAnswer(input?.value || "") === normalizeAnswer(question.entry.word);
  } else if (question.mode === "reorder") {
    correct = selectedTokens.every((tokenIndex, index) => question.entry.sentence[tokenIndex] === question.entry.sentence[index]);
  } else {
    correct = document.querySelector(".answer-option.selected")?.dataset.correct === "true";
  }
  const feedback = $("#answer-feedback");
  feedback.hidden = false;
  feedback.classList.add(correct ? "good" : "bad");
  const expected = question.mode === "choice" || question.mode === "listen" || question.mode === "reading"
    ? question.entry.translation
    : question.mode === "reorder"
      ? formatTokens(question.entry.sentence)
      : question.entry.word;
  feedback.textContent = correct ? "Верно! Отлично идёшь ✨" : `Правильный ответ: ${expected}`;
  document.querySelectorAll(".answer-option").forEach((option) => {
    option.disabled = true;
    if (option.dataset.correct === "true") option.classList.add("correct");
    else if (option.classList.contains("selected") && !correct) option.classList.add("incorrect");
  });
  document.querySelectorAll(".word-tile").forEach((tile) => { tile.disabled = true; });
  if (input) input.disabled = true;
  if (correct) earnedThisLesson += 10;
  else {
    hearts = Math.max(0, hearts - 1);
    $("#heart-count").textContent = hearts;
  }
  $("#check-answer").hidden = true;
  $("#next-question").hidden = false;
  $("#next-question").textContent = questionIndex === activeQuestions.length - 1 ? "Завершить урок" : "Дальше";
}

function updateStudyStreak() {
  const today = getLocalDateKey(new Date());
  if (state.lastStudyDate === today) return;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = getLocalDateKey(yesterday);
  state.streak = state.lastStudyDate === yesterdayKey ? state.streak + 1 : 1;
  state.lastStudyDate = today;
}

function finishLesson() {
  const progress = getCourseProgress();
  const alreadyComplete = progress.completed.includes(activeLesson);
  if (!alreadyComplete) {
    progress.completed.push(activeLesson);
    state.xp += earnedThisLesson;
    updateStudyStreak();
    activeQuestions.forEach(({ entry }) => {
      if (!progress.learnedWords.some((item) => item.word === entry.word)) {
        progress.learnedWords.push({ word: entry.word, reading: entry.reading || "", translation: entry.translation });
      }
    });
    saveState();
  }
  renderStats();
  showView("learn");
  const message = alreadyComplete
    ? "Урок повторён! Повторение помогает запоминать."
    : `Урок пройден! +${earnedThisLesson} XP — отличный шаг вперёд.`;
  showNotice(message);
}

function renderChatSelectors() {
  const topicSelect = $("#chat-topic-select");
  const levelSelect = $("#chat-level-select");
  if (!topicSelect.options.length) {
    CHAT_TOPICS.forEach((topic) => {
      const option = document.createElement("option");
      option.value = topic.id;
      option.textContent = topic.title;
      topicSelect.append(option);
    });
  }
  if (!levelSelect.options.length) {
    CHAT_LEVELS.forEach((level) => {
      const option = document.createElement("option");
      option.value = level.id;
      option.textContent = level.name;
      levelSelect.append(option);
    });
    const englishLevel = state.currentLanguage === "en" ? state.currentLevel : "beginner";
    if (CHAT_LEVELS.some((level) => level.id === englishLevel)) levelSelect.value = englishLevel;
  }
}

function appendChatMessage(role, text) {
  const messages = $("#chat-messages");
  const message = document.createElement("article");
  message.className = `chat-message ${role}`;
  const avatar = document.createElement("span");
  avatar.className = "chat-avatar";
  avatar.textContent = role === "assistant" ? "T" : "Я";
  const bubble = document.createElement("div");
  bubble.className = "chat-bubble";
  const content = document.createElement("p");
  content.textContent = text;
  bubble.append(content);
  if (role === "assistant") {
    const audioButton = document.createElement("button");
    audioButton.type = "button";
    audioButton.className = "chat-speak";
    audioButton.textContent = "▶ Прослушать ответ";
    audioButton.setAttribute("aria-label", "Прослушать ответ ИИ на английском");
    audioButton.addEventListener("click", () => speak(text, "en-US"));
    bubble.append(audioButton);
    if (state.autoSpeak) speak(text, "en-US");
  }
  message.append(avatar, bubble);
  messages.append(message);
  messages.scrollTop = messages.scrollHeight;
}

function renderChatSuggestions(topic) {
  const suggestions = $("#chat-suggestions");
  suggestions.replaceChildren();
  topic.examples.forEach((example) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chat-suggestion";
    button.textContent = example;
    button.addEventListener("click", () => {
      const input = $("#chat-input");
      input.value = example;
      input.focus();
      $("#chat-send-button").disabled = false;
    });
    suggestions.append(button);
  });
}

function getAIChatEndpoint() {
  const endpoint = window.THOMPSON_AI_API_URL;
  return typeof endpoint === "string" && /^https:\/\/\S+$/i.test(endpoint) ? endpoint : "";
}

function setChatBusy(busy) {
  $("#chat-input").disabled = busy || !activeChatTopic;
  $("#chat-mic-button").disabled = busy || !activeChatTopic;
  $("#chat-send-button").disabled = busy || !$("#chat-input").value.trim();
  $("#start-chat-button").disabled = busy;
  $("#reset-chat-button").disabled = busy;
}

async function requestAIChatResponse() {
  const endpoint = getAIChatEndpoint();
  if (!endpoint) return false;
  const level = CHAT_LEVELS.find((item) => item.id === $("#chat-level-select").value) || CHAT_LEVELS[0];
  setChatBusy(true);
  $("#chat-status").textContent = "ИИ готовит ответ…";
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        topicId: activeChatTopic.id,
        levelId: level.id,
        messages: chatHistory.slice(-12)
      })
    });
    const result = await response.json();
    if (!response.ok || typeof result.reply !== "string" || !result.reply.trim()) {
      $("#chat-status").textContent = response.status === 429
        ? "Слишком много сообщений подряд. Подожди минуту и попробуй снова."
        : response.status === 503
          ? "ИИ-сервер ещё не настроен. Пока используй обычный тренажёр."
          : "Не удалось связаться с ИИ-сервером. Проверь подключение или попробуй позже.";
      return false;
    }
    chatHistory.push({ role: "assistant", content: result.reply });
    appendChatMessage("assistant", result.reply);
    $("#chat-status").textContent = `ИИ-тренер · ${level.name} · продолжай разговор на английском.`;
    return true;
  } catch {
    $("#chat-status").textContent = "Не удалось связаться с ИИ-сервером. Проверь подключение или попробуй позже.";
    return false;
  } finally {
    setChatBusy(false);
  }
}

function startChat() {
  stopChatSpeech();
  renderChatSelectors();
  activeChatTopic = CHAT_TOPICS.find((topic) => topic.id === $("#chat-topic-select").value) || CHAT_TOPICS[0];
  const level = CHAT_LEVELS.find((item) => item.id === $("#chat-level-select").value) || CHAT_LEVELS[0];
  activeChatTurn = 0;
  chatHistory = [];
  $("#chat-topic-icon").textContent = activeChatTopic.icon;
  $("#chat-topic-title").textContent = activeChatTopic.title;
  $("#chat-topic-subtitle").textContent = activeChatTopic.description;
  $("#chat-messages").replaceChildren();
  $("#chat-input").value = "";
  renderChatSuggestions(activeChatTopic);
  const endpoint = getAIChatEndpoint();
  $("#chat-notice").innerHTML = endpoint
    ? state.autoSpeak
      ? "<strong>ИИ включён.</strong> Ответы озвучиваются автоматически. Можно диктовать ответ микрофоном."
      : "<strong>ИИ включён.</strong> Автоозвучка выключена. Нажми «Прослушать ответ» у сообщения."
    : "<strong>Тренажёр.</strong> Подключение ИИ пока не настроено.";
  if (endpoint) {
    $("#chat-status").textContent = `Подключаем ИИ-тренера · ${level.name}…`;
    setChatBusy(true);
    requestAIChatResponse();
  } else {
    $("#chat-input").disabled = false;
    $("#chat-mic-button").disabled = false;
    $("#chat-send-button").disabled = true;
    $("#chat-status").textContent = `Диалог · ${level.name}`;
    appendChatMessage("assistant", `Hi! Let's practice English. ${activeChatTopic.questions[level.promptStyle][0]}`);
  }
  $("#chat-input").focus();
}

function sendChatMessage(text) {
  const message = text.trim();
  if (!message || !activeChatTopic) return;
  appendChatMessage("user", message);
  $("#chat-input").value = "";
  chatHistory.push({ role: "user", content: message });
  $("#chat-send-button").disabled = true;
  if (getAIChatEndpoint()) {
    requestAIChatResponse();
    return;
  }
  const level = CHAT_LEVELS.find((item) => item.id === $("#chat-level-select").value) || CHAT_LEVELS[0];
  activeChatTurn += 1;
  const questions = activeChatTopic.questions[level.promptStyle];
  const nextQuestion = questions[activeChatTurn % questions.length];
  const encouragement = message.split(/\s+/).length < 4
    ? "Nice start! Try adding one more detail. "
    : "Good answer! Let's keep going. ";
  appendChatMessage("assistant", `${encouragement}${nextQuestion}`);
  $("#chat-status").textContent = "Следующий вопрос готов.";
}

function startVoiceInput() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    $("#chat-status").textContent = "Голосовой ввод недоступен в этом браузере. Напиши ответ в поле.";
    return;
  }
  if (chatRecognition) chatRecognition.abort();
  chatRecognition = new Recognition();
  chatRecognition.lang = "en-US";
  chatRecognition.interimResults = false;
  chatRecognition.maxAlternatives = 1;
  chatRecognition.onstart = () => { $("#chat-status").textContent = "Слушаю… Говори на английском."; };
  chatRecognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    const input = $("#chat-input");
    input.value = input.value ? `${input.value} ${transcript}` : transcript;
    $("#chat-send-button").disabled = !input.value.trim();
    $("#chat-status").textContent = "Речь распознана. Проверь текст и нажми «Отправить».";
  };
  chatRecognition.onerror = (event) => {
    const reason = event.error === "not-allowed"
      ? "Разреши доступ к микрофону в браузере или напиши ответ."
      : "Не удалось распознать речь. Попробуй ещё раз или напиши ответ.";
    $("#chat-status").textContent = reason;
  };
  chatRecognition.start();
}

function initialize() {
  applyTheme(state.theme);
  initializeSeasonalSnow();
  renderSelectors();
  renderCourseInfo();
  renderLessons();
  renderDailyPhrase();
  initializeSpeechControls();
  applyInterfaceLanguage();
  $("#interface-language-select").addEventListener("change", (event) => {
    state.interfaceLanguage = ["ru", "en", "uz"].includes(event.target.value) ? event.target.value : "ru";
    saveState();
    applyInterfaceLanguage();
  });
  $("#stop-chat-speech").addEventListener("click", stopChatSpeech);
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => showView(button.dataset.view));
  });
  $("#language-select").addEventListener("change", (event) => {
    state.currentLanguage = event.target.value;
    if (!getAvailableLevels(state.currentLanguage).some((level) => level.id === state.currentLevel)) {
      state.currentLevel = state.currentLanguage === "zh" ? "hsk-1" : "beginner";
    }
    renderSelectors();
    renderCourseInfo();
    renderLessons();
    saveState();
  });
  $("#language-picker-button").addEventListener("click", () => {
    const picker = $("#language-picker");
    const menu = $("#language-picker-menu");
    const willOpen = menu.hidden;
    menu.hidden = !willOpen;
    picker.classList.toggle("open", willOpen);
    $("#language-picker-button").setAttribute("aria-expanded", String(willOpen));
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest("#language-picker")) {
      $("#language-picker-menu").hidden = true;
      $("#language-picker").classList.remove("open");
      $("#language-picker-button").setAttribute("aria-expanded", "false");
    }
  });
  $("#level-select").addEventListener("change", (event) => {
    state.currentLevel = event.target.value;
    renderSelectors();
    renderCourseInfo();
    renderLessons();
    saveState();
  });
  $("#theme-toggle").addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
    saveState();
  });
  $("#chat-topic-select").addEventListener("change", () => {
    if (activeChatTopic) startChat();
  });
  $("#start-chat-button").addEventListener("click", startChat);
  $("#reset-chat-button").addEventListener("click", startChat);
  $("#chat-form").addEventListener("submit", (event) => {
    event.preventDefault();
    sendChatMessage($("#chat-input").value);
  });
  $("#chat-input").addEventListener("input", (event) => {
    $("#chat-send-button").disabled = !event.target.value.trim();
  });
  $("#chat-mic-button").addEventListener("click", startVoiceInput);
  document.querySelectorAll("[data-start-chat]").forEach((button) => {
    button.addEventListener("click", () => {
      $("#chat-topic-select").value = button.dataset.startChat;
      showView("chat");
      startChat();
    });
  });
  $("#continue-button").addEventListener("click", () => {
    const progress = getCourseProgress();
    const lessonIndex = getNextLessonIndex(progress);
    if (lessonIndex !== -1) startLesson(lessonIndex);
    else showNotice("Сначала пройди предыдущий урок в разделе «Все».");
  });
  document.querySelectorAll("[data-lesson-focus]").forEach((button) => {
    button.addEventListener("click", () => {
      activeLessonFocus = button.dataset.lessonFocus;
      document.querySelectorAll("[data-lesson-focus]").forEach((filter) => {
        const selected = filter === button;
        filter.classList.toggle("active", selected);
        filter.setAttribute("aria-pressed", String(selected));
      });
      renderLessons();
    });
  });
  $("#exit-lesson").addEventListener("click", () => showView("learn"));
  $("#check-answer").addEventListener("click", checkAnswer);
  $("#next-question").addEventListener("click", () => {
    questionIndex += 1;
    if (questionIndex >= activeQuestions.length) finishLesson();
    else renderQuestion();
  });
  showView("learn");
}

initialize();
