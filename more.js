/* ==========================================================
   more.js — "More" (neeche ki bar ka aakhri tab)
   ----------------------------------------------------------
   • Nav mein sirf 5 cheezein: Quran · Sabaq · Duaein · Tasbeeh · More
   • Baaki sab (Arkan, Seerat, 99 Naam, Nahw-Sarf, Tajweed, Qibla,
     Ramadan, namaz ke auqaat, roz ki yaad, Inaam Ghar, Games, backup…)
     yahan — ek jagah.
   • TALEEM KA NIZAM: pehle 10 din ke alfaz yaad karo. Uske baad har
     kuch din me ek naya option khulta hai (Day 11, 13, 15, 18, 21) —
     taake har hafte kuch naya mile, aur sabaq yaad karne ka maza rahe.
     Jo option khul chuka hai wo "✨ Naya" dikhta hai (ek baar).
   • Roz marra wali cheezein (namaz, qibla, tasbeeh, yaad, Ramadan,
     backup…) hamesha khuli rehti hain — un par koi taala nahi.
   Naya option jodna ho: neeche LEARN ya DAILY ya APP mein ek line.
   ========================================================== */
(function () {
    'use strict';

    function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function pid() { return lsGet('activeProfile') || ''; }
    function pk(k) { return 'p_' + pid() + '_' + k; }
    function isAdmin() { return lsGet('isLoggedIn') === 'true' && lsGet('userRole') === 'admin'; }
    function courseDay() { var d = parseInt(lsGet(pk('currentDay')), 10); return (isFinite(d) && d > 0) ? d : 1; }
    function gatePass() { try { return !!(window.QSTenDayGate && window.QSTenDayGate.canAccess()); } catch (e) { return false; } }
    function toast(m) { try { if (typeof window.showToast === 'function') window.showToast(m); } catch (e) {} }
    function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

    /* ---------- naye options: kab khulte hain (course ka din) ---------- */
    var LEARN = [
        { id: 'tajweed', ic: '🎙️', t: 'Tajweed', s: 'Quran sahi ada karna — 38 qawaid', at: 11 },
        { id: 'games', ic: '🎮', t: 'Games', s: 'Ilm ke khel (Maratib-e-Ilm, Sahaba, Memory…)', at: 11, gate: true },
        { id: 'shop', ic: '🎁', t: 'Inaam Ghar', s: 'XP se sticker aur theme — muft, koi paisa nahi', at: 11, gate: true },
        { id: 'asma', ic: '🌸', t: '99 Naam', s: 'Asma-ul-Husna, matlab ke saath', at: 13 },
        { id: 'nahw', ic: '✏️', t: 'Nahw-Sarf', s: 'Arabi grammar — 30 din ka course', at: 15 },
        { id: 'seerat', ic: '📜', t: 'Seerat', s: 'Nabi ﷺ ki zindagi, hawale ke saath', at: 18 },
        { id: 'arkan', ic: '🕌', t: 'Arkan-e-Islam', s: 'Kalima, namaz, zakat, roza, hajj', at: 21 }
    ];

    /* ---------- roz marra: hamesha khule ---------- */
    var DAILY = [
        { id: 'namaz', ic: '🕰️', t: 'Namaz ke auqaat', s: '', at: 0 },
        { id: 'qibla', ic: '🧭', t: 'Qibla', s: 'Kaaba ka rukh — poora offline', at: 0 },
        { id: 'tasbeeh', ic: '📿', t: 'Tasbeeh', s: '', at: 0 },
        { id: 'yaad', ic: '🔔', t: 'Roz ki yaad', s: '', at: 0, inner: true },
        { id: 'ramadan', ic: '🌙', t: 'Ramadan', s: '', at: 0, info: true }
    ];

    /* ---------- app ---------- */
    var APP = [
        { id: 'backup', ic: '💾', t: 'Backup / Restore', s: 'Phone badle to progress bach jayega', at: 0 },
        { id: 'install', ic: '📲', t: 'App install karein', s: 'Home screen par lagayein', at: 0 },
        { id: 'lang', ic: '🌐', t: 'Zubaan', s: 'Urdu / Roman / हिंदी / English + 5 aur', at: 0 },
        { id: 'theme', ic: '🌓', t: 'Theme', s: 'Raat / din ka rang', at: 0 },
        { id: 'about', ic: 'ℹ️', t: 'App ke baare mein', s: 'Taaruf, niyat aur zubaanein', at: 0 },
        { id: 'bug', ic: '✉️', t: 'Galti batayein', s: 'Lafz, dua ya ayat ki islah', at: 0 },
        { id: 'cert', ic: '🏆', t: 'Certificate', s: 'Silver / Gold sanad', at: 0 },
        { id: 'logout', ic: '🚪', t: 'Logout', s: 'Sirf session band — progress safe', at: 0 }
    ];

    /* ---------- chhote madadgaar ---------- */
    function subNamaz() {
        var el = document.querySelector('#namazCard b');
        var v = el && el.textContent ? el.textContent.trim() : '';
        return v || 'Auqaat, azan aur namaz ka hisaab';
    }
    function subTasbeeh() {
        var el = document.querySelector('#tasbeehCard small');
        var v = el && el.textContent ? el.textContent.trim() : '';
        return v || 'Zikr ginn — 33 · 33 · 34';
    }
    function subRamadan() {
        try {
            var c = window.FQRamadan && window.FQRamadan.calc();
            if (c && c.inRamadan) return 'Ramadan chal raha hai' + (c.day ? ' — ' + c.day + (c.len ? '/' + c.len : '') : '');
            if (c && c.days === 0) return 'Aaj Ramadan shuru hota hai';
            if (c && typeof c.days === 'number') return c.days + ' din baaki';
        } catch (e) {}
        return 'Ramadan ka hisaab';
    }
    function subYaad() {
        var t = lsGet('remindTime') || '20:00';
        return 'Roz ' + t + ' baje phone par yaad';
    }

    /* ---------- taala ---------- */
    function unlocked(it) {
        if (isAdmin()) return true;
        if (it.gate && !gatePass()) return false;
        if (!it.at) return true;
        return courseDay() >= it.at;
    }
    function lockText(it) {
        if (it.gate && !gatePass()) return '🔒 10 din ka checkpoint';
        var left = Math.max(1, it.at - courseDay());
        return '🔒 Day ' + it.at + ' (' + left + ' din baaki)';
    }

    /* ---------- ek row ---------- */
    function row(it, state) {
        var sub = it.id === 'namaz' ? subNamaz()
            : it.id === 'tasbeeh' ? subTasbeeh()
            : it.id === 'ramadan' ? subRamadan()
            : it.id === 'yaad' ? subYaad()
            : it.s;
        var chip = state === 'new' ? '✨ Naya' : state === 'lock' ? lockText(it) : '';
        var cls = 'ms-row' + (state === 'lock' ? ' lock' : '') + (state === 'new' ? ' new' : '');
        var mid = '<span class="mid"><b>' + esc(it.t) + '</b><small>' + esc(sub || '') + '</small>' +
            (it.id === 'yaad' ? '<span class="ms-time"><input type="time" id="msTime" value="' + esc(lsGet('remindTime') || '20:00') + '">' +
                '<button type="button" onclick="event.stopPropagation();FQMore.remind(this)">Lagayein</button></span>' : '') +
            '</span>';
        var body = '<span class="ic">' + it.ic + '</span>' + mid + (chip ? '<span class="chip">' + esc(chip) + '</span>' : '');
        if (state === 'lock') return '<button type="button" class="' + cls + '" onclick="FQMore.tap(\'' + it.id + '\')">' + body + '</button>';
        if (it.info) return '<div class="' + cls + '">' + body + '</div>';
        if (it.inner) return '<div class="' + cls + '">' + body + '</div>';
        return '<button type="button" class="' + cls + '" onclick="FQMore.tap(\'' + it.id + '\')">' + body + '</button>';
    }

    /* ---------- sheet ---------- */
    var box = null;

    function css() {
        if (document.getElementById('fqMoreCss')) return;
        var st = document.createElement('style'); st.id = 'fqMoreCss';
        st.textContent =
            '.more-sheet{position:fixed;inset:0;z-index:2600;display:flex;align-items:flex-end;background:rgba(6,20,16,.5)}' +
            '.more-sheet.hidden{display:none}' +
            '.ms-box{width:100%;max-height:88vh;overflow:auto;-webkit-overflow-scrolling:touch;background:var(--card-bg);color:var(--text);' +
            'border-radius:24px 24px 0 0;border-top:3px solid var(--gold-bright);box-shadow:0 -18px 50px rgba(0,0,0,.35);' +
            'padding:12px 14px calc(22px + env(safe-area-inset-bottom))}' +
            '.ms-head{display:flex;align-items:center;gap:10px;margin:2px 2px 10px}' +
            '.ms-t{font-size:19px;font-weight:800;line-height:1.2}' +
            '.ms-s{font-size:12px;color:var(--text-light);line-height:1.4}' +
            '.ms-x{margin-inline-start:auto;flex:0 0 auto;width:38px;height:38px;border-radius:50%;border:1px solid var(--border);' +
            'background:var(--soft-bg);color:var(--text);font-size:16px;font-weight:700;cursor:pointer}' +
            '.ms-prog{background:linear-gradient(135deg,rgba(15,76,58,.08),rgba(184,146,58,.16));border:1px solid var(--border);' +
            'border-radius:16px;padding:10px 12px;margin:0 2px 10px;font-size:12.5px;line-height:1.6}' +
            '.ms-prog b{color:var(--primary)}' +
            '.ms-sec{margin:16px 4px 8px;font-size:12px;font-weight:800;letter-spacing:.3px;color:var(--text-light)}' +
            '.ms-row{display:flex;align-items:center;gap:12px;width:100%;padding:11px 12px;margin-bottom:8px;border:1px solid var(--border);' +
            'border-radius:16px;background:var(--soft-bg);color:inherit;text-align:start;font:inherit;cursor:pointer}' +
            '.ms-row .ic{font-size:22px;line-height:1;flex:0 0 auto}' +
            '.ms-row .mid{flex:1;min-width:0;display:block}' +
            '.ms-row b{display:block;font-size:14.5px;font-weight:800;line-height:1.3}' +
            '.ms-row small{display:block;font-size:12px;color:var(--text-light);line-height:1.5;margin-top:2px}' +
            '.ms-row .chip{flex:0 0 auto;max-width:44%;font-size:11px;font-weight:800;padding:5px 9px;border-radius:999px;' +
            'background:rgba(15,76,58,.12);color:var(--primary);text-align:center;line-height:1.3}' +
            '.ms-row.lock{opacity:.75;border-style:dashed}' +
            '.ms-row.lock .chip{background:rgba(156,59,46,.12);color:#9C3B2E}' +
            '.ms-row.new{border-color:var(--gold-bright);box-shadow:0 0 0 2px rgba(217,182,90,.25)}' +
            '.ms-row.new .chip{background:linear-gradient(180deg,#E3C36E,#C79F3F);color:#2A2008}' +
            '.ms-time{display:flex;gap:8px;align-items:center;margin-top:8px}' +
            '.ms-time input{flex:1;min-width:0;padding:9px 10px;border:1px solid var(--border);border-radius:10px;background:var(--card-bg);color:var(--text)}' +
            '.ms-time button{padding:9px 14px;border-radius:10px;border:0;background:var(--primary);color:#fff;font-weight:700;cursor:pointer}' +
            '.ms-foot{margin:14px 4px 0;font-size:11.5px;color:var(--text-light);line-height:1.7;text-align:center}' +
            '.bottom-nav button{position:relative}' +
            '.ms-dot{position:absolute;top:1px;inset-inline-end:8px;font-size:12px;line-height:1;filter:drop-shadow(0 1px 2px rgba(0,0,0,.35))}' +
            '[data-theme="dark"] .ms-row.lock .chip{color:#E8A79A}' +
            '[data-theme="dark"] .ms-row .chip{color:#E3C36E}';
        document.head.appendChild(st);
    }

    function seenList() {
        var v = [];
        try { v = JSON.parse(lsGet(pk('moreSeen')) || '[]'); } catch (e) {}
        return Array.isArray(v) ? v : [];
    }
    function markSeen(ids) {
        try { localStorage.setItem(pk('moreSeen'), JSON.stringify(ids)); } catch (e) {}
    }
    // jo naya option khul gaya hai par abhi dekha nahi — "More" tab par ✨
    function unseen() {
        if (!pid()) return [];
        var seen = seenList();
        return LEARN.filter(function (it) { return unlocked(it) && seen.indexOf(it.id) < 0; });
    }
    function badge() {
        var nav = document.querySelector('.bottom-nav');
        if (!nav) return;
        var btns = nav.querySelectorAll('button');
        var b = btns[btns.length - 1];                 // aakhri tab = More
        if (!b) return;
        var old = b.querySelector('.ms-dot');
        if (!unseen().length) { if (old && old.parentNode) old.parentNode.removeChild(old); return; }
        if (old) return;
        var dot = document.createElement('span');
        dot.className = 'ms-dot'; dot.textContent = '✨';
        b.appendChild(dot);
    }

    function open() {
        css();
        var d = courseDay(), day10 = Math.min(d, 10);
        var seen = seenList(), fresh = [], openCount = 0;

        var learn = LEARN.map(function (it) {
            var ok = unlocked(it);
            var state = !ok ? 'lock' : (seen.indexOf(it.id) < 0 ? 'new' : 'open');
            if (ok) openCount++;
            if (state === 'new') fresh.push(it.id);
            return row(it, state);
        }).join('');

        var daily = DAILY.map(function (it) { return row(it, 'open'); }).join('');
        var app = APP.map(function (it) { return row(it, 'open'); }).join('');

        var totalLearn = LEARN.length;
        var prog = d <= 10
            ? '🔒 <b>Pehle 10 din ke alfaz yaad karein</b> — Day ' + day10 + '/10. Uske baad har kuch din me ek naya option khulega.'
            : '🎓 <b>Day ' + d + '</b> — ' + openCount + '/' + totalLearn + ' naye options khule hain. Har 3 din me ek naya khulta hai.';

        if (box) { box.remove(); box = null; }
        box = document.createElement('div');
        box.id = 'moreSheet'; box.className = 'more-sheet';
        box.innerHTML = '<div class="ms-box">' +
            '<div class="ms-head"><div><div class="ms-t">More</div><div class="ms-s">Sab kuch ek jagah</div></div>' +
            '<button type="button" class="ms-x" onclick="FQMore.close()" aria-label="Band karein">✕</button></div>' +
            '<div class="ms-prog">' + prog + '</div>' +
            '<div class="ms-sec">📚 NAYA SEEKHEIN</div>' + learn +
            '<div class="ms-sec">🕌 ROZ MARRA</div>' + daily +
            '<div class="ms-sec">⚙️ APP</div>' + app +
            '<div class="ms-foot">Sabaq pehle — baaki sab waqt ke saath khulta rehta hai.</div>' +
            '</div>';
        document.body.appendChild(box);

        // ek baar "✨ Naya" dikhane ke baad yaad rakh lo
        if (fresh.length) markSeen(seen.concat(fresh));
        badge();
    }

    function close() { if (box) { box.remove(); box = null; } badge(); }

    /* ---------- tap ---------- */
    function go(id) {
        if (id === 'asma') { location.href = 'asma.html'; return; }
        if (id === 'tajweed') { location.href = 'tajweed.html'; return; }
        if (id === 'nahw') { location.href = 'arabic-grammar.html'; return; }
        if (id === 'arkan') { location.href = 'arkan.html'; return; }
        if (id === 'games') { location.href = 'games.html'; return; }
        if (id === 'shop') { if (typeof window.openShop === 'function') window.openShop(); return; }
        if (id === 'namaz') { if (window.NS && NS.open) NS.open(); return; }
        if (id === 'qibla') { if (window.FQQibla && FQQibla.open) FQQibla.open(); return; }
        if (id === 'tasbeeh') { if (window.TS && TS.open) TS.open(); return; }
        if (id === 'seerat') {
            if (typeof window.openSeerat === 'function') window.openSeerat();
            else location.href = 'index.html';
            return;
        }
        if (id === 'backup') { if (window.FQBackup) FQBackup.open(); return; }
        if (id === 'install') { if (window.FQInstall) FQInstall.open(); return; }
        if (id === 'lang') { if (typeof window.openLangPick === 'function') window.openLangPick(); return; }
        if (id === 'theme') { if (typeof window.toggleTheme === 'function') window.toggleTheme(); return; }
        if (id === 'about') { if (window.QSOnboarding) window.QSOnboarding.show(null, true); return; }
        if (id === 'bug') {
            location.href = 'mailto:gormefauzan@gmail.com?subject=QuranPath%20%E2%80%94%20Ghalti%20Report' +
                '&body=Assalam%20o%20Alaikum%2C%20is%20jagah%20ghalti%20lagti%20hai%3A%0A%0A%5Bkaunsa%20safha%20%2F%20kaunsa%20lafz%20%2F%20kaun%20si%20dua%5D%0A%0A';
            return;
        }
        if (id === 'cert') { if (typeof window.handleCertificateClick === 'function') window.handleCertificateClick(); return; }
        if (id === 'logout') { if (typeof window.logout === 'function') window.logout(); return; }
    }

    function find(id) {
        var all = LEARN.concat(DAILY, APP);
        for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
        return null;
    }

    window.FQMore = {
        open: open,
        close: close,
        isOpen: function () { return !!box; },
        tap: function (id) {
            var it = find(id);
            if (it && !unlocked(it)) {
                var msg = (it.gate && !gatePass())
                    ? '🔒 Pehle 10 din ka checkpoint pass karein — ye baad me khulega'
                    : '🔒 ' + it.t + ' Day ' + it.at + ' par khulega — pehle roz ke 10 alfaz yaad karein';
                toast(msg);
                return;
            }
            close();
            setTimeout(function () { go(id); }, 60);
        },
        remind: function (btn) {
            var mine = document.getElementById('msTime');
            var t = document.getElementById('remindTime');
            if (mine && t) t.value = mine.value;
            if (typeof window.setReminder === 'function') window.setReminder();
            toast('🔔 Roz ki yaad set ho gayi');
        },
        unlockDay: function (id) { var it = find(id); return it ? it.at : 0; }
    };

    // nav ka button: onclick="openMore()"
    window.openMore = function () { open(); };

    // sheet ke bahar tap karne par band
    document.addEventListener('click', function (e) {
        if (box && e.target === box) close();
    });
    document.addEventListener('keydown', function (e) {
        if (box && e.key === 'Escape') close();
    });

    // "More" tab par naye option ka nishaan
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', badge);
    else badge();
})();
