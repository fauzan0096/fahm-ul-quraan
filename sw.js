// ==========================================
// SERVICE WORKER — Auto Update Version
// v96: OFFLINE PAKKA — install ab poora ~9MB nahi utaarta (pehle SW 'installing' mein atka rehta tha, kabhi
//      active nahi hota tha, is liye offline kuch bhi nahi chalta tha). Ab install sirf bunyaadi shell
//      (index/app/tools/sounds/icons/theme/manifest) cache karta hai, baaki files PICHHE SE bharti hain
//      (activate + page ka message + sync). Purane cache ki files naye version mein copy hoti hain, is liye
//      version badalne par 9MB dobara download nahi hota. Fetch mein kabhi respondWith(undefined) nahi —
//      offline navigation par index.html (kisi bhi cache se) ya saaf "internet chahiye" page milta hai.
// v95: MERGE — v94 + Dua/Arkan/Games ki ilmi aur imla ki islaah (ek hi mauqif, tootay alfaz theek, Arabic quotes sahi)
// v94: Theme naam 4 zubaan; Qibla+Ramadan tile ek jaisa; Quran Patla/Mota 4 zubaan; ruku page ki taraf (taaq page = right, juft = left)
// v93: Shop themes designer backgrounds: Samundar (lehrein), Gulaab (rosette), Amethyst (chaand-taare), Zamurrud (khatam geometry), Lavender (lattice), Registan (dunes), Sky Blue (badal); Kaaba + Shab-e-Qadr waise hi
// v92: Quran page (padhna) mein alfaz ka Patla/Mota option (6 darje, yaad rehta hai)
// v91: Shop themes naye (9): Sky Blue, Kaaba (Kaala-Sunehra), Shab-e-Qadr waise hi; baaki naye rang; Home par Qibla + Ramadan ek hi line mein, upar ke 9 buttons pehle jaise
// v90: Namaz ke baad tasbih 33·33·34 (Arkan fazail, 4 zubaan); Quran page se naqshi side-patti hata kar saaf Indo-Pak jaisa frame + ruku ع kinare par; Qibla Finder home ke quick-nav aur Quran header se; Home par Ramadan counter (ramadan.js tools.js ke andar)
// v89 (kalima): Arkan — Chautha Kalima ab wahi jo Fajr ke baad ki hadees (Tirmidhi 3474) mein hai (lamba badhaya hua nahi); aakhir mein namaz ke baad 33·33·34 (Muslim 596) aur 100 poora karne ki riwayat (Muslim 597); Arkan pages ka install popup bhi 4 zubaan mein
// v89: MERGE — v88 (aap ki line: Games 4-zubaan, Ramadan counter, Arkan/course fixes) + Qibla Finder (meri line)
// v83: v82 + Games page 4 zubaanon mein (games-lang.js: KBC, Sahaba, Memory, Emoji, Bazm)
// Qibla (pehle v83): Qibla Finder (home par card + sheet): Kaaba ka zaavia, compass (Android/iPhone), GPS ya haath se coordinates — poora offline, 4 zubaan mein (tools.js, icons.js, index.html)
// v82: MERGE — v81 (v72–v78 ke saare features + har page ke title/icon/date 4 zubaan mein) + v79 ka Seerat (Din 1–34: islahat, hawale, 4-zubaan tarjuma)
// Seerat ki alag line (pehle v72–v79 ke naam se) — seerat.js:
// Seerat-line v79: Seerat Din 20-34 ki islahat + 4-zubaan (Urdu/Roman/Hindi/English) mukammal tarjuma, hawale aur ikhtilaf ke saath
// Seerat-line v78: Seerat Din 19-20 ka 4-zubaan tarjuma + Urdu islahat
// Seerat-line v77: Seerat Din 16-18 ka 4-zubaan tarjuma + Urdu islahat
// Seerat-line v76: Seerat Din 13-15 ka 4-zubaan tarjuma + Urdu islahat
// Seerat-line v75: Seerat Din 10-12 ka 4-zubaan tarjuma + Urdu islahat
// Seerat-line v74: Seerat Din 7-9 ka 4-zubaan tarjuma + Urdu islahat
// Seerat-line v73: Seerat Din 4-6 ka 4-zubaan tarjuma + Urdu islahat
// Seerat-line v72: Seerat Din 1-3 ka mukammal 4-zubaan tarjuma + Urdu islahat (naqid ki nazar se); baaqi din ek ek karke
// v80: har page ke title/icon/tab/button/label/placeholder 4 zubaan mein (app.js: auto-translate engine, ek dictionary D) + Quran aur Games page par language button
// v79: icon ke labels (home tiles, neeche ki bar, menu, shop, page titles) aur Arabi/English tareekh ab 4 zubaanon mein (اردو / Roman / हिंदी / English) — app.js (QSLang.t, data-lb) + tools.js (hijri)
// v75: Arkan pages — ikhtilafi masail hata kar muttafiq/jumhur ka qaul; har 50 lafz ke baad 20 sawal ka exam; course ki 7 misalon ki islah
// v74: exam — jawab chunte waqt awaaz band (sahi/galat ka pata na chale), Submit par seedha dashboard + natija wahin, double-submit se din do baar nahi badhta
// v73: streak fix — roz app kholne par badhti hai (pehle kabhi likhi hi nahi jaati thi)
// v72: audit-fix — chhote phone par header (title kat'na/Home button), games header, Arkan header safe-area, install popup RTL, SVG icons (Asma, Nahw-Sarf, Shop, Namaz), azan tile, naye manifest screenshots
// v71: teeno course (Seerat, Nahw-Sarf, Arkan) ab sab ke liye khule; naya icon set (icons.js) — Home tiles, neeche ki bar, header; sab zip merge (course.js ayat Day 1-80, Seerat 4 zubaan, Nahw-Sarf 4 zubaan, Arkan 4 zubaan + design-fix)
// v70: Arkan-e-Islam 4 zubaanon mein (Urdu / Roman / Hindi / English) — arkan-lang.js, har jagah (matn, refs, calculator, buttons)
// v69: Arkan pages mein tabs (dua ki tarah, ek waqt mein ek hissa — scroll atakna band), pichla/agla button, naya design
// v68: dono zip merge — Arkan-e-Islam (root par) + Seerat mein Shamail (din 31-34, sirf sahih ahadith, Albani ke hukm ke saath)
// v67: Arkan-e-Islam ab root par (arkan.html, arkan-kalima.html ...) — folder upload mein 404 deta tha; SW ab cache-first + background refresh (click par foran khule), sab pages precache
// v66 (purana, folder): arkan-islam/ folder (Kalima, Namaz, Zakat, Roza, Hajj) — filhaal sirf admin, precache nahi (visit par network-first cache hota hai)
// v65: Seerat ka button Nahw-Sarf ki tarah top link bar mein (sirf admin)
// v64: seerat.js (Seerat 30 din, sirf Admin, tap par load — precache nahi) + tools.js mein Arabi (Hijri) tareekh — sunnat.js aur Ruqya Shariah ke saath merge
// v63: Ruqya Shariah category (dua.html, 19 mustanad entries) + dua.js translations — sunnat.js wale v62 ke saath merge
// v62: sunnat.js — 'Aaj ki Ayat' ke saath 'Aaj ki Sunnat' (Riyadh-us-Saliheen, Shamela se)
// v61: arabic-grammar.html (Nahw-Sarf 30 din ka course) — filhaal sirf admin ko dikhta hai
// v60: Day 41 ka doosra 'أَتَى' (Ata kiya) hata kar 'كَفَى' (Kaafi hua) — ab har lafz sirf ek din mein
// v59: nayi nature-ambience.mp3 (3 min) games mein; games.html ka <source type> theek (audio/mpeg); purani 2-min cache wali mp3 refresh hoti hai
// v57: iPhone ke liye apple-touch-icon.png (180x180); ?reset=1 install popup ke flags bhi saaf karta hai
// v56: SAB FILES EK HI JAGAH (koi folder nahi) — upload mein kuch chhootta nahi; saare paths root par
// v55 (login fix): boot guard (file na mile to wajah dikhaye, ?reset=1 se cache saaf), password bade/chhote harf + storage error handle
// v54: Files folders mein:  (app, tools, sounds, course, dua), ,  — root par sirf pages + sw.js + manifest
// v53 (rotate on: orientation any): manifest poora (screenshots, icon sizes, display_override, launch_handler, shortcuts); purana Al-Quran Al-Karim icon wapas
// v52: dono zip mix (language system + tasbeeh); PWABuilder: Background Sync, Periodic Sync, Push Notifications handlers; lang.js, duaTr.js
// v51: tasbeeh.js (misbaha tile azan/yaad ke saath), terms.html, kill.html cache, native azan ka purana lock code saaf
// v50: dono zip mile (Quran/themes/backup + profile delete, admin, Kitab wa Sunnat, muttafaq sawal, azan/lock hata); menu order Quran > Sabaq > Games > Tajweed
// v49: Quran page mein course ke saare alfaz alag rang mein (tap par matlab)
// v48: nasheed.mp3 hata kar original nature-ambience.mp3 (hawa + paani + parinde, code se bani)
// v47: quran.html (Indo-Pak Quran, Junagarhi tarjuma, Ibn Kathir tafseer, audio) + fq-quran-v1 cache
// v46: themes.js (kharidi theme har page par + 3 naye special themes), Bazm-e-Fahm games.html ke andar
// v45: backup.js (Backup/Restore), offline audio (azan + nasheed, range support), offline Google Fonts, privacy.html cache
// v44: Bazm-e-Fahm game games page mein jora (bazm.html)
// v43: app ka naam badal kar QuranPath (فهم القرآن)
// v42: certificate — jhoota 'Sanad ki jaanch' hata, 'Completion Certificate' naam, disclaimer
// v41: onboarding.js (welcome slides, sirf pehli baar); games se Shab-e-Barat/Miraj ke sawal hataye
// v40: ui.js + install.js + progress.js ek file (app.js) mein; QSSFX sounds.js mein
// v39: speech.js + qari.js + games-audio.js ek file (sounds.js) mein
// v38: Roz marra ki 26 duaein (Hisnul Muslim), namaz.js dua aur asma pages mein
// v37: Tajweed ke 38 qawaid (18 naye), iPhone status bar ka dhundhla hissa theek
// v36: ayat Day 1-50 (lafz 1-500) poore
// v35: ayat Day 1-30 + 41-57 (dono versions mila diye)
// v34: Naya dashboard (maqsad > shortcuts > namaz/yaad > ayat > safar > sabaq), nasheed har game mein, Silver/Gold exam mein anbiya ke naam nahi
// v33: Namaz panel back-gesture, azan calendar (1 din se 1 saal), chhote namaz/yaad cards
// v32: Android app ke liye namaz.js bridge (azan app band hone par bhi)
// v31: Mahine ka hisaab (5 boxes, 2 mahine ka data), azan ki awaaz (3 mp3)
// v30: Shop mein 16 stickers (hamesha ke liye, naam ke baazu mein), theme dobara lagana, namaz.js (azan lock + roz ki namaz)
// v29: naam ka font Playfair Display + Aref Ruqaa
// v28: app ke naam ka naya design (Reem Kufi)
// v27: Kamzor lafz revision, roz ki yaad-dehani (.ics), Sanad No. + jaanch
// v26: 92 padav ka safar (Silver beech mein, Gold aakhir mein), Qari sirf ayat par, ek language button, naya naam-font, ayat offline download
// v25: Day 11-20 (lafz 101-200) ki ayat + har ayat par Mishary ki mp3 ⬇ Download button
// v24: Day 1-10 ke har lafz ke saath Quran ki ayat (wordAyat.js), lafz highlight + hawala + Qari Mishary
// v23: Silver (500 lafz) aur Final (900 lafz) milestone exam, 80% pass, Day 51+ lock
// v22: Qari ki awaaz har Quran ke hisse par (multi-ayat, teeno Qul, Ayatul Kursi) + dua mein Favourites — cache badalna zaroori hai
// (v21: naya login (pura naam + multi-user profiles) aur certificate naam fix)
// NOTE: sirf Cache Storage badalta hai, users ki history (localStorage) ko koi asar nahi
// v97: AAJ KI AYAT + SUNNAT — ab 60 ayat aur 60 sunnat (pehle 27/26). Naye 34 ayat (Juz Amma aur mashhoor
//      ayaat) aur naye 34 sunnat sirf sahih/hasan riwayatein: Bukhari, Muslim, ya Tirmidhi/Abu Dawud jinhein
//      Albani (rah) ne sahih/hasan kaha. Sunne/share ka wohi purana tareeqa hai.
// v98: Aaj ki Ayat ek hi list se — index.html ka "Aaj ki Ayat + Sunnat" card pehle apni alag 7 ayat ki list
//      dikhata tha (har hafte wahi ghoomti thi). Ab woh bhi app.js ka DAILY_AYAT (60 ayat) use karta hai,
//      is liye roz nayi ayat + nayi sunnat aati hai aur dashboard ke card se match karti hai.
// v99: Aaj ki Ayat + Sunnat ka 4-zubaan tarjuma (daily-lang.js) — app ka ek hi language button
//      (اردو / Roman / हिंदी / English) ab in dono ka tarjuma bhi badalta hai (pehle sirf heading badalti thi).
//      daily-lang.js core shell mein hai, is liye offline bhi chalta hai.
// v106: ARKAN-E-ISLAM — naya arkan-extra.js: Kalima ka poora page (kalmay, iman-e-mufassal, sharaa'it,
//       fazail) मराठी / العربية / Français / Español mein. arkan-lang.js pehle wahan dekhta hai, warna
//       English. Nayi zubaan par arkan-i18n.js ka hash-engine band rehta hai (warna Urdu par gir jata).
// v107: ARKAN hub page (arkan.html) bhi मराठी / العربية / Français / Español mein — paanch stambh ke cards,
//       unke bhaag, aur "Islam/Iman/Ihsan" ka hissa (arkan-extra.js, id 690-716 + 177/254/593/466/14).
// v108: ARKAN — NAMAZ ka poora page (arkan-namaz.html) मराठी / العربية / Français / Español mein: ahemiyat,
//       auqaat, rika'at, sharaa'it, wuzu, tareeqa (ek rik'at), arkaan, sunnatein, sajda-e-sahw, mubtilat,
//       jamaat/jumma, doosri namazein aur musafir ki namaz (arkan-extra.js, id 240-454 + 26/27/53/58/9001).
// v109: ARKAN — ZAKAT ka poora page (arkan-zakat.html) मराठी / العربية / Français / Español mein: ahmiyat,
//       sharaa'it, nisab, calculator ke saare labels aur uske nateeje (ARKAN_Z), 8 masarif aur sadqa-e-fitr.
// v110: ARKAN — ROZA ka poora page (arkan-roza.html) मराठी / العربية / Français / Español mein: ahmiyat,
//       ramazan ke roze, sehri/iftar, mufattirat, qaza-o-kafara, rukhsat, nafl roze, Lailatul-Qadr,
//       e'tikaf aur aadaab (arkan-extra.js, id 455-585 + 129).
// v111: ARKAN MUKAMMAL — HAJJ o UMRAH ka poora page (arkan-hajj.html) bhi मराठी / العربية / Français /
//       Español mein: ahmiyat, sharaa'it, teen aqsaam, arkaan, wajibat, ihram/talbiyah, mahzurat,
//       miqat, umrah, tawaf aur hajj ke din. Ab paanchon Arkan pages (hub, Kalima, Namaz, Zakat, Roza,
//       Hajj) chaar nayi zubaanoN mein poore hain.
// v112: ARKAN — arkan.js ke chhote labels (✅ Read / ☐ Mark this section as read / progress / pichla-agla /
//       wapas / theme) aur hero ki "Aap ki pesh raft" line bhi nayi 4 zubaanoN mein (ARKAN_UI).
// v130: NAHW-SARF — naya grammar-lang.js: 30 din ke unwan aur maqsad मराठी / العربية / Français /
//       Español mein (baaqi matn English par girta hai, Urdu par nahi).
// v131: GAMES — naya games-extra.js: Games page ke saare button/label/jumle (Maratib-e-Ilm, Sahaba,
//       Memory, Emoji, Bazm-e-Fahm, natije, alert) aur Memory ke card ke matlab मराठी / العربية /
//       Français / Español mein; Ar/Emoji/Tajweed/Asma/dua ke deeni notice (data-lbh) bhi 4 nayi
//       zubaanoN mein. Games ka purana bug bhi theek: Maratib-e-Ilm ki day-list mein poore 30 din
//       dikhte hain (khule din chune ja sakte hain, baaki 🔒) — pehle sirf khule din hi list mein
//       aate the, is liye "sirf 3 din ka course" lagta tha; aur Bazm-e-Fahm ke lafz ab har baar
//       taza progress se bante hain (admin ko poora course, pehle hamesha 3 din hi rehta tha).
// v132: GAMES MUKAMMAL — sawal/jawab/kahaniyan bhi nayi 4 zubaanoN mein: games-tr.js (naam, jagah,
//       surah, mahina, aam jawab), games-tr-kbc.js (Maratib-e-Ilm ke 30 din × 10 sawal),
//       games-tr-sahaba.js (Sahaba ke sawal aur naam), games-tr-stories.js (50 sahabi ki kahani) aur
//       games-tr-emoji.js (Emoji quiz). Ab Games page par kuch bhi untranslated nahi — jo lafz
//       kisi file mein na ho wahan English (kabhi khaali/undefined nahi).
// v133: GAMES — nasheed ke paigham (file na mile / phone ne block kiya) aur "⏹ Roko" pill bhi nayi
//       4 zubaanoN mein (games-extra.js ka naya FQX; purani 4 par bilkul wahi Roman matn).
// v134: GAMES — namaz ke auqaat ke chhote jawab (Fajr / Zuhr / Asr / Maghrib / Isha) aur "Yusuf"
//       bhi 4 nayi zubaanoN mein (ye alag options ke tor par KBC aur Emoji mein aate hain).
// v135: ZUBAAN KI CHHOTI CHHOTI JAGAH — naye tools-lang.js (Tasbeeh, Namaz ka Hisaab, Qibla
//       Finder) aur ui-extra.js (install popup, backup, exam, admin, certificate, onboarding,
//       Quran page, namaz ke mahine/din). app.js ke engine mein naya `pat` (number/naam wale
//       jumle nayi zubaanoN ke liye). course-lang.js ab harkaat ke bagair bhi lafz milaata hai,
//       is liye koi lafz English par nahi girta. quran.html ke lafz-tip mein bhi chuni hui
//       zubaan ka matlab dikhta hai (pehle hamesha Urdu).
// v136: ARABI SHARH — naya course-ar-sharh.js: course ke un lafzon ki chhoti Arabi sharh
//       jinka "matlab" pehle khud lafz hi tha (jaise بعوضة : بعوضة). Aam roz-marra ke
//       alfaz (يوم، كتاب، ماء، شمس …) yahan nahi — unka matlab wazeh hai. course-lang.js
//       ka apply() ye sharh u_ar aur (zaroorat ho to) t_ar mein daal deta hai. Arabi lafz
//       khud kabhi nahi badalta. Baqi 3 nayi zubaanein (mr/fr/es) par koi asar nahi.
// v137: ARABI MATLAB KA LOOK — index.html mein `html[data-mlang="ar"]` ka style: lafz ka matlab
//       ab Amiri (Naskh) font mein RTL dikhta hai (pehle LTR + Figtree tha, jo Arabi ke liye
//       ghalat hai). Marathi/Hindi ke liye Devanagari font. Mashq ki line bhi Arabi mein RTL.
// v138: PURANA VERSION HATAO — do badi islaahein:
//   1) activate par purane cache se **code (html/js/css/json) COPY NAHI hota** — pehle copy hota tha
//      aur fillRest sirf "jo cache mein nahi" wo download karta tha, is liye purana games.html /
//      app.js hafton tak chalta rehta tha (isi wajah se Maratib-e-Ilm "sirf 3 din" dikhata rehta).
//   2) page (HTML) ab **NET PEHLE** (2.5s timeout), net na ho to cache se. Pehle cache-first tha.
//      JS/CSS pehle jaisa: cache se foran + peeche se taaza. Offline bilkul pehle jaisa chalta hai.
//   Bhaari cheezein (tasveerein, fonts, mp3) phir bhi purane cache se copy hoti hain — dobara download nahi.
// v139: MARATIB-E-ILM MUKAMMAL TAREEQE SE — "KBC / kaun banega crorepati" jaisa andaz (inaam ki
//       seedhi, safe darje, 50:50, hazireen ki raay, saathi se mashwara, ustad se rujoo, sawal
//       tabdeel, "pakka jawab?" aur stars) poora hata diya. Ab ye ek SADA QUIZ hai: 30 din × 10
//       sawal, aasani se mushkil ki taraf, sahi = agla sawal, galat = din dobara, 6/10 = din mukammal
//       aur agla din khulta hai. Andar ke naam bhi badal diye (kbc* -> mrt*), file ka naam
//       games-tr-kbc.js -> games-tr-maratib.js. Purani progress (…_kbcUnlockedDay) ek baar
//       apne aap nayi key mein chali jati hai, is liye kisi ka din dobara kholna nahi padta.
// v140: HAWALA — Games ke har sawal ka jawab ab uski kitab/ayat ke saath aata hai
//       (games-refs.js: 300 Maratib-e-Ilm + 50 Sahaba sawal). Jawab dene par hawala foran
//       dikhta hai, aur din ke aakhir mein "Havala" kholkar poore din ka hisab mil jata hai.
//       Jis sawal ki koi kitabi sanad nahi, uska hawala khaali — jhoothi sanad nahi di jati.
//       Nahw-Sarf ke 30 dinon par bhi ab hawala (arabic-grammar.html: Ajrumiyya, Qatr al-Nada,
//       al-Maqsud fi al-Sarf). Sunnat ke 3 hawale Sahih Bukhari/Muslim ke asl number se mila kar
//       durust kiye (6313, 1239; Muslim 2165 hata kar 2593) — jhooti sanad kabhi nahi.
// v141: Chhoti ghaltiyan theek — manifest mein app ka tafseeli paigham ab 8 zubaanein aur
//       138 duaein batata hai (pehle 4 zubaan / 119 likha tha), tools.js ke header mein purana
//       naam "namaz.js" ki jagah "tools.js". Koi content nahi badla.
// v142: NAAM BADLA — app ka naam ab **QuranPath** hai (pehle Fahm-ul-Quran, jo Play par pehle se
//       ek mashhoor tafseer app ka naam hai). Har page ka title, header, login screen, share
//       text, certificate, calendar, manifest (name/short_name), AndroidManifest ka label aur
//       Android package (com.quraanustad.app -> com.samajh.app) badal diya. "Bazm-e-Fahm"
//       (game ka naam) waisa hi hai. GitHub Pages ka purana link (…/fahm-ul-quraan/) wahi hai.
// v143: NAAM "Samajh" SE **QuranPath** — duniya bhar mein samajh aane wala naam. Sanad par
//       "Founder, QuranPath" (koi zaati naam nahi). Android package -> com.quranpath.app.
//       Login ka misaal naam (jo maalik ka zaati naam tha) hata kar aam misaal rakh diya.
//       Purani backup files (Fahm-ul-Quran aur Samajh dono) ab bhi restore hoti hain.
//       index.html ka APP_LINK ab asli chalta hua site pata (share/calendar sahi jagah khulta hai).
// v144: ADMIN PASSWORD code mein seedha nahi — char-codes se banta hai (password wahi purana).
//       Guest password saaf hi hai (sab ko dena hai). Login ka tareeqa bilkul waisa hi chalta hai.
// v145: AAM USER KE LIYE PASSWORD HATA DIYA — password khaali chhod kar sirf naam se login, aur
//       sanad (certificate) mil jati hai. Admin sirf password daal kar andar aata hai; purana
//       guest password bhi chalta rahega. Naya placeholder sab 8 zubaanoN mein.
// v146: SAFAAI — purane 5 chhote Arkan pages (kalima/namaz/zakat/roza/hajj) hata diye, unki
//       jagah arkan-*.html hai; PWA install ki tasveerein ab offline cache mein bhi hain.
//       Lambi zubaan (Français/Español) ke lambe lafz card se bahar na jayein (theme.css).
// v147: User menu mein "✉️ Galti batayein" — seedha email khulta hai (kaunsa lafz/dua/safha),
//       taake aalim ki tasdeeq aur user ki islah aap tak pahunch sake. 8 zubaanoN mein.
// v148: NAHW-SARF KA SABAQ nayi 4 zubaanoN mein — nayi file grammar-body-lang.js.
//       Us mein jitne din hain (abhi 1–5), un dinon ka poora matn (sections, keyFacts,
//       reflection) us zubaan mein aata hai; baqi din English par chalte hain, kuch tootta nahi.
// v149: NAHW-SARF ke SAARE 30 din (15 Sarf + 15 Nahw) mr/ar/fr/es mein mukammal.
//       Ab in 4 zubaanoN par Nahw-Sarf page par koi sabaq English mein nahi rehta
//       (sirf imtihan ke sawal English mein hain — unke jawab number se jude hain).
// v150: NAHW-SARF ka IMTIHAN bhi ab mr/ar/fr/es mein — 30 din × 3 sawal, har sawal ki
//       apni jawab-kunji (correct) ke saath. Nayi zubaan ka imtihan ho to uski kunji
//       chalti hai (CA()), warna purani — is liye sahi jawab kabhi galat nahi hota.
//       Yaani Nahw-Sarf ka poora safha in 4 zubaanoN mein mukammal hai.
// v152: 8 KAAM — (1) CI workflow theek: secrets ko `if:` mein seedha use karna GitHub mana karta hai,
//       is liye Android build kabhi shuru hi nahi hoti thi. (2) LAFZ TALASH: home par search box —
//       Arabi, Roman, Urdu/Hindi/English matlab se 900 alfaz mein; nateeja tap karke wo din khulta hai.
//       (3) DOHRAI (revision): galat hue lafz 3 din baad home par "Aaj ki dohrai" card mein aate hain.
//       (4) PEHLE 3 DIN: home par sirf sabaq + ayat; baaqi tools "Aur tools dikhayein" se ya Day 4 par.
//       (5) SHARE: 📤 share button lafz ke card par; findWord() maujood nahi tha to share kaam nahi karta tha.
//       (6) ROZ KI YAAD: calendar ka link #aaj par — tap karne par seedha aaj ka sabaq khulta hai.
//       (7) ARKAN: zubaan ka button ka tooltip (title) bhi chuni hui zubaan mein.
//       (8) PRIVACY: section numbering theek (9 do dafa tha, ab 10). Calendar ka UID bhi @quranpath.
// v154: ARABI SHARH MAKTABA SHAMELA SE MILAI GAYI — apni library ki kitabon se
//       «المفردات في غريب القرآن» (الراغب الأصفهاني، ت ٥٠٢هـ)، «غريب القرآن» (ابن قتيبة)،
//       «غريب القرآن/نزهة القلوب» (السجستاني)، «السراج في بيان غريب القرآن» (الخضيري).
//       22 lafz ki wazahat asal kitab ke apne alfaaz se theek ki gayi (أرض، بحر، نهر، شمس،
//       سحاب، برق، رعد، ثمر، شجر، عنب، تين، أمّ، رجال، ذرية، قبيلة، كفر، شرك، إثم، خطيئة،
//       إمام، أمة، aur purani خوف/صبر bhi). Jahan wazahat asal kitab se li gayi wahan
//       matlab ke saath kitab ka naam bhi likha hai (jaise "(المفردات)").
// v155: ANDROID PAR INSTALL THEEK — app.js ke install module mein shuru hi mein `return` tha,
//       is liye jis phone par kabhi qsInstalled flag set ho gaya us par beforeinstallprompt
//       kabhi pakda nahi jata tha aur "App install karein" button kuch nahi karta tha
//       (window.FQInstall banta hi nahi tha). Ab module hamesha chalta hai. Saath hi:
//       (1) Chrome/Samsung Internet ke ilawa (UC, Opera Mini, Firefox) par saaf paigham +
//       "Chrome mein kholein"; (2) asli prompt na aaye to Chrome ke ⋮ menu ka 3-step tareeqa
//       aur "Phir se check karein" button; (3) stand-alone app ke andar "pehle se install hai".
// v156: COURSE ME DUPLICATE LAFZ KHATAM — jo lafz do baar aa rahe thay (يوم/يومِ، صراط/الصراط،
//       الله/اللهَ، غفور/غفورٌ، سميع/سميعٌ، العليّ/العليُّ، الحيّ/حيّ، الناس/ناس، حمد/الحمدُ،
//       الرسول/رسول، واغفر/اغفر، وأطيعوا/أطيعوا، واذكروا/اذكروا، حافظ/الحفيظ) un mein se ek
//       rakha aur khali jagah par 14 naye lafz aa gaye jo poore course mein nahi thay:
//       نعمة، خير، كثير، قليل، قريب، جميل، حكمة، أمة، فتنة، قدر، عزم، أثر، ميراث، عصر —
//       inka tarjuma 8 zubaanoN mein (course.js + course-lang.js). Total 900 lafz hi hain.
// v157: TAARUF (welcome slides) WAPAS — flag pehle device ka tha ('qsOnboarded_v1'), is liye ek
//       baar dekhne ke baad naya user / naya install par bhi nahi aata tha (Chrome PWA ka data
//       uninstall par nahi mitata). Ab har profile ka apna flag hai + user menu mein "App ke
//       baare mein" se kabhi bhi khul sakta hai + ?reset=1 se saaf hota hai. Slides aur unke
//       button (Skip/Agla/Shuru) ab 8 zubaanoN mein. Saath hi ?langcheck=1 — jo jumla tarjuma
//       nahi hua wo fehrist ki shakl mein dikh jata hai.
// v159: SURAH KE HISAAB SE TARTEEB — v156 mein jo 14 naye lafz (نعمة، خير، كثير، قليل،
//       قريب، جميل، حكمة، أمة، فتنة، قدر، عزم، أثر، ميراث، عصر) puraane lafzon ke beech
//       aa gaye thay aur un ki ayat neeche nahi dikhti thi, ab wo apni surah/ayat ki jagah
//       par hain aur har ek ki ayat (wordAyat + ayatText) bhi maujood hai. Tarteeq khud
//       course.js ke aakhir mein banti hai, is liye aage jode naye din bhi sahi jagah lagen ge.
// v160: NEECHE KI BAR NAYA — sirf 5 tab: Quran · Sabaq · Duaein · Tasbeeh · More. Baaki sab
//       (Arkan, Seerat, 99 Naam, Nahw-Sarf, Tajweed, Qibla, Ramadan, namaz ke auqaat, roz ki yaad,
//       Inaam Ghar, Games, backup…) naye "More" tab mein — more.js. Wahan taleem ka taala hai:
//       pehle 10 din ke alfaz yaad karo, uske baad har kuch din me ek naya option khulta hai
//       (Day 11, 13, 15, 18, 21) aur ek baar "✨ Naya" dikhta hai. Roz marra wali cheezein
//       (namaz, qibla, tasbeeh, yaad, Ramadan, backup) hamesha khuli. Backup ki yaad ab ek
//       app-session mein bhi ek hi baar aati hai. Home ka purana quick-nav aur mini-row chhupa diya.
// v161: MORE — dabbe purane home tiles ki tarah (3-kolum grid), aur khulne ka nizam ek mahine
//       tak phaila: Games Day 10 · Inaam Ghar Day 13 · Seerat 16 · Arkan 19 · Nahw-Sarf 22 ·
//       Tajweed 25 · 99 Naam 28 (har 3 din me ek). Roz marra ke dabbe hamesha khule. Settings
//       ek alag parde mein: backup, install, zubaan, theme, certificate, app ke baare mein,
//       galti batayein, logout — aur admin ke liye Exam Panel, Admin Certificate Panel,
//       Profile delete, App/cache reset.
// v162: ZUBAAN KA MILA-JULA KHATAM — nayi file lang-all.js: UI ke jo jumle (English ya Roman)
//       kisi zubaan mein tarjuma nahi thay (Start, Open, Download, Share, Skip, Exam, Welcome…,
//       Today's Ayah + Sunnah, Adhan Times, Qibla Finder, Lessons, More, Settings, admin/certificate
//       ke sab label, user menu ke labels) — unke 8 zubaanoN ke tarjuma jod diye, aur "Day 1",
//       "Read 0 / 10 words", "Lvl 1 • 0 XP", "69 days left" jaise number wale jumle bhi.
//       Ye FQ_XLANG ke dict/pat mein milta hai, is liye app.js ka wahi purana engine chalta hai.
// v163: MORE FIX — more.js ke CSS mein ek single quote chhoot gayi thi (`line-height:1.25} +`),
//       is liye poori file parse hi nahi hoti thi aur "More" tab dabane par kuch nahi hota tha
//       (openMore nahi banta tha). Ab theek — cache v163 se nayi file jayegi.
// v164: PRO LOOK — More sheet ke dabbe ab app ke apne SVG icons (purane home tiles jaisa ek hi
//       style, theme ke rang), nav ke label 2 line mein (Español/Marathi par kata nahi), dua page ke
//       category pills ab sikurte nahi (flex:0 0 auto) — pehle ek doosre par chadh jate thay.
// v165: POLISH — neeche ki bar ke label (tiles) bhi 8 zubaanoN mein (tasbeeh/More/Sabaq/Duaein/
//       Quran), More ke section unwan ab emoji ki jagah app ke SVG icons, sheet ke unwan ke neeche
//       thodi jagah (Nastaliq ke lafz kate nahi), Zubaan ki line Latin "Hindi" (Devanagari squeeze na ho).
// v166: More sheet ke section unwan aur footer bhi chuni hui zubaan mein (SETTINGS / ADMIN PANEL /
//       "Backup, install, zubaan…" / footer ki do lines) — Roman mail na rahe.
// v167: ZUBAAN CHECK — jo 2 Roman jumle bache thay theek: checkpoint card ki "Pehle 10 din ke
//       sabaq mukammal karein." aur Qari ki download wali line ("…is din ki 8 ayaat download…")
//       — ab 8 zubaanoN mein. (Langcheck ki baqi fehrist jaan boojh kar Roman/Arabi hai: brand,
//       naam, A−/A+, lafz ki transliteration aur surah ki reference.)
const CACHE_NAME = 'quran-ustad-auto-v167';
// v151: ZUBAAN KI BAAQI GHALTIYAN — (1) Arkan pages ke HAWALE (صحیح بخاری ۸، سورۃ النساء ۴:۱۰۳)
//       ab mr/ar/fr/es par bhi theek: Arabi par asli Arabi imla (صحيح البخاري، سورة النساء) aur
//       Arabi arqam, Marathi par Devanagari, French/Spanish par "Sourate"/"Sura" — pehle sab
//       English ("Sahih Bukhari, Surah") dikhta tha. (2) Arkan pages par mr/fr/es ka LTR layout:
//       bullets, patti ka kinara, table ka pehla column, pichla/agla aur wapas ka teer — sab ab
//       Roman/हिंदी jaisa saaf (arkan.css). (3) Arabi (RTL) par wapas ka teer ab → hi rehta hai.
//       (4) Nahw-Sarf: Arabi zubaan par sabaq RTL/Amiri mein (pehle LTR tha).
//       (5) Purane naam ki safai: calendar/ICS ki UID ab @quranpath (quraan-ustad nahi).
// v153: (1) INSTALL THEEK — install ka parda pehle 600ms par khud khul jata tha, jabke browser ka
//       asli prompt tab tak tayyar nahi hota tha; is liye "Install karein" bekaar tha. Ab parda
//       sirf tab khulta hai jab prompt tayyar ho, aur user menu se "App install karein" kabhi bhi.
//       (2) ZUBAAN SIRF PEHLI BAAR — app khulte hi 8 zubaanoN ka parda; uske baad zubaan user menu
//       (settings) se badalti hai, header par button nahi rehta. (3) HOME PAR 900 ALFAZ SAB SE PEHLE —
//       course (aaj ke 10 lafz, safar, imtihan) tiles/ayat/tools se upar. (4) SANAD — zaati naam hata
//       diya, sirf "Founder of QuranPath" aur signature. (5) ARABI SHARH — aam qurani alfaz ki ~120
//       nayi chhoti Arabi wazahat (course-ar-sharh.js). (6) Nayi file lang-more.js — home ke jo jumle
//       pehle tarjuma nahi thay (lafz talash, galti batayein, roz ki yaad…) ab mr/ar/fr/es mein.
// Download ki hui ayat ki recordings (sounds.js) — ye cache kabhi delete nahi karna
// Audio (azan + nasheed) aur fonts ke alag caches — ye bhi version badalne par delete nahi hote
const AUDIO_CACHE = 'fq-audio-v1';
const FONT_CACHE = 'fq-fonts-v1';
const QURAN_CACHE = 'fq-quran-v1';   // quran.html ka text/tarjuma/tafseer (offline) — version badalne par bhi nahi mitata
const KEEP_CACHES = [CACHE_NAME, 'qs-mishary-v1', AUDIO_CACHE, FONT_CACHE, QURAN_CACHE];
const AUDIO_ASSETS = ['./azan-aksa.mp3', './azan-sweet.mp3', './azan-3.mp3', './nature-ambience.mp3'];

// Google Fonts ka CSS — install par hi cache ho jaye, warna pehli hi visit offline mein likhawat badal jaati hai
const FONT_URL = 'https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Noto+Nastaliq+Urdu:wght@400;700&family=Figtree:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,800;1,600&family=Aref+Ruqaa:wght@400;700&display=swap';
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'static-cdn.tarteel.ai'];

// Bunyaadi shell — install mein sirf yahi files, taake SW foran active ho jaye aur app (sabaq + roz ki ayat samet) offline khule
const CORE = [
    './',
    './index.html',
    './manifest.json',
    './theme.css',
    './app.js',
    './gate.js',
    './more.js',
    './tools.js',
    './sounds.js',
    './icons.js',
    './course.js',
    './course-ar-sharh.js',
    './course-lang.js',
    './sunnat.js',
    './daily-lang.js',
    './lang-extra.js',
    './tools-lang.js',
    './ui-extra.js',
    './lang-more.js',
    './lang-all.js',
    './dua-lang.js'
];

// Baaki sab — pichhe se bharti hain (activate / page ka message / sync). Offline ke liye poora app
const ASSETS = [
    './index.html',
    './dua.html',
    './tajweed.html',
    './games.html',
    './games-lang.js',
    './games-tr.js',
    './games-tr-maratib.js',
    './games-tr-sahaba.js',
    './games-tr-stories.js',
    './games-tr-emoji.js',
    './games-extra.js',
    './games-refs.js',
    './asma.html',
    './asma-lang.js',
    './arabic-grammar.html',
    './quran.html',
    './privacy.html',
    './terms.html',
    './kill.html',
    './manifest.json',
    './theme.css',
    './app.js',
    './gate.js',
    './more.js',
    './tools.js',
    './sounds.js',
    './course.js',
    './course-lang.js',
    './sunnat.js',
    './daily-lang.js',
    './lang-extra.js',
    './lang-more.js',
    './lang-all.js',
    './tajweed-lang.js',
    './dua-lang.js',
    './dua.js',
    './icon.png',
    './icon-192.png',
    './apple-touch-icon.png',
    './icon-maskable.png',
    './signature.png',
    './seerat.js',
    './seerat-lang.js',
    './arkan.html',
    './arkan-kalima.html',
    './arkan-namaz.html',
    './arkan-zakat.html',
    './arkan-roza.html',
    './arkan-hajj.html',
    './arkan.css',
    './arkan.js',
    './arkan-lang.js',
    './arkan-extra.js',
    './arkan-i18n.js',
    './grammar-course.js',
    './grammar-lang.js',
    './grammar-body-lang.js',
    './icons.js',
    // PWA install popup ki tasveerein — offline bhi dikhein
    './home-m.png',
    './home-w.png',
    './dua-m.png',
    './tajweed-m.png',
    './asma-m.png'
];

// ===== INSTALL: sirf shell + fonts (~1 MB) — bhaari files activate ke baad, pichhe se =====
self.addEventListener('install', (e) => {
    self.skipWaiting(); // Purane SW ko wait mat karo, foran replace karo
    e.waitUntil((async () => {
        const cache = await caches.open(CACHE_NAME);
        // Ek file na mile to bhi baaki cache ho jayein (addAll sab fail kar deta hai)
        await Promise.all(CORE.map(url =>
            cache.add(new Request(url, { cache: 'reload' })).catch(err => console.warn('Cache skip:', url))
        ));
        // Google Fonts CSS (CORS khula hai) — offline mein bhi wohi fonts
        try {
            const fonts = await caches.open(FONT_CACHE);
            const hit = await fonts.match(FONT_URL);
            if (!hit) await fonts.add(new Request(FONT_URL, { mode: 'cors' }));
        } catch (err) {
            console.warn('Font skip:', String(err));
        }
    })());
});

// ===== ACTIVATE: purani files naye cache mein le aao, phir purana cache delete =====
// Code (html/js/css/json) purane cache se COPY NAHI hota — warna naya version kabhi nahi aata
// (yahi wajah thi ke Games page purana "sirf 3 din" wala dikhata rehta tha). Bhaari cheezein
// (tasveerein, fonts, mp3) copy ho jaati hain, is liye dobara download nahi hoti.
const CODE_RE = /\.(html?|js|css|json|webmanifest)$/i;
self.addEventListener('activate', (e) => {
    e.waitUntil((async () => {
        const keys = await caches.keys();
        const cache = await caches.open(CACHE_NAME);

        // Purane app cache ki BHAARI files copy karo (code nahi — wo taaza aayega)
        for (const k of keys) {
            if (k === CACHE_NAME || k.indexOf('quran-ustad-auto') !== 0) continue;
            try {
                const old = await caches.open(k);
                const reqs = await old.keys();
                for (const r of reqs) {
                    let p = '';
                    try { p = new URL(r.url).pathname; } catch (err) { p = r.url; }
                    if (CODE_RE.test(p)) continue;                       // code: hamesha taaza
                    const have = await cache.match(r.url);
                    if (have) continue;
                    const res = await old.match(r);
                    if (res) await cache.put(r.url, res.clone());
                }
            } catch (err) { /* purana cache kharab ho to chhod do */ }
        }

        await Promise.all(keys.filter(k => !KEEP_CACHES.includes(k)).map(k => caches.delete(k)));
        await self.clients.claim();

        // Baaki files pichhe se bharo (app khuli rehni chahiye; na ho to agli visit par message se)
        fillRest().catch(() => {});
    })());
});

// ===== Baaki files (pages, course, duaein, azan) dheere dheere cache karo =====
// Sirf woh files jo cache mein nahi hain — do baar download nahi hota
let filling = null;
function fillRest() {
    if (filling) return filling;
    filling = (async () => {
        const cache = await caches.open(CACHE_NAME);
        const missing = [];
        for (const url of ASSETS) {
            let hit = null;
            try { hit = await cache.match(url); } catch (err) { hit = null; }
            if (!hit) missing.push(url);
        }
        // ek waqt mein 4 files (net par bojh na pade)
        let n = 0;
        async function worker() {
            while (n < missing.length) {
                const url = missing[n++];
                try { await cache.add(new Request(url, { cache: 'reload' })); }
                catch (err) { console.warn('Cache skip:', url); }
            }
        }
        await Promise.all([worker(), worker(), worker(), worker()]);

        // Azan + nasheed — sabse bhaari, sabse aakhir mein (ek baar save, phir dobara nahi)
        try {
            const audio = await caches.open(AUDIO_CACHE);
            for (const url of AUDIO_ASSETS) {
                try {
                    const hit = await audio.match(url);
                    if (!hit) await audio.add(new Request(url, { cache: 'reload' }));
                } catch (err) { console.warn('Audio skip:', url); }
            }
        } catch (err) { /* audio cache na bane to app phir bhi chale */ }
    })().catch(() => {}).then(() => { filling = null; });
    return filling;
}

// Page (app.js) khulne par kehta hai: baaki files bhi save karo
self.addEventListener('message', (e) => {
    const d = e.data || {};
    if (d && (d.type === 'fq-precache' || d === 'fq-precache')) e.waitUntil(fillRest());
});

// ===== FETCH: Smart Strategy =====
self.addEventListener('fetch', (e) => {
    const request = e.request;
    if (!request || request.method !== 'GET') return;

    let url;
    try { url = new URL(request.url); } catch (err) { return; }

    // 🔤 Google Fonts (CSS + font files) + Indo-Pak font CDN: pehle cache, phir net (offline bhi)
    if (FONT_HOSTS.indexOf(url.hostname) > -1) {
        e.respondWith(staleWhileRevalidate(e, request, FONT_CACHE));
        return;
    }

    // Baaki cross-origin (Quran.com API, everyayah.com ki recordings) — browser seedha net se
    if (url.origin !== location.origin) return;

    // 🎵 Audio: saved azan/nasheed cache se (Range support ke saath), warna net se
    if (/\.(mp3|ogg|m4a|wav)$/i.test(url.pathname)) {
        e.respondWith(serveAudio(request));
        return;
    }
    if (request.headers.has('range')) return;   // range wali baaki cheezein browser ke hawaale

    const isHTML = (request.headers.get('accept') || '').indexOf('text/html') > -1;
    const isCode = isHTML || /\.(js|css|json)$/i.test(url.pathname);

    // ⚡ HTML / JS / CSS / JSON = CACHE FIRST + background refresh (stale-while-revalidate)
    if (isCode) {
        e.respondWith(codeResponse(e, request, isHTML || request.mode === 'navigate'));
        return;
    }

    // 🖼️ Images / Fonts / Icons = CACHE FIRST, phir net
    e.respondWith(assetResponse(request));
});

// Cache mein rakhna — navigate mode wali request par cache.put nahi chalta, is liye URL se naya Request
function putSafe(cache, request, res) {
    let store = request;
    try {
        if (!request || request.mode === 'navigate') store = new Request(request.url, { credentials: 'same-origin' });
    } catch (err) {
        store = request;
    }
    try {
        return cache.put(store, res.clone()).then(() => res, () => res);
    } catch (err) {
        return Promise.resolve(res);
    }
}

// Pehle cache, peeche se taaza (Google Fonts, font files)
async function staleWhileRevalidate(event, request, cacheName) {
    const cache = await caches.open(cacheName);
    const hit = await cache.match(request);
    const net = fetch(request).then(res => {
        if (res && (res.status === 200 || res.type === 'opaque')) putSafe(cache, request, res);
        return res;
    }).catch(() => null);
    if (hit) {
        // Peeche taaza karo, jawab foran do (event ka waqt badha do warna worker band ho jaye)
        try { event.waitUntil(net.then(() => {}, () => {})); } catch (err) {}
        return hit;
    }
    const fresh = await net;
    return fresh || Response.error();
}

// Pages / scripts / styles.
//  • Page (navigation/HTML) = NET PEHLE — naya version foran. Net na ho to cache se.
//    (Pehle cache-first tha, is liye purana games.html hafton tak chalta rehta tha.)
//  • JS / CSS = cache se foran + peeche se taaza (app tez chale; version badalne par
//    activate hi naya code laata hai, kyunki code copy nahi hota.)
async function codeResponse(event, request, isNavigation) {
    const cache = await caches.open(CACHE_NAME);
    const online = (typeof navigator === 'undefined' || !('onLine' in navigator)) ? true : navigator.onLine;

    if (online && isNavigation) {
        const fresh = await netFirst(request, cache, 2500);   // dheema net ho to cache se foran
        if (fresh) return fresh;
    }

    let hit = await cache.match(request, { ignoreSearch: true });
    if (!hit) {
        try { hit = await caches.match(request, { ignoreSearch: true }); } catch (err) { hit = null; }
    }

    const refresh = fetch(request, { cache: 'no-cache' }).then(res => {
        if (res && res.status === 200 && res.type === 'basic') return putSafe(cache, request, res);
        return res;
    }).catch(() => null);

    if (hit) {
        if (online) { try { event.waitUntil(refresh.then(() => {}, () => {})); } catch (err) {} }
        return hit;
    }

    const fresh = await refresh;
    if (fresh) return fresh;

    // Internet nahi mila
    if (isNavigation) {
        let path = '';
        try { path = new URL(request.url).pathname; } catch (err) { path = ''; }
        const isRoot = path === '' || path.slice(-1) === '/' || path.slice(-10) === 'index.html';
        if (isRoot) {
            const shell = (await cache.match('./index.html', { ignoreSearch: true })) ||
                          (await caches.match('./index.html', { ignoreSearch: true })) ||
                          (await caches.match('./', { ignoreSearch: true }));
            if (shell) return shell;
        }
        return offlinePage();
    }
    return Response.error();
}

// Net se laao (timeout ke saath). Mil jaye to cache mein bhi rakh do.
function netFirst(request, cache, ms) {
    return new Promise((resolve) => {
        let done = false;
        const timer = setTimeout(() => { if (!done) { done = true; resolve(null); } }, ms || 3000);
        fetch(request, { cache: 'no-cache' }).then(res => {
            if (done) return;
            done = true; clearTimeout(timer);
            if (res && res.status === 200 && (res.type === 'basic' || res.type === 'default')) putSafe(cache, request, res);
            resolve(res);
        }).catch(() => {
            if (done) return;
            done = true; clearTimeout(timer);
            resolve(null);
        });
    });
}

// Tasveerein / icons / font files: cache se, warna net se aur cache mein rakh lo
async function assetResponse(request) {
    let hit = null;
    try { hit = await caches.match(request); } catch (err) { hit = null; }
    if (hit) return hit;
    try {
        const res = await fetch(request);
        if (res && res.status === 200 && res.type === 'basic') {
            const cache = await caches.open(CACHE_NAME);
            putSafe(cache, request, res);
        }
        return res;
    } catch (err) {
        return Response.error();
    }
}

// Offline par app shell bhi na mile to saaf wajah (browser ki "no internet" screen nahi)
function offlinePage() {
    const html = '<!DOCTYPE html><html lang="ur"><head><meta charset="utf-8">' +
        '<meta name="viewport" content="width=device-width,initial-scale=1">' +
        '<title>QuranPath</title><style>' +
        'body{font-family:system-ui,sans-serif;background:#0A2E24;color:#F0E9D0;margin:0;' +
        'display:flex;align-items:center;justify-content:center;min-height:100vh;padding:24px;text-align:center}' +
        'h1{font-size:20px;color:#D9B65A;margin:0 0 10px}p{font-size:15px;line-height:1.7;margin:0 0 18px;max-width:340px}' +
        'button{background:#D9B65A;color:#2A2008;border:0;border-radius:14px;padding:14px 22px;font-size:16px;font-weight:700}' +
        '</style></head><body><div><h1>Internet ek baar chahiye</h1>' +
        '<p>App ne pehli baar poora hissa save nahi kar paya. Internet chalu karke app ek baar kholein — uske baad yeh hissa offline bhi chalega.</p>' +
        '<button onclick="location.reload()">Dobara koshish karein</button></div></body></html>';
    return new Response(html, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

// ===== Audio ko cache se do (Range request bhi chalti hai, warna seek/play nahi chalta) =====
async function serveAudio(request) {
    let hit = null;
    try {
        const cache = await caches.open(AUDIO_CACHE);
        hit = await cache.match(request.url, { ignoreSearch: true });
    } catch (err) { hit = null; }

    // Azan/nasheed ke ilawa bhi koi saved recording ho to wahi chale
    if (!hit) {
        try { hit = await caches.match(request.url, { ignoreSearch: true }); } catch (err) { hit = null; }
    }

    if (!hit) {
        try { return await fetch(request); }
        catch (err) { return new Response('', { status: 503, statusText: 'Offline' }); }
    }
    const range = request.headers.get('range');
    if (!range) return hit;
    const m = /bytes=(\d*)-(\d*)/.exec(range);
    if (!m) return hit;
    const buf = await hit.arrayBuffer();
    const size = buf.byteLength;
    let start = m[1] === '' ? Math.max(0, size - parseInt(m[2], 10)) : parseInt(m[1], 10);
    let end = (m[1] === '' || m[2] === '') ? size - 1 : Math.min(parseInt(m[2], 10), size - 1);
    if (isNaN(start) || isNaN(end) || start > end || start >= size) {
        return new Response('', { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
    }
    return new Response(buf.slice(start, end + 1), {
        status: 206,
        statusText: 'Partial Content',
        headers: {
            'Content-Type': hit.headers.get('Content-Type') || 'mpeg',
            'Content-Length': String(end - start + 1),
            'Content-Range': 'bytes ' + start + '-' + end + '/' + size,
            'Accept-Ranges': 'bytes'
        }
    });
}


// ===== PWABuilder extras: Background Sync, Periodic Sync, Push Notifications =====
// Core files ko chupke se taaza karna (net ho to cache update, na ho to purana chalta rahe)
function refreshCore() {
    return caches.open(CACHE_NAME).then(cache =>
        Promise.all(CORE.map(url =>
            fetch(url, { cache: 'no-cache' }).then(res => { if (res && res.ok) return cache.put(url, res); }).catch(() => {})
        ))
    ).then(() => fillRest());
}

// 🔁 Background Sync: net nahi tha, wapas aate hi core files taaza
self.addEventListener('sync', (e) => {
    if (e.tag === 'fq-sync' || e.tag === 'fq-refresh') e.waitUntil(refreshCore());
});

// ⏰ Periodic Background Sync: app band ho tab bhi waqt-waqt par taaza (browser ijazat de to)
self.addEventListener('periodicsync', (e) => {
    if (e.tag === 'fq-periodic' || e.tag === 'fq-refresh') e.waitUntil(refreshCore());
});

// 🔔 Push Notifications: server se push aaye to notification dikhao
self.addEventListener('push', (e) => {
    let d = {};
    try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data ? e.data.text() : '' }; }
    const title = d.title || 'QuranPath';
    e.waitUntil(self.registration.showNotification(title, {
        body: d.body || 'Aaj ka sabaq aur ayat aapka intezar kar rahi hai 📖',
        icon: './icon-192.png',
        badge: './icon-192.png',
        tag: d.tag || 'fq-push',
        data: { url: d.url || './' }
    }));
});

self.addEventListener('notificationclick', (e) => {
    e.notification.close();
    const target = (e.notification.data && e.notification.data.url) || './';
    e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
        for (const c of list) { if ('focus' in c) return c.focus(); }
        return self.clients.openWindow(target);
    }));
});
