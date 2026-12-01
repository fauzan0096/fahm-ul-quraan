/* ==========================================================
   lang-all.js — UI ke jo jumle kisi zubaan mein tarjuma nahi thay
   ----------------------------------------------------------
   Ye file lang-extra.js + lang-more.js ke BAAD load hoti hai aur
   window.FQ_XLANG ke `dict` mein naye jumle jodti hai (purane nahi
   hataati). app.js ka wahi ek engine (QSLang.tr / paint) inhein bhi
   uthata hai — is liye 8 zubaanoN mein (اردو، Roman, हिंदी, English,
   मराठी، العربية، Français، Español) app ka pura UI usi zubaan mein
   dikhta hai, doosri zubaan ka mail nahi rehta.

   Tarteeb (har line ke 7 hisse):
     [ اردو , हिंदी , English , मराठी , العربية , Français , Español ]
   English khali ('') ka matlab: asal jumla pehle se English hai.
   Naya jumla jodna ho: neeche ek line. Arabic (Quran/hadith) matn par
   kabhi asar nahi padta — sirf UI ke lafz.
   ========================================================== */
(function () {
    'use strict';

    var X = window.FQ_XLANG || (window.FQ_XLANG = {});
    var ORD = ['u', 'hi', 'en', 'mr', 'ar', 'fr', 'es'];

    var M = {
        /* ---- Taaruf (welcome slides) ---- */
        'Welcome to QuranPath': ['QuranPath mein khush aamdeed', 'क़ुरआनपाथ में आपका स्वागत है', 'Welcome to QuranPath', 'कुरआनपाथमध्ये स्वागत आहे', 'مرحبًا بك في QuranPath', 'Bienvenue dans QuranPath', 'Bienvenido a QuranPath'],
        '900 Quranic words, prayer duas, tajweed — all in one place, in easy language. Just 10 minutes a day, the whole course in 90 days.': ['900 قرآنی الفاظ، نماز کی دعائیں، تجوید — سب ایک جگہ، آسان زبان میں۔ روز 10 منٹ، پورا کورس 90 دن میں۔', '900 क़ुरआनी शब्द, नमाज़ की दुआएँ, तजवीद — सब एक जगह, आसान भाषा में। रोज़ 10 मिनट, पूरा कोर्स 90 दिनों में।', '', '९०० कुरआनचे शब्द, नमाजच्या दुआ, तजवीद — सर्व एकाच ठिकाणी, सोप्या भाषेत. दररोज १० मिनिटे, पूरा अभ्यासक्रम ९० दिवसांत.', '٩٠٠ كلمة قرآنية وأدعية الصلاة والتجويد — كلها في مكان واحد بلغة سهلة. عشر دقائق يوميًا، والدورة كاملة في ٩٠ يومًا.', '900 mots coraniques, invocations de la prière, tajwid — tout au même endroit, en langage simple. 10 minutes par jour, le cours en 90 jours.', '900 palabras coránicas, súplicas de la oración, tajwid: todo en un lugar, en lenguaje sencillo. 10 minutos al día, el curso en 90 días.'],
        '10 words a day, 900 in 90 days': ['روز 10 الفاظ، 90 دن میں 900', 'रोज़ 10 शब्द, 90 दिनों में 900', '10 words a day, 900 in 90 days', 'दररोज १० शब्द, ९० दिवसांत ९००', '١٠ كلمات يوميًا، ٩٠٠ في ٩٠ يومًا', '10 mots par jour, 900 en 90 jours', '10 palabras al día, 900 en 90 días'],
        'Ten new Quranic words every day. Each word comes with practice, an explanation, and the verse where it appears. Pass the exam to open the next day.': ['روز 10 نئے قرآنی الفاظ۔ ہر لفظ کے ساتھ مشق، وضاحت اور وہ آیت جس میں وہ آیا ہے۔ اگلا دن کھولنے کے لیے امتحان پاس کریں۔', 'रोज़ 10 नए क़ुरआनी शब्द। हर शब्द के साथ मश्क़, समझाना और वह आयत जिसमें वह आया है। अगला दिन खोलने के लिए इम्तिहान पास करें।', '', 'दररोज १० नवे कुरआनचे शब्द. प्रत्येक शब्दासोबत सराव, स्पष्टीकरण आणि तो ज्या आयतीत आला आहे. पुढचा दिवस उघडण्यासाठी परीक्षा उत्तीर्ण व्हा.', 'عشر كلمات قرآنية جديدة كل يوم، مع تمرين وشرح والآية التي وردت فيها. اجتز الاختبار لفتح اليوم التالي.', 'Dix nouveaux mots coraniques chaque jour, avec exercice, explication et le verset où il figure. Réussissez l’examen pour ouvrir le jour suivant.', 'Diez nuevas palabras coránicas al día, con práctica, explicación y el versículo donde aparece. Aprueba el examen para abrir el día siguiente.'],
        'The real voice of Qari Mishary': ['قاری مشاری کی asli آواز', 'क़ारी मिशारी की असली आवाज़', 'The real voice of Qari Mishary', 'क़ारी मिशारीचा खरा आवाज', 'صوت القارئ مشاري الحقيقي', 'La vraie voix du récitateur Mishary', 'La voz real del qari Mishary'],
        'Every word, every dua, every verse — from the real Qari’s recording. Works offline too.': ['ہر لفظ، ہر دعا، ہر آیت — اصل قاری کی ریکارڈنگ سے۔ آف لائن بھی چلتا ہے۔', 'हर शब्द, हर दुआ, हर आयत — असली क़ारी की रिकॉर्डिंग से। ऑफ़लाइन भी चलता है।', '', 'प्रत्येक शब्द, प्रत्येक दुआ, प्रत्येक आयत — खऱ्या क़ारीच्या रेकॉर्डिंगमधून. ऑफलाइनही चालते.', 'كل كلمة وكل دعاء وكل آية — من تسجيل القارئ الأصلي. يعمل دون إنترنت أيضًا.', 'Chaque mot, chaque invocation, chaque verset — de l’enregistrement du vrai récitateur. Fonctionne hors ligne.', 'Cada palabra, cada súplica, cada aleya: de la grabación del qari real. También funciona sin conexión.'],
        'Let us begin': ['آئیے شروع کریں', 'चलिए शुरू करें', 'Let us begin', 'चला सुरू करू', 'هيا نبدأ', 'Commençons', 'Empecemos'],
        'May Allah bless you with knowledge, grant you understanding, and enable you to act. Ameen.': ['اللہ آپ کو علم عطا فرمائے، سمجھ دے اور عمل کی توفیق دے۔ آمین۔', 'अल्लाह आपको इल्म दे, समझ दे और अमल की तौफ़ीक़ दे। आमीन।', '', 'अल्लाह तुम्हाला ज्ञान देवो, समज देवो आणि आचरणाची ताकद देवो. आमीन.', 'رزقك الله العلم والفهم والعمل. آمين.', 'Qu’Allah vous accorde le savoir, la compréhension et la force d’agir. Amîne.', 'Que Allah te conceda conocimiento, entendimiento y fuerza para actuar. Amin.'],
        'Next →': ['آگے →', 'आगे →', 'Next →', 'पुढे →', 'التالي →', 'Suivant →', 'Siguiente →'],
        'Skip': ['چھوڑیں', 'छोड़ें', 'Skip', 'वगळा', 'تخطَّ', 'Passer', 'Omitir'],
        'Message': ['پیغام', 'पैग़ाम', 'Message', 'संदेश', 'رسالة', 'Message', 'Mensaje'],

        /* ---- Admin / certificate ---- */
        'Or type any name (if empty, the profile above is used):': ['یا کوئی بھی نام لکھیں (خالی چھوڑیں تو اوپر والی پروفائل):', 'या कोई भी नाम लिखें (खाली छोड़ें तो ऊपर वाली प्रोफ़ाइल):', '', 'किंवा कोणतेही नाव लिहा (रिकामे ठेवल्यास वरील प्रोफाइल):', 'أو اكتب أي اسم (إن تركته فارغًا تُستخدم الملف أعلاه):', 'Ou tapez un autre nom (vide = le profil ci-dessus) :', 'O escribe otro nombre (vacío = el perfil de arriba):'],
        'Date:': ['تاریخ:', 'तारीख़:', 'Date:', 'दिनांक:', 'التاريخ:', 'Date :', 'Fecha:'],
        'Silver score (optional, out of 50):': ['سلور اسکور (اختیاری، 50 میں سے):', 'सिल्वर स्कोर (वैकल्पिक, 50 में से):', '', 'सिल्व्हर स्कोअर (ऐच्छिक, ५० पैकी):', 'درجة الفضي (اختياري، من ٥٠):', 'Score Argent (facultatif, sur 50) :', 'Puntuación plata (opcional, de 50):'],
        'Silver (50 Days)': ['سلور (50 دن)', 'सिल्वर (50 दिन)', 'Silver (50 Days)', 'सिल्व्हर (५० दिवस)', 'الفضي (٥٠ يومًا)', 'Argent (50 jours)', 'Plata (50 días)'],
        'Gold (90 Days)': ['گولڈ (90 دن)', 'गोल्ड (90 दिन)', 'Gold (90 Days)', 'गोल्ड (९० दिवस)', 'الذهبي (٩٠ يومًا)', 'Or (90 jours)', 'Oro (90 días)'],
        'Delete selected profile': ['چنی ہوئی پروفائل ڈیلیٹ کریں', 'चुनी हुई प्रोफ़ाइल डिलीट करें', 'Delete selected profile', 'निवडलेली प्रोफाइल डिलीट करा', 'احذف الملف المحدد', 'Supprimer le profil sélectionné', 'Eliminar el perfil seleccionado'],
        'Certificate Preview': ['سرٹیفکیٹ دیکھیں', 'सर्टिफ़िकेट देखें', 'Certificate Preview', 'प्रमाणपत्र पहा', 'معاينة الشهادة', 'Aperçu du certificat', 'Vista previa del certificado'],
        'Download': ['ڈاؤن لوڈ', 'डाउनलोड', 'Download', 'डाउनलोड', 'تنزيل', 'Télécharger', 'Descargar'],
        'Share': ['شیئر کریں', 'शेयर करें', 'Share', 'शेअर करा', 'مشاركة', 'Partager', 'Compartir'],
        'Exam': ['امتحان', 'इम्तिहान', 'Exam', 'परीक्षा', 'اختبار', 'Examen', 'Examen'],
        'Submit Exam': ['امتحان جمع کرائیں', 'इम्तिहान जमा करें', 'Submit Exam', 'परीक्षा जमा करा', 'سلّم الاختبار', 'Remettre l’examen', 'Entregar el examen'],
        'View any exam as many times as you like. Admin exams do not affect progress, XP or certificates.': ['کوئی بھی امتحان جتنی بار چاہیں دیکھیں۔ ایڈمن کے امتحان سے پروگریس، XP یا سرٹیفکیٹ پر کوئی اثر نہیں پڑتا۔', 'कोई भी इम्तिहान जितनी बार चाहें देखें। एडमिन के इम्तिहान से प्रोग्रेस, XP या सर्टिफ़िकेट पर असर नहीं पड़ता।', '', 'कोणतीही परीक्षा कितीही वेळा पाहा. अ‍ॅडमिनच्या परीक्षेचा प्रगती, XP किंवा प्रमाणपत्रावर परिणाम होत नाही.', 'اعرض أي اختبار كما تشاء. اختبارات المدير لا تؤثر على التقدم أو النقاط أو الشهادات.', 'Consultez n’importe quel examen autant que vous voulez. Les examens admin n’affectent pas la progression, les XP ni les certificats.', 'Puedes ver cualquier examen las veces que quieras. Los exámenes de admin no afectan el progreso, los XP ni los certificados.'],

        /* ---- Home ---- */
        'Today’s Ayah + Sunnah': ['آج کی آیت + سنت', 'आज की आयत + सुन्नत', '', 'आजची आयत + सुन्नत', 'آية اليوم + السنة', 'Verset et sunna du jour', 'Aleya y sunna de hoy'],
        'One ayah, one beautiful sunnah — share with friends': ['ایک آیت، ایک پیاری سنت — دوستوں کو بھیجیں', 'एक आयत, एक प्यारी सुन्नत — दोस्तों को भेजें', '', 'एक आयत, एक सुंदर सुन्नत — मित्रांना पाठवा', 'آية واحدة وسنة جميلة — شاركها مع أصدقائك', 'Un verset, une belle sunna — partagez avec vos amis', 'Un aleya, una bella sunna: compártelo con tus amigos'],
        'Word search': ['لفظ تلاش', 'शब्द खोज', 'Word search', 'शब्द शोध', 'البحث عن كلمة', 'Recherche de mot', 'Buscar palabra'],
        'in 900 words': ['900 الفاظ میں', '900 शब्दों में', 'in 900 words', '९०० शब्दांमध्ये', 'في ٩٠٠ كلمة', 'dans 900 mots', 'en 900 palabras'],
        'Adhan Times': ['اذان کے اوقات', 'अज़ान के वक़्त', 'Adhan Times', 'अजानच्या वेळा', 'أوقات الأذان', 'Heures de l’adhan', 'Horarios del adhan'],
        'Tap to set': ['ٹیپ کر کے سیٹ کریں', 'टैप करके सेट करें', 'Tap to set', 'टॅप करून सेट करा', 'اضغط للضبط', 'Touchez pour régler', 'Toca para ajustar'],
        'Start': ['شروع کریں', 'शुरू करें', 'Start', 'सुरू करा', 'ابدأ', 'Commencer', 'Empezar'],
        'Open': ['کھولیں', 'खोलें', 'Open', 'उघडा', 'افتح', 'Ouvrir', 'Abrir'],
        'Qibla Finder': ['قبلہ فائنڈر', 'क़िबला फ़ाइंडर', 'Qibla Finder', 'किबला फाइंडर', 'تحديد القبلة', 'Boussole Qibla', 'Brújula de la Qibla'],
        'Direction of the Kaaba — by compass': ['کعبہ کا رخ — کمپاس سے', 'काबा की दिशा — कंपास से', '', 'काबाची दिशा — कंपासने', 'اتجاه الكعبة — بالبوصلة', 'Direction de la Kaaba — à la boussole', 'Dirección de la Kaaba: con brújula'],
        'Until Ramadan': ['رمضان تک', 'रमज़ान तक', 'Until Ramadan', 'रमजानपर्यंत', 'حتى رمضان', 'Jusqu’au Ramadan', 'Hasta Ramadán'],
        'Lessons': ['سبق', 'सबक़', 'Lessons', 'धडे', 'الدروس', 'Leçons', 'Lecciones'],
        'Duas': ['دعائیں', 'दुआएँ', 'Duas', 'दुआ', 'الأدعية', 'Invocations', 'Súplicas'],
        'More': ['مزید', 'और', 'More', 'अधिक', 'المزيد', 'Plus', 'Más'],
        'Today’s Message': ['آج کا پیغام', 'आज का पैग़ाम', '', 'आजचा संदेश', 'رسالة اليوم', 'Message du jour', 'Mensaje de hoy'],
        'Today’s Sunnah': ['آج کی سنت', 'आज की सुन्नत', '', 'आजची सुन्नत', 'سنة اليوم', 'Sunna du jour', 'Sunna de hoy'],
        'Share on WhatsApp / Insta': ['واٹس ایپ / انسٹا پر بھیجیں', 'व्हाट्सएप / इंस्टा पर भेजें', '', 'व्हॉट्सअ‍ॅप / इंस्टा वर पाठवा', 'شارك على واتساب / إنستغرام', 'Partager sur WhatsApp / Insta', 'Compartir en WhatsApp / Insta'],
        'Reward Store': ['انعام گھر', 'इनाम घर', 'Reward Store', 'इनाम घर', 'بيت الجوائز', 'Boutique des récompenses', 'Tienda de premios'],
        'Your XP:': ['آپ کا XP:', 'आपका XP:', 'Your XP:', 'तुमचा XP:', 'نقاطك:', 'Vos XP :', 'Tus XP:'],
        'Apply Default Theme (your purchases stay safe)': ['ڈیفالٹ تھیم لگائیں (خریداری محفوظ ہے)', 'डिफ़ॉल्ट थीम लगाएँ (खरीदारी सुरक्षित है)', '', 'डीफॉल्ट थीम लावा (खरेदी सुरक्षित)', 'طبّق المظهر الافتراضي (مشترياتك محفوظة)', 'Appliquer le thème par défaut (vos achats restent)', 'Aplicar el tema predeterminado (tus compras siguen)'],
        'Today’s 10 Words': ['آج کے 10 الفاظ', 'आज के 10 शब्द', '', 'आजचे १० शब्द', 'كلمات اليوم العشر', 'Les 10 mots du jour', 'Las 10 palabras de hoy'],
        'Practice:': ['مشق:', 'मश्क़:', 'Practice:', 'सराव:', 'التمرين:', 'Exercice :', 'Práctica:'],
        'This word in the Quran': ['قرآن میں یہ لفظ', 'क़ुरआन में यह शब्द', 'This word in the Quran', 'कुरआनमध्ये हा शब्द', 'هذه الكلمة في القرآن', 'Ce mot dans le Coran', 'Esta palabra en el Corán'],
        'MP3 file': ['MP3 فائل', 'MP3 फ़ाइल', 'MP3 file', 'MP3 फाइल', 'ملف MP3', 'Fichier MP3', 'Archivo MP3'],
        'Remove': ['ہٹائیں', 'हटाएँ', 'Remove', 'काढा', 'إزالة', 'Retirer', 'Quitar'],

        /* ---- User menu / settings ---- */
        'Delete My Profile': ['میری پروفائل ڈیلیٹ کریں', 'मेरी प्रोफ़ाइल डिलीट करें', 'Delete My Profile', 'माझी प्रोफाइल डिलीट करा', 'احذف ملفي', 'Supprimer mon profil', 'Eliminar mi perfil'],
        'Today’s Goal': ['آج کا مقصد', 'आज का मक़सद', '', 'आजचे ध्येय', 'هدف اليوم', 'Objectif du jour', 'Objetivo de hoy'],
        'Your Journey': ['آپ کا سفر', 'आपका सफ़र', '', 'तुमचा प्रवास', 'رحلتك', 'Votre parcours', 'Tu recorrido'],
        'Your Full Name': ['آپ کا پورا نام', 'आपका पूरा नाम', 'Your Full Name', 'तुमचे पूर्ण नाव', 'اسمك الكامل', 'Votre nom complet', 'Tu nombre completo'],
        'Password': ['پاس ورڈ', 'पासवर्ड', 'Password', 'पासवर्ड', 'كلمة المرور', 'Mot de passe', 'Contraseña'],
        'Login': ['لاگ اِن', 'लॉग इन', 'Login', 'लॉग इन', 'تسجيل الدخول', 'Connexion', 'Iniciar sesión'],
        'New phone? Restore your progress from a backup': ['نئے فون پر؟ بیک اپ سے پروگریس واپس لائیں', 'नए फ़ोन पर? बैकअप से प्रोग्रेस वापस लाएँ', '', 'नवीन फोनवर? बॅकअपमधून प्रगती परत आणा', 'هاتف جديد؟ استعد تقدمك من نسخة احتياطية', 'Nouveau téléphone ? Restaurez votre progression', '¿Teléfono nuevo? Restaura tu progreso'],
        'Profile:': ['پروفائل:', 'प्रोफ़ाइल:', 'Profile:', 'प्रोफाइल:', 'الملف:', 'Profil :', 'Perfil:'],
        'Role:': ['کردار:', 'भूमिका:', 'Role:', 'भूमिका:', 'الدور:', 'Rôle :', 'Rol:'],
        'Student': ['طالب علم', 'विद्यार्थी', 'Student', 'विद्यार्थी', 'طالب', 'Élève', 'Estudiante'],
        'Buy stickers from the Shop ✨': ['شاپ سے اسٹیکر خریدیں ✨', 'शॉप से स्टिकर ख़रीदें ✨', '', 'शॉपमधून स्टिकर घ्या ✨', 'اشترِ ملصقات من المتجر ✨', 'Achetez des autocollants dans la boutique ✨', 'Compra pegatinas en la tienda ✨'],
        'Arabic size': ['عربی کا سائز', 'अरबी का साइज़', 'Arabic size', 'अरबी आकार', 'حجم العربية', 'Taille de l’arabe', 'Tamaño del árabe'],
        'Change language': ['زبان بدلیں', 'ज़बान बदलें', 'Change language', 'भाषा बदला', 'تغيير اللغة', 'Changer de langue', 'Cambiar idioma'],
        'Install app': ['ایپ انسٹال کریں', 'ऐप इंस्टॉल करें', 'Install app', 'अ‍ॅप इन्स्टॉल करा', 'تثبيت التطبيق', 'Installer l’application', 'Instalar la app'],
        'About app': ['ایپ کے بارے میں', 'ऐप के बारे में', 'About app', 'अ‍ॅपबद्दल', 'عن التطبيق', 'À propos de l’app', 'Acerca de la app'],
        'Prayer Tracker': ['نماز کا حساب', 'नमाज़ का हिसाब', 'Prayer Tracker', 'नमाजचा हिशोब', 'سجل الصلاة', 'Suivi des prières', 'Registro de oraciones'],
        'Backup / Restore': ['بیک اپ / ریسٹور', 'बैकअप / रीस्टोर', 'Backup / Restore', 'बॅकअप / रिस्टोर', 'نسخ احتياطي / استعادة', 'Sauvegarde / Restauration', 'Copia / Restaurar'],
        'Completion Certificate': ['کورس مکمل ہونے کی سند', 'कोर्स पूरा होने का सर्टिफ़िकेट', 'Completion Certificate', 'अभ्यासक्रम पूर्णतेचे प्रमाणपत्र', 'شهادة إتمام', 'Certificat d’achèvement', 'Certificado de finalización'],
        'Exam Panel (Admin)': ['امتحان پینل (ایڈمن)', 'इम्तिहान पैनल (एडमिन)', 'Exam Panel (Admin)', 'परीक्षा पॅनेल (अ‍ॅडमिन)', 'لوحة الاختبارات (المدير)', 'Panneau d’examen (admin)', 'Panel de exámenes (admin)'],
        'Reward Store (Shop)': ['انعام گھر (شاپ)', 'इनाम घर (शॉप)', 'Reward Store (Shop)', 'इनाम घर (शॉप)', 'بيت الجوائز (المتجر)', 'Boutique des récompenses', 'Tienda de premios'],
        'Report a mistake': ['غلطی بتائیں', 'ग़लती बताएँ', 'Report a mistake', 'चूक कळवा', 'أبلغ عن خطأ', 'Signaler une erreur', 'Informar de un error'],
        'Default Theme (purchases stay safe)': ['ڈیفالٹ تھیم (خریداری محفوظ)', 'डिफ़ॉल्ट थीम (खरीदारी सुरक्षित)', '', 'डीफॉल्ट थीम (खरेदी सुरक्षित)', 'المظهر الافتراضي (المشتريات محفوظة)', 'Thème par défaut (achats conservés)', 'Tema predeterminado (compras intactas)'],
        'Pehle 10 din ke sabaq mukammal karein.': ['پہلے 10 دن کے سبق مکمل کریں۔', 'पहले 10 दिनों के सबक़ पूरे करें।', 'Complete the first 10 days of lessons.', 'पहिल्या १० दिवसांचे धडे पूर्ण करा.', 'أكمل دروس الأيام العشرة الأولى.', 'Terminez les leçons des 10 premiers jours.', 'Completa las lecciones de los primeros 10 días.'],
        'Pehle 10 din ke alfaz yaad karein': ['پہلے 10 دن کے الفاظ یاد کریں', 'पहले 10 दिनों के शब्द याद करें', 'Memorise the first 10 days of words', 'पहिल्या १० दिवसांचे शब्द पाठ करा', 'احفظ كلمات الأيام العشرة الأولى', 'Mémorisez les mots des 10 premiers jours', 'Memoriza las palabras de los primeros 10 días'],
        'Roz marra': ['روز مرہ', 'रोज़मर्रा', 'Everyday', 'रोजचे', 'اليومية', 'Quotidien', 'Diario'],
        'Logout': ['لاگ آؤٹ', 'लॉग आउट', 'Logout', 'लॉग आउट', 'تسجيل الخروج', 'Déconnexion', 'Cerrar sesión'],

        /* ---- More sheet ---- */
        'Settings': ['سیٹنگز', 'सेटिंग्स', 'Settings', 'सेटिंग्ज', 'الإعدادات', 'Réglages', 'Ajustes'],
        'SETTINGS': ['سیٹنگز', 'सेटिंग्स', '', 'सेटिंग्ज', 'الإعدادات', 'RÉGLAGES', 'AJUSTES'],
        'ADMIN PANEL': ['ایڈمن پینل', 'एडमिन पैनल', '', 'अ‍ॅडमिन पॅनेल', 'لوحة المدير', 'PANNEAU ADMIN', 'PANEL DE ADMIN'],
        'Backup, install, zubaan, theme, certificate': ['بیک اپ، انسٹال، زبان، تھیم، سرٹیفکیٹ', 'बैकअप, इंस्टॉल, ज़बान, थीम, सर्टिफ़िकेट', '', 'बॅकअप, इन्स्टॉल, भाषा, थीम, प्रमाणपत्र', 'نسخ احتياطي، تثبيت، لغة، مظهر، شهادة', 'Sauvegarde, installation, langue, thème, certificat', 'Copia, instalación, idioma, tema, certificado'],
        'Sabaq pehle — baaki sab waqt ke saath khulta rehta hai.': ['پہلے سبق — باقی سب وقت کے ساتھ کھلتا رہتا ہے۔', 'पहले सबक़ — बाक़ी सब वक़्त के साथ खुलता रहता है।', '', 'आधी धडा — बाकी सर्व वेळेनुसार उघडत राहते.', 'الدرس أولًا — والباقي يُفتح مع الوقت.', 'La leçon d’abord — le reste s’ouvre avec le temps.', 'Primero la lección: lo demás se abre con el tiempo.'],
        'Backup ke baghair phone badalne par progress ja sakta hai — mahine me ek baar backup lein.': ['بیک اپ کے بغیر فون بدلنے پر پروگریس جا سکتی ہے — مہینے میں ایک بار بیک اپ لے لیں۔', 'बैकअप के बिना फ़ोन बदलने पर प्रोग्रेस जा सकती है — महीने में एक बार बैकअप ले लें।', '', 'बॅकअपशिवाय फोन बदलल्यास प्रगती जाऊ शकते — महिन्यातून एकदा बॅकअप घ्या.', 'قد تفقد تقدمك عند تغيير الهاتف بدون نسخة احتياطية — خذ نسخة مرة في الشهر.', 'Sans sauvegarde, changer de téléphone peut faire perdre votre progression — sauvegardez une fois par mois.', 'Sin copia, cambiar de teléfono puede perder tu progreso: haz una copia al mes.'],
        'ROZ MARRA': ['روز مرہ', 'रोज़मर्रा', '', 'रोजचे', 'اليومية', 'Quotidien', 'Diario'],
        'NAYA KHULEGA': ['نیا کھلے گا', 'नया खुलेगा', '', 'नवीन उघडेल', 'يفتح جديد', 'Nouveau à venir', 'Nuevo por abrir'],
        'Sab kuch ek jagah': ['سب کچھ ایک جگہ', 'सब कुछ एक जगह', '', 'सर्व एकाच ठिकाणी', 'كل شيء في مكان واحد', 'Tout au même endroit', 'Todo en un lugar'],
        'Namaz ke auqaat': ['نماز کے اوقات', 'नमाज़ के वक़्त', '', 'नमाजच्या वेळा', 'أوقات الصلاة', 'Heures de prière', 'Horarios de oración'],
        'Roz ki yaad': ['روز کی یاد دہانی', 'रोज़ की याद', '', 'रोजची आठवण', 'تذكير يومي', 'Rappel quotidien', 'Recordatorio diario'],
        'Ramadan': ['رمضان', 'रमज़ान', 'Ramadan', 'रमजान', 'رمضان', 'Ramadan', 'Ramadán'],
        'Games': ['کھیل', 'गेम्स', 'Games', 'खेळ', 'الألعاب', 'Jeux', 'Juegos'],
        'Inaam Ghar': ['انعام گھر', 'इनाम घर', '', 'इनाम घर', 'بيت الجوائز', 'Boutique des récompenses', 'Tienda de premios'],
        'Seerat': ['سیرت', 'सीरत', 'Seerat', 'सीरत', 'السيرة', 'Sîra', 'Sira'],
        'Arkan-e-Islam': ['ارکانِ اسلام', 'अरकान-ए-इस्लाम', '', 'अर्कान-ए-इस्लाम', 'أركان الإسلام', 'Piliers de l’islam', 'Pilares del islam'],
        'Nahw-Sarf': ['نحو صرف', 'नहव-सर्फ़', '', 'नहव-सर्फ', 'النحو والصرف', 'Nahw-Sarf', 'Nahw-Sarf'],
        'Tajweed': ['تجوید', 'तजवीद', 'Tajweed', 'तजवीद', 'التجويد', 'Tajwid', 'Tajwid'],
        '99 Naam': ['99 نام', '99 नाम', '', '९९ नामे', 'الأسماء ٩٩', 'Les 99 noms', 'Los 99 nombres']
    };

    /* number/naam wale jumle (pattern) — har zubaan ke apne */
    var P = {
        u: [[/^Day (\d+)$/, 'دن $1'], [/^Day (\d+) Exam$/, 'دن $1 کا امتحان'], [/^Lvl (\d+) • (\d+) XP$/, 'لیول $1 • $2 XP'], [/^Read (\d+) \/ (\d+) words$/, '$1 / $2 الفاظ پڑھے'], [/^All ayahs of this day \((\d+)\)$/, 'اس دن کی ساری آیات ($1)'], [/^All ayahs \((\d+)\)$/, 'ساری آیات ($1)'], [/^(\d+) days left$/, '$1 دن باقی'], [/^About (.+)$/, 'تقریباً $1']],
        hi: [[/^Day (\d+)$/, 'दिन $1'], [/^Day (\d+) Exam$/, 'दिन $1 का इम्तिहान'], [/^Lvl (\d+) • (\d+) XP$/, 'लेवल $1 • $2 XP'], [/^Read (\d+) \/ (\d+) words$/, '$1 / $2 शब्द पढ़े'], [/^All ayahs of this day \((\d+)\)$/, 'इस दिन की सारी आयतें ($1)'], [/^All ayahs \((\d+)\)$/, 'सारी आयतें ($1)'], [/^(\d+) days left$/, '$1 दिन बाक़ी'], [/^About (.+)$/, 'लगभग $1']],
        mr: [[/^Day (\d+)$/, 'दिवस $1'], [/^Day (\d+) Exam$/, 'दिवस $1 परीक्षा'], [/^Lvl (\d+) • (\d+) XP$/, 'स्तर $1 • $2 XP'], [/^Read (\d+) \/ (\d+) words$/, '$1 / $2 शब्द वाचले'], [/^All ayahs of this day \((\d+)\)$/, 'या दिवसाच्या सर्व आयती ($1)'], [/^All ayahs \((\d+)\)$/, 'सर्व आयती ($1)'], [/^(\d+) days left$/, '$1 दिवस शिल्लक'], [/^About (.+)$/, 'सुमारे $1']],
        ar: [[/^Day (\d+)$/, 'اليوم $1'], [/^Day (\d+) Exam$/, 'اختبار اليوم $1'], [/^Lvl (\d+) • (\d+) XP$/, 'المستوى $1 • $2 نقطة'], [/^Read (\d+) \/ (\d+) words$/, 'قُرئ $1 / $2 كلمة'], [/^All ayahs of this day \((\d+)\)$/, 'جميع آيات هذا اليوم ($1)'], [/^All ayahs \((\d+)\)$/, 'جميع الآيات ($1)'], [/^(\d+) days left$/, 'بقي $1 يومًا'], [/^About (.+)$/, 'حوالي $1']],
        fr: [[/^Day (\d+)$/, 'Jour $1'], [/^Day (\d+) Exam$/, 'Examen du jour $1'], [/^Lvl (\d+) • (\d+) XP$/, 'Niv. $1 • $2 XP'], [/^Read (\d+) \/ (\d+) words$/, '$1 / $2 mots lus'], [/^All ayahs of this day \((\d+)\)$/, 'Tous les versets du jour ($1)'], [/^All ayahs \((\d+)\)$/, 'Tous les versets ($1)'], [/^(\d+) days left$/, '$1 jours restants'], [/^About (.+)$/, 'Vers $1']],
        es: [[/^Day (\d+)$/, 'Día $1'], [/^Day (\d+) Exam$/, 'Examen del día $1'], [/^Lvl (\d+) • (\d+) XP$/, 'Niv. $1 • $2 XP'], [/^Read (\d+) \/ (\d+) words$/, '$1 / $2 palabras leídas'], [/^All ayahs of this day \((\d+)\)$/, 'Todas las aleyas del día ($1)'], [/^All ayahs \((\d+)\)$/, 'Todas las aleyas ($1)'], [/^(\d+) days left$/, 'Quedan $1 días'], [/^About (.+)$/, 'Sobre $1']]
    };

    /* neeche ki bar ke chhote label (badge ki tarah) — 8 zubaanein */
    var LB = {
        tasbeeh: ['تسبیح', 'Tasbeeh', 'तस्बीह', 'Tasbeeh', 'तस्बीह', 'تسبيح', 'Tasbih', 'Tasbih'],
        more: ['مزید', 'More', 'और', 'More', 'अधिक', 'المزيد', 'Plus', 'Más'],
        sabaq: ['سبق', 'Sabaq', 'सबक़', 'Lessons', 'धडे', 'الدروس', 'Leçons', 'Lecciones'],
        dua: ['دعائیں', 'Duaein', 'दुआएँ', 'Duas', 'दुआ', 'الأدعية', 'Invocations', 'Súplicas'],
        quran: ['قرآن', 'Quran', 'क़ुरआन', 'Quran', 'कुरआन', 'القرآن', 'Coran', 'Corán']
    };

    Object.keys(M).forEach(function (k) {
        var v = M[k];
        for (var i = 0; i < ORD.length; i++) {
            var s = v[i];
            if (!s || s === k) continue;                 // khali ya wahi asal jumla — kuch jodne ki zaroorat nahi
            var l = ORD[i];
            var x = X[l] || (X[l] = {});
            var d = x.dict || (x.dict = {});
            if (d[k] == null) d[k] = s;
        }
    });

    // bar/tiles ke label (data-lb) — 4 purani zubaan (u/hi/en/ro) + 4 nayi, sab ek jagah
    var LL = ['u', 'ro', 'hi', 'en', 'mr', 'ar', 'fr', 'es'];
    Object.keys(LB).forEach(function (k) {
        var v = LB[k];
        for (var i = 0; i < LL.length; i++) {
            if (!v[i]) continue;
            var l = LL[i];
            var x = X[l] || (X[l] = {});
            var lb = x.lb || (x.lb = {});
            if (lb[k] == null) lb[k] = v[i];
        }
    });

    /* number wale jumle (Day 1 / Lvl 1 • 0 XP …) — har zubaan ke apne pattern */
    Object.keys(P).forEach(function (l) {
        var x = X[l] || (X[l] = {});
        var pat = x.pat || (x.pat = []);
        var seen = {};
        for (var i = 0; i < pat.length; i++) { try { seen[String(pat[i][0])] = 1; } catch (e) {} }
        P[l].forEach(function (row) { if (!seen[String(row[0])]) pat.push(row); });
    });

    /* Qari ki download wali line (us din ki ayaat ki ginti badalti hai — $1) */
    var QRE = /^Qari Mishary Alafasy · is din ki (\d+) ayaat download karke rakh sakte hain \(net ke bina sunne ke liye\)$/;
    var QL = {
        u: 'قاری مشاری الفاسی · اس دن کی $1 آیات ڈاؤن لوڈ کر کے رکھ سکتے ہیں (بغیر انٹرنیٹ سننے کے لیے)',
        hi: 'क़ारी मिशारी अलफ़ासी · इस दिन की $1 आयतें डाउनलोड करके रख सकते हैं (बिना इंटरनेट सुनने के लिए)',
        mr: 'क़ारी मिशारी अलफासी · या दिवसाच्या $1 आयती डाउनलोड करून ठेवू शकता (इंटरनेटशिवाय ऐकण्यासाठी)',
        ar: 'القارئ مشاري العفاسي · يمكنك تنزيل آيات هذا اليوم ($1) للاستماع دون إنترنت',
        fr: 'Qari Mishary Alafasy · vous pouvez télécharger les $1 versets de ce jour (pour écouter hors ligne)',
        es: 'Qari Mishary Alafasy · puedes descargar las $1 aleyas de este día (para escuchar sin internet)'
    };
    Object.keys(QL).forEach(function (l) {
        var x = X[l] || (X[l] = {});
        var pat = x.pat || (x.pat = []);
        pat.push([QRE, QL[l]]);
    });
})();
