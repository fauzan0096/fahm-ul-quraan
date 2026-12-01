/* QuranPath: 10 din ka learning checkpoint, muft digital tohfa, aur Games / Inaam Ghar ka taala.
   Sab kuch profile ki apni keys par (p_<profile>_*) — index.html bhi wahi keys padhta hai.
   index.html se rishta sirf window ke helpers se (QSTenDayStartExam, QSTenDayGiftUI), kyunki
   dono alag <script> hain aur ek doosre ke andar ke function naheen dekh sakte. */
(function () {
    'use strict';

    var DAYS = 10, QUESTIONS = 20, PASS_RATIO = 0.8, GIFT_ID = 'st_ten_day';

    function profileId() { try { return localStorage.getItem('activeProfile') || ''; } catch (e) { return ''; } }
    function pkey(name) { return 'p_' + profileId() + '_' + name; }
    function isAdmin() {
        try { return localStorage.getItem('isLoggedIn') === 'true' && localStorage.getItem('userRole') === 'admin'; }
        catch (e) { return false; }
    }
    function toast(msg) { try { if (typeof window.showToast === 'function') window.showToast(msg); } catch (e) {} }
    function dayNow() {
        var d = 1;
        try { d = parseInt(localStorage.getItem(pkey('currentDay')), 10) || 1; } catch (e) {}
        return d;
    }
    // 10 din ke sabaq mukammal? (roz ka imtihan pass karke currentDay 10 se aage jata hai)
    function ready() {
        if (isAdmin()) return true;
        var ok = false;
        try { ok = localStorage.getItem(pkey('tenDayReady')) === '1'; } catch (e) {}
        if (!ok && dayNow() > DAYS) {
            try { localStorage.setItem(pkey('tenDayReady'), '1'); } catch (e) {}
            ok = true;
        }
        return ok;
    }
    function passed() {
        if (isAdmin()) return true;
        try { return !!profileId() && localStorage.getItem(pkey('tenDayGatePassed')) === '1'; } catch (e) { return false; }
    }
    // Pas hone par ek hi pakka tohfa — koi khareed, lottery ya random chance nahi
    function addGift() {
        if (isAdmin() || !profileId() || !passed()) return false;
        var owned = [];
        try { owned = JSON.parse(localStorage.getItem(pkey('ownedItems')) || '[]'); } catch (e) {}
        if (!Array.isArray(owned)) owned = [];
        if (owned.indexOf(GIFT_ID) > -1) return false;
        owned.push(GIFT_ID);
        try { localStorage.setItem(pkey('ownedItems'), JSON.stringify(owned)); } catch (e) {}
        return true;
    }
    function gift() {
        var added = addGift();
        // sticker profile ke saath lagana / dikhana index.html ka kaam hai
        try { if (typeof window.QSTenDayGiftUI === 'function') window.QSTenDayGiftUI(); } catch (e) {}
        return added;
    }
    function renderCard() {
        var el = document.getElementById('tenDayCard');
        if (!el) {
            var anchor = document.getElementById('blockCard');
            if (!anchor || !anchor.parentNode) return;
            el = document.createElement('div');
            el.id = 'tenDayCard'; el.className = 'tool-card';
            anchor.parentNode.insertBefore(el, anchor.nextSibling);
        }
        if (isAdmin() || passed()) { el.classList.add('hidden'); el.innerHTML = ''; return; }
        var isReady = ready(), done = isReady ? DAYS : 0;
        try { if (!isReady) done = Math.max(0, Math.min(DAYS, dayNow() - 1)); } catch (e) {}
        el.classList.remove('hidden');
        el.innerHTML = isReady
            ? '<div class="tc-title">🎓 10 din mukammal! Checkpoint imtihan dein</div>' +
              '<div class="tc-sub">20 sawal ka imtihan; 16/20 (80%) sahi par Games aur Inaam Ghar khulenge. Dobara koshish kar sakte hain.</div>' +
              '<div class="tc-sub">Aapka pakka muft digital tohfa: Ilm ka Musafir sticker.</div>' +
              '<button class="exam-btn" onclick="QSTenDayGate.startExam()">📝 10 din ka imtihan dein</button>'
            : '<div class="tc-title">🔒 10 din ka learning checkpoint</div>' +
              '<div class="tc-sub">Pehle 10 din ke sabaq mukammal karein.</div>' +
              '<div class="tc-sub">Roz ke sabaq ke imtihan pass karke aage badhein.</div>' +
              '<div class="dg-bar" role="progressbar" aria-label="10 din ki peshraft" aria-valuemin="0" aria-valuemax="10" aria-valuenow="' + done + '"><div class="dg-fill" style="width:' + (done * 10) + '%"></div></div>' +
              '<div class="tc-sub">Games aur Inaam Ghar exam pass hone tak band rahenge.</div>' +
              '<div class="tc-sub">Yeh tohfa sab ko muft milta hai — koi khareed, lottery ya random chance nahi.</div>';
    }
    // Inaam Ghar (shop) band — sirf jab checkpoint pass na hua ho
    function renderShopIfLocked() {
        if (passed()) return false;
        var grid = document.getElementById('shopGrid');
        if (!grid) return false;
        var isReady = ready();
        grid.innerHTML = '<div class="shop-eq" style="grid-column:1/-1;line-height:1.8;padding:18px">' +
            '<div style="font-size:30px">🔒</div><b>Inaam Ghar abhi band hai</b>' +
            '<p>' + (isReady ? '20 sawal ka imtihan; 16/20 (80%) sahi par Games aur Inaam Ghar khulenge. Dobara koshish kar sakte hain.' : 'Roz ke sabaq ke imtihan pass karke pehle 10 din mukammal karein. Uske baad checkpoint dein.') + '</p>' +
            '<p>Aapka pakka muft digital tohfa: Ilm ka Musafir sticker.</p>' +
            '<p>Yeh tohfa sab ko muft milta hai — koi khareed, lottery ya random chance nahi.</p>' +
            (isReady ? '<button class="exam-btn" onclick="if(window.closeShop)closeShop();QSTenDayGate.startExam()">📝 10 din ka imtihan dein</button>' : '<a href="index.html" class="exam-btn" style="display:inline-block;text-decoration:none">📖 Sabaq par wapas</a>') +
            '</div>';
        return true;
    }
    // Imtihan index.html hi chala sakta hai (wahan examMode / displayExam / buildHardQuestions hain)
    function startExam() {
        if (!ready()) { toast('Pehle 10 din ke sabaq mukammal karein'); return; }
        if (passed()) { toast('Games aur Inaam Ghar pehle hi khul chuke hain'); return; }
        if (typeof window.QSTenDayStartExam === 'function') { window.QSTenDayStartExam(); return; }
        toast('Checkpoint imtihan abhi tayyar nahi — page dobara kholein');
    }
    function complete() {
        if (isAdmin() || !profileId()) return false;
        try { localStorage.setItem(pkey('tenDayGatePassed'), '1'); } catch (e) { return false; }
        gift();
        renderCard();
        return true;
    }

    window.QSTenDayGate = {
        days: DAYS,
        questions: QUESTIONS,
        passNeed: Math.ceil(QUESTIONS * PASS_RATIO),
        canAccess: function () { return passed(); },
        ready: ready,
        passed: passed,
        gift: gift,
        renderCard: renderCard,
        renderShopIfLocked: renderShopIfLocked,
        startExam: startExam,
        complete: complete
    };

    // ---- games.html ka taala (index.html par kuch nahi hota) ----
    if (/(^|\/)games\.html$/.test(location.pathname) && !passed()) {
        document.documentElement.classList.add('fq-games-locked');
        var style = document.createElement('style');
        style.textContent = 'html.fq-games-locked .main-nav,html.fq-games-locked .container,html.fq-games-locked #mrtNasheed{display:none!important}' +
            'html.fq-games-locked .fq-game-gate{display:block!important}' +
            '.fq-game-gate{display:none;margin:22px 16px;padding:22px 18px;border:1px solid var(--border);border-top:4px solid #D9B65A;border-radius:18px;background:var(--card-bg);color:var(--text);text-align:center;line-height:1.7;box-shadow:0 8px 24px rgba(0,0,0,.12)}' +
            '.fq-game-gate h2{margin:0 0 8px;color:var(--primary)}.fq-game-gate a{display:inline-block;margin-top:12px;padding:11px 18px;border-radius:12px;background:var(--primary);color:#fff;text-decoration:none;font-weight:700}';
        document.head.appendChild(style);
        document.addEventListener('DOMContentLoaded', function () {
            var head = document.querySelector('header');
            if (!head || document.querySelector('.fq-game-gate')) return;
            var panel = document.createElement('section');
            panel.className = 'fq-game-gate';
            panel.innerHTML = '<div style="font-size:38px">🔒</div><h2>Games abhi lock hain</h2>' +
                '<p>Games kholne se pehle pehle 10 din ka checkpoint pass karein.</p>' +
                '<p>10 din ke sabaq ke baad 20 sawal dein; 16/20 (80%) par games khul jayenge. Dobara koshish kar sakte hain.</p>' +
                '<a href="index.html">Sabaq par wapas</a>';
            head.insertAdjacentElement('afterend', panel);
        });
    }
})();
