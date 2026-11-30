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
