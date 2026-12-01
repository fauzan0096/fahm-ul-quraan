/* ==========================================================
   lang-more.js — app.js ke D (Roman -> [اردو, हिंदी, English]) aur LB ke jo jumle
   abhi tak tarjuma nahi thay, unka मराठी / العربية / Français / Español tarjuma.

   Ye file lang-extra.js ke BAAD load hoti hai (index.html) aur window.FQ_XLANG ke
   andar hi sirf `dict` aur `lb` mein naye jumle jodti hai — kuch bhi hataati nahi.
   Jo jumla pehle se maujood ho use chhua nahi jata (pehle wala hi rehta hai).

   Naya jumla jodna ho: neeche wale mr/ar/fr/es block mein ek line — aur app.js ke D
   mein [اردو, हिंदी, English] ki line. Bas.
   ========================================================== */
(function () {
  'use strict';
  var X = window.FQ_XLANG || (window.FQ_XLANG = {});

  /* dict = app.js ke D ki nayi entries (Roman jumla -> 4 zubaan) */
  var DICT = {
    mr: {
      'Lafz talash': 'शब्द शोध',
      '900 alfaz mein': '९०० शब्दांमध्ये',
      'Lafz ya matlab likhein': 'शब्द किंवा अर्थ लिहा',
      'Koi lafz nahi mila': 'कोणताही शब्द सापडला नाही',
      'Pehle 30 nateeje': 'पहिले ३० निकाल',
      'Galti batayein': 'चूक कळवा',
      'Roz ki yaad': 'रोजची आठवण',
      'Zubaan chunein': 'भाषा निवडा',
      'App ki zubaan — baad mein Settings se badal sakte hain': 'अ‍ॅपची भाषा — नंतर सेटिंग्जमधून बदलू शकता',
      'Band karein': 'बंद करा'
    },
    ar: {
      'Lafz talash': 'البحث عن كلمة',
      '900 alfaz mein': 'في ٩٠٠ كلمة',
      'Lafz ya matlab likhein': 'اكتب كلمة أو معنى',
      'Koi lafz nahi mila': 'لم تُوجد كلمة',
      'Pehle 30 nateeje': 'أول ٣٠ نتيجة',
      'Galti batayein': 'أبلغ عن خطأ',
      'Roz ki yaad': 'تذكير يومي',
      'Zubaan chunein': 'اختر اللغة',
      'App ki zubaan — baad mein Settings se badal sakte hain': 'لغة التطبيق — يمكنك تغييرها لاحقًا من الإعدادات',
      'Band karein': 'إغلاق'
    },
    fr: {
      'Lafz talash': 'Recherche de mot',
      '900 alfaz mein': 'dans 900 mots',
      'Lafz ya matlab likhein': 'Écrivez un mot ou un sens',
      'Koi lafz nahi mila': 'Aucun mot trouvé',
      'Pehle 30 nateeje': '30 premiers résultats',
      'Galti batayein': 'Signaler une erreur',
      'Roz ki yaad': 'Rappel quotidien',
      'Zubaan chunein': 'Choisissez la langue',
      'App ki zubaan — baad mein Settings se badal sakte hain': 'Langue de l’application — modifiable plus tard dans les réglages',
      'Band karein': 'Fermer'
    },
    es: {
      'Lafz talash': 'Buscar palabra',
      '900 alfaz mein': 'en 900 palabras',
      'Lafz ya matlab likhein': 'Escribe una palabra o significado',
      'Koi lafz nahi mila': 'No se encontró ninguna palabra',
      'Pehle 30 nateeje': 'Primeros 30 resultados',
      'Galti batayein': 'Informar de un error',
      'Roz ki yaad': 'Recordatorio diario',
      'Zubaan chunein': 'Elige el idioma',
      'App ki zubaan — baad mein Settings se badal sakte hain': 'Idioma de la app — puedes cambiarlo luego en los ajustes',
      'Band karein': 'Cerrar'
    }
  };

  var GATE = {
    mr: {
      '10 din ka learning checkpoint': '१० दिवसांचा अभ्यासाचा टप्पा',
      'Pehle 10 din ke sabaq mukammal karein': 'पहिल्या १० दिवसांचे धडे पूर्ण करा',
      '10 din mukammal! Checkpoint imtihan dein': '१० दिवस पूर्ण! टप्प्याची परीक्षा द्या',
      '20 sawal ka imtihan; 16/20 (80%) sahi par Games aur Inaam Ghar khulenge. Dobara koshish kar sakte hain.': '२० प्रश्नांच्या परीक्षेत १६/२० (८०%) बरोबर आल्यावर गेम्स आणि इनाम घर उघडेल. पुन्हा प्रयत्न करू शकता.',
      '10 din ka imtihan dein': '१० दिवसांची परीक्षा द्या',
      'Games aur Inaam Ghar exam pass hone tak band rahenge.': 'परीक्षा उत्तीर्ण होईपर्यंत गेम्स आणि इनाम घर बंद राहतील.',
      'Roz ke sabaq ke imtihan pass karke aage badhein.': 'दररोजच्या धड्यांची परीक्षा उत्तीर्ण होऊन पुढे जा.',
      'Aapka pakka muft digital tohfa: Ilm ka Musafir sticker.': 'तुमची निश्चित मोफत डिजिटल भेट: इल्म का मुसाफिर स्टिकर.',
      'Yeh tohfa sab ko muft milta hai — koi khareed, lottery ya random chance nahi.': 'ही भेट सर्वांना मोफत मिळते — खरेदी, लॉटरी किंवा नशिबाचा खेळ नाही.',
      'Inaam Ghar abhi band hai': 'इनाम घर सध्या बंद आहे',
      'Roz ke sabaq ke imtihan pass karke pehle 10 din mukammal karein. Uske baad checkpoint dein.': 'दररोजच्या धड्यांची परीक्षा उत्तीर्ण होऊन पहिले १० दिवस पूर्ण करा. मग टप्प्याची परीक्षा द्या.',
      'Games abhi lock hain': 'गेम्स सध्या बंद आहेत',
      'Games kholne se pehle pehle 10 din ka checkpoint pass karein.': 'गेम्स उघडण्यापूर्वी १० दिवसांचा टप्पा उत्तीर्ण करा.',
      'Sabaq par wapas': 'धड्यांकडे परत',
      'Mubarak! Aapne 10 din ka checkpoint pass kar liya.': 'अभिनंदन! तुम्ही १० दिवसांचा टप्पा उत्तीर्ण केला.',
      'Pass ke liye 16/20 sahi jawab chahiye. Dobara koshish karein.': 'उत्तीर्ण होण्यासाठी २० पैकी १६ उत्तरे बरोबर हवीत. पुन्हा प्रयत्न करा.',
      'Admin preview: progress ya tohfa save nahi hua.': 'अ‍ॅडमिन पूर्वदृश्य: प्रगती किंवा भेट जतन झाली नाही.'
    },
    ar: {
      '10 din ka learning checkpoint': 'مرحلة التعلّم للعشرة أيام',
      'Pehle 10 din ke sabaq mukammal karein': 'أكمل دروس الأيام العشرة الأولى',
      '10 din mukammal! Checkpoint imtihan dein': 'اكتملت الأيام العشرة! أدِّ اختبار المرحلة',
      '20 sawal ka imtihan; 16/20 (80%) sahi par Games aur Inaam Ghar khulenge. Dobara koshish kar sakte hain.': 'أجب إجابة صحيحة عن ١٦ من ٢٠ سؤالًا (٨٠٪) لفتح الألعاب وبيت الجوائز. يمكنك إعادة المحاولة.',
      '10 din ka imtihan dein': 'أدِّ اختبار الأيام العشرة',
      'Games aur Inaam Ghar exam pass hone tak band rahenge.': 'ستبقى الألعاب وبيت الجوائز مغلقين حتى اجتياز الاختبار.',
      'Roz ke sabaq ke imtihan pass karke aage badhein.': 'اجتز اختبارات الدروس اليومية للمتابعة.',
      'Aapka pakka muft digital tohfa: Ilm ka Musafir sticker.': 'هديتك الرقمية المجانية المضمونة: ملصق طالب العلم.',
      'Yeh tohfa sab ko muft milta hai — koi khareed, lottery ya random chance nahi.': 'هذه الهدية مجانية للجميع — لا شراء ولا يانصيب ولا حظ عشوائي.',
      'Inaam Ghar abhi band hai': 'بيت الجوائز مغلق الآن',
      'Roz ke sabaq ke imtihan pass karke pehle 10 din mukammal karein. Uske baad checkpoint dein.': 'اجتز اختبارات الدروس اليومية لإكمال الأيام العشرة الأولى، ثم أدِّ اختبار المرحلة.',
      'Games abhi lock hain': 'الألعاب مغلقة الآن',
      'Games kholne se pehle pehle 10 din ka checkpoint pass karein.': 'اجتز مرحلة الأيام العشرة لفتح الألعاب.',
      'Sabaq par wapas': 'العودة إلى الدروس',
      'Mubarak! Aapne 10 din ka checkpoint pass kar liya.': 'مبارك! اجتزت مرحلة الأيام العشرة.',
      'Pass ke liye 16/20 sahi jawab chahiye. Dobara koshish karein.': 'يلزم ١٦ إجابة صحيحة من ٢٠ لاجتياز الاختبار. حاول مرة أخرى.',
      'Admin preview: progress ya tohfa save nahi hua.': 'معاينة المدير: لم يُحفظ التقدم أو الهدية.'
    },
    fr: {
      '10 din ka learning checkpoint': 'Étape de progression de 10 jours',
      'Pehle 10 din ke sabaq mukammal karein': 'Terminez les leçons des 10 premiers jours',
      '10 din mukammal! Checkpoint imtihan dein': '10 jours terminés ! Passez l’évaluation',
      '20 sawal ka imtihan; 16/20 (80%) sahi par Games aur Inaam Ghar khulenge. Dobara koshish kar sakte hain.': 'Répondez correctement à 16 questions sur 20 (80 %) pour débloquer les jeux et Inaam Ghar. Vous pouvez réessayer.',
      '10 din ka imtihan dein': 'Passer l’évaluation des 10 jours',
      'Games aur Inaam Ghar exam pass hone tak band rahenge.': 'Les jeux et Inaam Ghar restent verrouillés jusqu’à la réussite.',
      'Roz ke sabaq ke imtihan pass karke aage badhein.': 'Réussissez les examens quotidiens pour continuer.',
      'Aapka pakka muft digital tohfa: Ilm ka Musafir sticker.': 'Votre cadeau numérique gratuit garanti : l’autocollant « Voyageur du savoir ».',
      'Yeh tohfa sab ko muft milta hai — koi khareed, lottery ya random chance nahi.': 'Ce cadeau est gratuit pour tous : aucun achat, loterie ou tirage au sort.',
      'Inaam Ghar abhi band hai': 'Inaam Ghar est actuellement verrouillé',
      'Roz ke sabaq ke imtihan pass karke pehle 10 din mukammal karein. Uske baad checkpoint dein.': 'Réussissez les examens quotidiens pour terminer les 10 premiers jours, puis passez l’évaluation.',
      'Games abhi lock hain': 'Les jeux sont verrouillés',
      'Games kholne se pehle pehle 10 din ka checkpoint pass karein.': 'Réussissez l’évaluation des 10 jours pour débloquer les jeux.',
      'Sabaq par wapas': 'Retour aux leçons',
      'Mubarak! Aapne 10 din ka checkpoint pass kar liya.': 'Félicitations ! Vous avez réussi l’évaluation des 10 jours.',
      'Pass ke liye 16/20 sahi jawab chahiye. Dobara koshish karein.': 'Il faut 16 bonnes réponses sur 20 pour réussir. Réessayez.',
      'Admin preview: progress ya tohfa save nahi hua.': 'Aperçu admin : progression et cadeau non enregistrés.'
    },
    es: {
      '10 din ka learning checkpoint': 'Evaluación de aprendizaje de 10 días',
      'Pehle 10 din ke sabaq mukammal karein': 'Completa las lecciones de los primeros 10 días',
      '10 din mukammal! Checkpoint imtihan dein': '¡10 días completados! Haz la evaluación',
      '20 sawal ka imtihan; 16/20 (80%) sahi par Games aur Inaam Ghar khulenge. Dobara koshish kar sakte hain.': 'Responde correctamente 16 de 20 preguntas (80 %) para desbloquear Juegos e Inaam Ghar. Puedes volver a intentarlo.',
      '10 din ka imtihan dein': 'Hacer el examen de 10 días',
      'Games aur Inaam Ghar exam pass hone tak band rahenge.': 'Juegos e Inaam Ghar seguirán bloqueados hasta aprobar.',
      'Roz ke sabaq ke imtihan pass karke aage badhein.': 'Aprueba los exámenes diarios para continuar.',
      'Aapka pakka muft digital tohfa: Ilm ka Musafir sticker.': 'Tu regalo digital gratuito garantizado: la pegatina «Viajero del conocimiento».',
      'Yeh tohfa sab ko muft milta hai — koi khareed, lottery ya random chance nahi.': 'Este regalo es gratis para todos: sin compra, lotería ni azar.',
      'Inaam Ghar abhi band hai': 'Inaam Ghar está bloqueado por ahora',
      'Roz ke sabaq ke imtihan pass karke pehle 10 din mukammal karein. Uske baad checkpoint dein.': 'Aprueba los exámenes diarios para completar los primeros 10 días y luego haz la evaluación.',
      'Games abhi lock hain': 'Los juegos están bloqueados',
      'Games kholne se pehle pehle 10 din ka checkpoint pass karein.': 'Aprueba la evaluación de 10 días para desbloquear los juegos.',
      'Sabaq par wapas': 'Volver a las lecciones',
      'Mubarak! Aapne 10 din ka checkpoint pass kar liya.': '¡Enhorabuena! Has aprobado la evaluación de 10 días.',
      'Pass ke liye 16/20 sahi jawab chahiye. Dobara koshish karein.': 'Necesitas 16 respuestas correctas de 20 para aprobar. Inténtalo de nuevo.',
      'Admin preview: progress ya tohfa save nahi hua.': 'Vista previa de administrador: no se guardó el progreso ni el regalo.'
    }
  };
  Object.keys(GATE).forEach(function (v) {
    Object.keys(GATE[v]).forEach(function (k) { DICT[v][k] = GATE[v][k]; });
  });

  /* lb = app.js ki LB list ke naye labels */
  var LB = {
    mr: { zubaan: 'भाषा बदला', install: 'अ‍ॅप इन्स्टॉल करा', moretools: 'आणखी साधने पहा ▾', about: 'अ‍ॅपबद्दल' },
    ar: { zubaan: 'تغيير اللغة', install: 'ثبّت التطبيق', moretools: 'المزيد من الأدوات ▾', about: 'عن التطبيق' },
    fr: { zubaan: 'Changer de langue', install: 'Installer l’application', moretools: 'Plus d’outils ▾', about: 'À propos' },
    es: { zubaan: 'Cambiar idioma', install: 'Instalar la app', moretools: 'Más herramientas ▾', about: 'Acerca de' }
  };

  Object.keys(DICT).forEach(function (v) {
    var x = X[v] || (X[v] = {});
    var d = x.dict || (x.dict = {});
    Object.keys(DICT[v]).forEach(function (k) { if (d[k] == null) d[k] = DICT[v][k]; });
    var l = x.lb || (x.lb = {});
    Object.keys(LB[v] || {}).forEach(function (k) { if (l[k] == null) l[k] = LB[v][k]; });
  });
})();
