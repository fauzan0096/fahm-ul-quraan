/* ==========================================================
   more.js — "More" (neeche ki bar ka aakhri tab)
   ----------------------------------------------------------
   • Nav mein sirf 5 cheezein: Quran · Sabaq · Duaein · Tasbeeh · More
   • More mein sab kuch — purane home wale dabboN (boxes) ki tarah:
       🎁 NAYA KHULEGA  — Games (Day 10), Inaam Ghar (13), Seerat (16),
                          Arkan (19), Nahw-Sarf (22), Tajweed (25), 99 Naam (28)
       🕌 ROZ MARRA      — namaz, qibla, tasbeeh, roz ki yaad, Ramadan
       ⚙️ SETTINGS       — backup, install, zubaan, theme, certificate,
                          app ke baare mein, galti, logout + (admin) exam panel
   • TALEEM KA NIZAM: pehle 10 din ke alfaz yaad karo. Uske baad taqreeban
     ek mahine tak har 3 din me ek naya dabba khulta hai. Jo naya khula wo
     ek baar "✨ Naya" dikhta hai, aur "More" tab par ✨ ka nishaan aata hai.
   • Roz marra wali cheezein hamesha khuli rehti hain — un par koi taala nahi.
   Naya dabba jodna ho: neeche LEARN / DAILY / SET mein ek line.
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

    /* ---------- naye dabbe: kab khulte hain (course ka din) ---------- */
    /* Day 10 games, phir har 3 din me ek — taqreeban ek mahina (Day 28). */
    var LEARN = [
        { id: 'games', ic: '🎮', qi: 'games', t: 'Games', s: 'Ilm ke khel', at: 10, gate: true },
        { id: 'shop', ic: '🎁', qi: 'shop', t: 'Inaam Ghar', s: 'XP se sticker', at: 13, gate: true },
        { id: 'seerat', ic: '📜', qi: 'seerat', t: 'Seerat', s: 'Nabi ﷺ ki zindagi', at: 16 },
        { id: 'arkan', ic: '🕌', qi: 'arkan', t: 'Arkan-e-Islam', s: 'Namaz, roza, zakat', at: 19 },
        { id: 'nahw', ic: '✏️', qi: 'grammar', t: 'Nahw-Sarf', s: 'Arabi grammar', at: 22 },
        { id: 'tajweed', ic: '🎙️', qi: 'tajweed', t: 'Tajweed', s: 'Quran sahi ada', at: 25 },
        { id: 'asma', ic: '🌸', qi: 'asma', t: '99 Naam', s: 'Asma-ul-Husna', at: 28 }
    ];

    /* ---------- roz marra: hamesha khule ---------- */
    var DAILY = [
        { id: 'namaz', ic: '🕰️', qi: 'clock', t: 'Namaz ke auqaat', at: 0 },
        { id: 'qibla', ic: '🧭', qi: 'qibla', t: 'Qibla', at: 0 },
        { id: 'tasbeeh', ic: '📿', qi: 'tasbeeh', t: 'Tasbeeh', at: 0 },
        { id: 'yaad', ic: '🔔', qi: 'bell', t: 'Roz ki yaad', at: 0, inner: true },
        { id: 'ramadan', ic: '🌙', qi: 'moon', t: 'Ramadan', at: 0, info: true }
    ];

    /* ---------- settings ---------- */
    var SET = [
        { id: 'backup', ic: '💾', qi: 'save', t: 'Backup / Restore', s: 'Phone badle to progress bach jayega' },
        { id: 'install', ic: '📲', qi: 'download', t: 'App install karein', s: 'Home screen par lagayein' },
        { id: 'lang', ic: '🌐', qi: 'globe', t: 'Zubaan', s: 'Urdu / Roman / Hindi / English + 5 aur' },
        { id: 'theme', ic: '🌓', qi: 'sun', t: 'Theme', s: 'Raat / din ka rang' },
        { id: 'cert', ic: '🏆', qi: 'medal', t: 'Certificate', s: 'Silver / Gold sanad' },
        { id: 'about', ic: 'ℹ️', qi: 'info', t: 'App ke baare mein', s: 'Taaruf, niyat aur zubaanein' },
        { id: 'bug', ic: '✉️', qi: 'mail', t: 'Galti batayein', s: 'Lafz, dua ya ayat ki islah' },
        { id: 'logout', ic: '🚪', qi: 'exit', t: 'Logout', s: 'Sirf session band — progress safe rehta hai' }
    ];
    var SET_ADMIN = [
        { id: 'exampanel', ic: '🛠️', qi: 'gear', t: 'Exam Panel (Admin)', s: 'Koi bhi exam, jitni baar chahein' },
        { id: 'admincert', ic: '🏅', qi: 'medal', t: 'Admin Certificate Panel', s: 'Kisi bhi naam ki sanad banayein' },
        { id: 'delprofile', ic: '🗑️', qi: 'trash', t: 'Profile delete', s: 'Chuni hui profile ka data mitayein' },
        { id: 'reset', ic: '🧹', qi: 'refresh', t: 'App / cache reset', s: 'Purana cache saaf — progress safe' }
    ];

    /* app ke apne SVG icons (purane home tiles jaisa ek hi style) — na mile to emoji */
    function icon(it) {
        try {
            if (window.QI && QI.html && it.qi) return QI.html(it.qi, 'big');
        } catch (e) {}
        return it.ic ? '<span class="em">' + it.ic + '</span>' : '';
    }
    /* section ka unwan: chhota SVG icon + naam (emoji ki jagah) */
    function sec(qi, label, emoji) {
        return '<div class="ms-sec">' + icon({ qi: qi, ic: emoji || '' }) + ' ' + esc(label) + '</div>';
    }

    /* ---------- dabbe ke neeche ki chhoti line ---------- */
    function subNamaz() {
        var el = document.querySelector('#namazCard b');
        var v = el && el.textContent ? el.textContent.trim() : '';
        return v || 'Auqaat aur azan';
    }
    function subTasbeeh() {
        var el = document.querySelector('#tasbeehCard small');
        var v = el && el.textContent ? el.textContent.trim() : '';
        return v || 'Zikr ginn';
    }
    function subRamadan() {
        try {
            var c = window.FQRamadan && window.FQRamadan.calc();
            if (c && c.inRamadan) return 'Chal raha hai';
            if (c && c.days === 0) return 'Aaj shuru';
            if (c && typeof c.days === 'number') return c.days + ' din baaki';
        } catch (e) {}
        return 'Hisaab';
    }
    function subYaad() { return 'Roz ' + (lsGet('remindTime') || '20:00') + ' baje'; }

    /* ---------- taala ---------- */
    function unlocked(it) {
        if (isAdmin()) return true;
        if (it.gate && !gatePass()) return false;
        if (!it.at) return true;
        return courseDay() >= it.at;
    }
    function lockLine(it) {
        if (it.gate && !gatePass()) return 'Day 10';
        return 'Day ' + it.at;
    }
    function nextUnlock() {
        var d = courseDay(), best = null;
        LEARN.forEach(function (it) { if (it.at > d && (!best || it.at < best.at)) best = it; });
        return best;
    }

    /* ---------- ek dabba (purane home tiles jaisa) ---------- */
    function tile(it, state) {
        var chip = state === 'new' ? '✨ Naya' : state === 'lock' ? '🔒 ' + lockLine(it) : '';
        var cls = 'ms-tile' + (state === 'lock' ? ' lock' : '') + (state === 'new' ? ' new' : '');
        var sub = it.id === 'namaz' ? subNamaz()
            : it.id === 'tasbeeh' ? subTasbeeh()
            : it.id === 'ramadan' ? subRamadan()
            : it.id === 'yaad' ? subYaad()
            : (it.s || '');
        if (state === 'lock') sub = '';            // band dabbe par sirf taala saaf dikhe
        var inner = '<span class="ic">' + icon(it) + '</span><span class="nm">' + esc(it.t) + '</span>' +
            (sub ? '<span class="sb">' + esc(sub) + '</span>' : '') +
            (chip ? '<span class="chip">' + esc(chip) + '</span>' : '');
        if (it.inner) {
            // Roz ki yaad: waqt wahin set karein
            return '<div class="' + cls + '">' + inner +
                '<span class="ms-time"><input type="time" id="msTime" value="' + esc(lsGet('remindTime') || '20:00') + '" aria-label="Roz ki yaad ka waqt">' +
                '<button type="button" onclick="FQMore.remind()">Set</button></span></div>';
        }
        if (it.info) return '<div class="' + cls + '">' + inner + '</div>';
        return '<button type="button" class="' + cls + '" onclick="FQMore.tap(\'' + it.id + '\')">' + inner + '</button>';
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
            '.ms-t{font-size:19px;font-weight:800;line-height:1.35}' +
            '.ms-s{font-size:12px;color:var(--text-light);line-height:1.55;margin-top:3px}' +
            '.ms-x{margin-inline-start:auto;flex:0 0 auto;width:38px;height:38px;border-radius:50%;border:1px solid var(--border);' +
            'background:var(--soft-bg);color:var(--text);font-size:16px;font-weight:700;cursor:pointer}' +
            '.ms-prog{background:linear-gradient(135deg,rgba(15,76,58,.08),rgba(184,146,58,.16));border:1px solid var(--border);' +
            'border-radius:16px;padding:10px 12px;margin:0 2px 6px;font-size:12.5px;line-height:1.6}' +
            '.ms-prog b{color:var(--primary)}' +
            '.ms-road{font-size:11.5px;color:var(--text-light);line-height:1.7;margin:0 2px 8px;text-align:center}' +
            '.ms-sec{margin:16px 4px 8px;font-size:12px;font-weight:800;letter-spacing:.3px;color:var(--text-light)}' +
            '.ms-sec .qi{font-size:14px;--qi-a:#B8923A;vertical-align:-.16em;margin-inline-end:3px}' +
            '.ms-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}' +
            '.ms-tile{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:6px;' +
            'padding:12px 6px 11px;border:1px solid var(--border);border-radius:16px;background:var(--soft-bg);color:inherit;' +
            'font:inherit;text-align:center;cursor:pointer;min-height:112px}' +
            '.ms-tile .ic{width:46px;height:46px;border-radius:15px;display:flex;align-items:center;justify-content:center;font-size:26px;' +
            'background:linear-gradient(145deg,rgba(15,76,58,.10),rgba(199,158,63,.26));box-shadow:inset 0 0 0 1px rgba(184,146,58,.22)}' +
            '.ms-tile .ic .qi{font-size:26px;--qi-a:#B8923A}' +
            '.ms-tile.lock .ic{background:linear-gradient(145deg,rgba(120,120,120,.14),rgba(160,160,160,.10));box-shadow:inset 0 0 0 1px rgba(120,120,120,.18)}' +
            '.ms-tile.lock .ic .qi{--qi-a:#8C8C8C;opacity:.85}' +
            '.ms-row .ic .qi{font-size:21px;--qi-a:#B8923A}' +
            '.ic .em{font-size:24px;line-height:1}' +
            '.ms-tile .nm{font-size:12px;font-weight:800;line-height:1.35;display:block}' +
            '.ms-tile .sb{font-size:10.5px;color:var(--text-light);line-height:1.3;display:block}' +
            '.ms-tile .chip{display:inline-block;margin-top:1px;font-size:9.5px;font-weight:800;padding:3px 7px;' +
            'border-radius:999px;background:rgba(156,59,46,.14);color:#9C3B2E;line-height:1.25}' +
            '.ms-tile.lock{opacity:.7;border-style:dashed}' +
            '.ms-tile.new{border-color:var(--gold-bright);box-shadow:0 0 0 2px rgba(217,182,90,.28)}' +
            '.ms-tile.new .chip{background:linear-gradient(180deg,#E3C36E,#C79F3F);color:#2A2008}' +
            '.ms-time{display:flex;gap:4px;align-items:center;margin-top:4px;width:100%;padding:0 4px}' +
            '.ms-time input{flex:1;min-width:0;padding:5px 4px;border:1px solid var(--border);border-radius:8px;' +
            'background:var(--card-bg);color:var(--text);font-size:12px;text-align:center}' +
            '.ms-time button{flex:0 0 auto;padding:6px 8px;border-radius:8px;border:0;background:var(--primary);color:#fff;' +
            'font-weight:800;font-size:11px;cursor:pointer}' +
            '.ms-row{display:flex;align-items:center;gap:12px;width:100%;padding:11px 12px;margin-bottom:8px;border:1px solid var(--border);' +
            'border-radius:16px;background:var(--soft-bg);color:inherit;text-align:start;font:inherit;cursor:pointer}' +
            '.ms-row .ic{flex:0 0 auto;width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center;' +
            'background:linear-gradient(145deg,rgba(15,76,58,.08),rgba(199,158,63,.18));box-shadow:inset 0 0 0 1px rgba(184,146,58,.18)}' +
            '.ms-row .mid{flex:1;min-width:0;display:block}' +
            '.ms-row b{display:block;font-size:14px;font-weight:800;line-height:1.3}' +
            '.ms-row small{display:block;font-size:12px;color:var(--text-light);line-height:1.5;margin-top:2px}' +
            '.ms-row .ar{flex:0 0 auto;color:var(--text-light);font-size:16px}' +
            '.ms-back{display:inline-flex;align-items:center;gap:6px;margin:0 2px 8px;padding:8px 12px;border-radius:12px;' +
            'border:1px solid var(--border);background:var(--soft-bg);color:var(--text);font:inherit;font-size:13px;font-weight:700;cursor:pointer}' +
            '.ms-foot{margin:14px 4px 0;font-size:11.5px;color:var(--text-light);line-height:1.7;text-align:center}' +
            '.bottom-nav button{position:relative}' +
            '.ms-dot{position:absolute;top:1px;inset-inline-end:8px;font-size:12px;line-height:1;filter:drop-shadow(0 1px 2px rgba(0,0,0,.35))}' +
            '[data-theme="dark"] .ms-tile .chip{color:#E8A79A}' +
            '[data-theme="dark"] .ms-tile.new .chip{color:#2A2008}' +
            '@media (max-width:359px){.ms-grid{gap:8px}.ms-tile{min-height:104px;padding:10px 4px}.ms-tile .ic{width:40px;height:40px;font-size:21px}}';
        document.head.appendChild(st);
    }

    function seenList() {
        var v = [];
        try { v = JSON.parse(lsGet(pk('moreSeen')) || '[]'); } catch (e) {}
        return Array.isArray(v) ? v : [];
    }
    function markSeen(ids) { try { localStorage.setItem(pk('moreSeen'), JSON.stringify(ids)); } catch (e) {} }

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

    function shell(inner, title, sub) {
        if (box) { box.remove(); box = null; }
        box = document.createElement('div');
        box.id = 'moreSheet'; box.className = 'more-sheet';
        box.innerHTML = '<div class="ms-box">' +
            '<div class="ms-head"><div><div class="ms-t">' + esc(title) + '</div><div class="ms-s">' + esc(sub) + '</div></div>' +
            '<button type="button" class="ms-x" onclick="FQMore.close()" aria-label="Band karein">✕</button></div>' + inner + '</div>';
        document.body.appendChild(box);
    }

    function open() {
        css();
        var d = courseDay(), seen = seenList(), fresh = [], opened = 0;
        var tiles = LEARN.map(function (it) {
            var ok = unlocked(it);
            var state = !ok ? 'lock' : (seen.indexOf(it.id) < 0 ? 'new' : 'open');
            if (ok) opened++;
            if (state === 'new') fresh.push(it.id);
            return tile(it, state);
        }).join('');

        var daily = DAILY.map(function (it) { return tile(it, 'open'); }).join('');
        var nx = nextUnlock();
        var prog = d < 10
            ? '🔒 <b>Pehle 10 din ke alfaz yaad karein</b> — Day ' + Math.min(d, 10) + '/10. Uske baad har 3 din me ek naya dabba khulega.'
            : (nx ? '🎁 <b>Agla dabba: ' + esc(nx.t) + '</b> — Day ' + nx.at + ' (' + Math.max(1, nx.at - d) + ' din baaki). Abhi ' + opened + '/' + LEARN.length + ' khule hain.'
                   : '🎓 <b>Sab khul gaye!</b> Ab Silver (Day 50) aur Gold (Day 90) exam ki tayyari karein.');
        var road = LEARN.map(function (it) { return esc(it.t) + ' Day ' + it.at; }).join(' · ');

        shell(
            '<div class="ms-prog">' + prog + '</div>' +
            '<div class="ms-road">🗓️ ' + road + '</div>' +
            sec('shop', 'NAYA KHULEGA', '🎁') + '<div class="ms-grid">' + tiles + '</div>' +
            sec('arkan', 'ROZ MARRA', '🕌') + '<div class="ms-grid">' + daily + '</div>' +
            sec('gear', 'SETTINGS', '⚙️') +
            '<button type="button" class="ms-row" onclick="FQMore.settings()">' +
                '<span class="ic">' + icon({ qi: 'gear', ic: '⚙️' }) + '</span><span class="mid"><b>Settings</b><small>Backup, install, zubaan, theme, certificate' +
                (isAdmin() ? ' + admin panel' : '') + '</small></span><span class="ar">›</span></button>' +
            '<div class="ms-foot">Sabaq pehle — baaki sab waqt ke saath khulta rehta hai.</div>',
            'More', 'Sab kuch ek jagah'
        );

        if (fresh.length) markSeen(seen.concat(fresh));
        badge();
    }

    function sRow(it) {
        return '<button type="button" class="ms-row" onclick="FQMore.tap(\'' + it.id + '\')">' +
            '<span class="ic">' + icon(it) + '</span><span class="mid"><b>' + esc(it.t) + '</b><small>' + esc(it.s) + '</small></span>' +
            '<span class="ar">›</span></button>';
    }

    function openSettings() {
        css();
        var rows = SET.map(function (it) { return sRow(it); }).join('');
        var adm = isAdmin()
            ? sec('gear', 'ADMIN PANEL', '🛠️') + SET_ADMIN.map(function (it) { return sRow(it); }).join('')
            : '';
        shell(
            '<button type="button" class="ms-back" onclick="FQMore.open()">‹ More</button>' +
            sec('gear', 'APP', '⚙️') + rows + adm +
            '<div class="ms-foot">Backup ke baghair phone badalne par progress ja sakta hai — mahine me ek baar backup lein.</div>',
            'Settings', 'App ki saari settings ek jagah'
        );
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
        if (id === 'exampanel') { if (typeof window.openAdminExam === 'function') window.openAdminExam(); return; }
        if (id === 'admincert') { if (typeof window.handleCertificateClick === 'function') window.handleCertificateClick(); return; }
        if (id === 'delprofile') { if (typeof window.deleteMyProfile === 'function') window.deleteMyProfile(); return; }
        if (id === 'reset') { location.href = 'kill.html'; return; }
    }

    function find(id) {
        var all = LEARN.concat(DAILY, SET, SET_ADMIN);
        for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
        return null;
    }

    window.FQMore = {
        open: open,
        settings: openSettings,
        close: close,
        isOpen: function () { return !!box; },
        tap: function (id) {
            var it = find(id);
            if (it && it.at && !unlocked(it)) {
                var msg = (it.gate && !gatePass())
                    ? '🔒 ' + it.t + ' — pehle 10 din ka checkpoint pass karein (Day ' + it.at + ')'
                    : '🔒 ' + it.t + ' Day ' + it.at + ' par khulega — pehle roz ke 10 alfaz yaad karein';
                toast(msg);
                return;
            }
            close();
            setTimeout(function () { go(id); }, 60);
        },
        remind: function () {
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

    // "More" tab par naye dabbe ka nishaan
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', badge);
    else badge();
})();
