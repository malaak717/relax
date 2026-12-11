/* ============ THE OTHER SIDE — shared engine: layout + gamification ============ */
(function () {
    'use strict';

    const KEY = 'tos_v1';

    // the 7 main pages
    const PAGES = [
        ['index.html', 'Home'],
        ['about.html', 'About'],
        ['services.html', 'Services'],
        ['portfolio.html', 'Portfolio'],
        ['blog.html', 'Blog'],
        ['contact.html', 'Contact'],
        ['faq.html', 'FAQ']
    ];
    // gamification pages, in the Play menu
    const PLAY = [
        ['quiz.html', '🔮 Quiz'],
        ['spin.html', '🎡 Spin'],
        ['arcade.html', '🕹️ Arcade'],
        ['paint.html', '🖌️ Studio'],
        ['quote.html', '✍️ Quotes'],
        ['trivia.html', '🧩 Trivia'],
        ['passport.html', '🎒 Passport']
    ];


    /* ---------- PARTNER DIRECTORY ----------
       One place to manage every outside link. When you sign a collaboration or
       get an affiliate link, replace the url here and every page updates.
       Set  partner: true  to add a "Partner" label once the deal is real. */
    const PARTNERS = {
        netflix:    { name: 'Netflix',        url: 'https://www.netflix.com',          verb: 'Watch on' },
        skyscanner: { name: 'Skyscanner',     url: 'https://www.skyscanner.com',       verb: 'Find flights on' },
        booking:    { name: 'Booking.com',    url: 'https://www.booking.com',          verb: 'Find stays on' },
        goodreads:  { name: 'Goodreads',      url: 'https://www.goodreads.com',        verb: 'Pick a book on' },
        gutenberg:  { name: 'Project Gutenberg', url: 'https://www.gutenberg.org',     verb: 'Read free on' },
        spotify:    { name: 'Spotify',        url: 'https://open.spotify.com',         verb: 'Listen on' },
        duolingo:   { name: 'Duolingo',       url: 'https://www.duolingo.com',         verb: 'Learn on' },
        alltrails:  { name: 'AllTrails',      url: 'https://www.alltrails.com',        verb: 'Find a trail on' },
        allrecipes: { name: 'Allrecipes',     url: 'https://www.allrecipes.com',       verb: 'Find a recipe on' },
        meetup:     { name: 'Meetup',         url: 'https://www.meetup.com',           verb: 'Find a group on' },
        justin:     { name: 'JustinGuitar',   url: 'https://www.justinguitar.com',     verb: 'Learn on' },
        stellarium: { name: 'Stellarium Web', url: 'https://stellarium-web.org',       verb: 'Explore the sky on' }
    };

    /* ---------- PHOTOS ----------
       One place for every picture (services, case studies, blog posts).
       Value = Unsplash photo id. If a photo ever fails to load, the card shows
       an illustrated scene instead, so nothing is ever left empty. */
    const U = id => 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=700&q=70';
    const PHOTOS = {
        // services
        pottery: '1565193566173-7a0ee3dbe261', paint: '1513364776144-60967b0f800f', postcard: '1455390582262-044cdead277a',
        chords: '1510915361894-db8b60106cb1', cook: '1556910103-1c02745aae4d', hike: '1464822759023-fed622ff2c3b',
        route: '1469854523086-cc02fe5d8800', yes: '1492684223066-81342ee5ff30', sport: '1522163182402-834f871fd851',
        coffee: '1445116572660-236099ec97a0', phonefree: '1500382017468-9049fed747ef', stars: '1519681393784-d120267933ba',
        movie: '1536440136628-849c177e76a1', trip: '1488646953014-85cb44e25828', book: '1481627834876-b7833e8f5570',
        album: '1511671782779-c97d3d27a1d4', language: '1546410531-bb4caa6b424d', digipaint: '1460661419201-fd4cecdf8a8b',
        quote: '1471107340929-a87cd0f5b5f3',
        // portfolio case studies
        'case-maya': '1565193566173-7a0ee3dbe261', 'case-omar': '1510915361894-db8b60106cb1', 'case-lena': '1551632811-561732d1e306',
        'case-sam': '1492684223066-81342ee5ff30', 'case-priya': '1500382017468-9049fed747ef', 'case-studio': '1522071820081-009f0129c71c',
        // blog posts
        'post-hard': '1501504905252-473c47e087f8', 'post-pottery': '1565193566173-7a0ee3dbe261', 'post-route': '1500530855697-b586d89ba3ee',
        'post-chords': '1510915361894-db8b60106cb1', 'post-phone': '1512941937669-90a1b58e7e9c', 'post-hike': '1506905925346-21bda4d32df4'
    };
    const COLORS = { creative: '#C77D5A', adventure: '#3E6B55', relaxing: '#7F98A3', team: '#C9A24B' };

    // illustrated scene (data URI), used if a photo cannot load
    function art(emoji, cls) {
        const c = COLORS[cls] || '#6C8573';
        const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c + '" stop-opacity=".75"/><stop offset="1" stop-color="' + c + '"/></linearGradient></defs>' +
            '<rect width="700" height="500" fill="url(#g)"/><circle cx="560" cy="120" r="70" fill="#F8F3E9" opacity=".35"/><circle cx="130" cy="90" r="40" fill="#F8F3E9" opacity=".2"/>' +
            '<path d="M0 360 Q 150 280 300 350 T 700 330 V500 H0Z" fill="#203D33" opacity=".25"/><path d="M0 420 Q 200 350 380 420 T 700 400 V500 H0Z" fill="#203D33" opacity=".35"/>' +
            '<text x="350" y="290" font-size="150" text-anchor="middle">' + emoji + '</text></svg>';
        return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
    }
    function imgFallback(img) { img.onerror = null; img.src = art(img.dataset.e, img.dataset.c); }

    // picture for any item (experience, case study, post): emoji base + photo on top
    function pic(item, cls) {
        cls = cls || item.cat;
        const id = PHOTOS[item.id];
        const src = item.img || (id ? U(id) : art(item.emoji, cls));
        return '<div class="ph ' + cls + '">' + item.emoji + '</div>' +
            '<img src="' + src + '" alt="' + (item.tag || item.title || '') + '" loading="lazy" data-e="' + item.emoji + '" data-c="' + cls + '" onerror="TOS.imgFallback(this)">';
    }

    const EXPERIENCES = [
        { id: 'pottery', cat: 'creative', emoji: '🏺', title: 'Make Something', tag: 'Pottery', desc: 'Shape a small bowl or mug with your own hands. Wobbly is the whole point.', xp: 40, diff: 2, time: '90 min', partners: ['meetup'] },
        { id: 'paint', cat: 'creative', emoji: '🎨', title: 'Create Something', tag: 'Painting', desc: 'Grab any paint, any paper. No subject, no rules. Fill the page in 20 minutes.', xp: 30, diff: 1, time: '30 min' },
        { id: 'postcard', cat: 'creative', emoji: '✉️', title: 'Write to Future You', tag: 'Letter', desc: 'Write a postcard to yourself one year from now. Seal it. Hide it somewhere clever.', xp: 20, diff: 1, time: '15 min' },
        { id: 'chords', cat: 'creative', emoji: '🎸', title: 'Learn 3 Chords', tag: 'Music', desc: 'Pick any instrument and learn three chords. Three chords is enough to play a hundred songs.', xp: 35, diff: 2, time: '45 min', partners: ['justin'] },
        { id: 'cook', cat: 'creative', emoji: '🍜', title: 'Cook Somewhere Else', tag: 'Cooking', desc: 'Cook a dish from a country you have never been to. Bonus points for a strange ingredient.', xp: 30, diff: 2, time: '60 min', partners: ['allrecipes'] },
        { id: 'hike', cat: 'adventure', emoji: '⛰️', title: 'Go Somewhere', tag: 'Hiking', desc: 'Pick a trail, a hill or a rooftop you have never visited and watch the sun come up from there.', xp: 50, diff: 3, time: 'Half day', partners: ['alltrails'] },
        { id: 'route', cat: 'adventure', emoji: '🧭', title: 'Take the Long Way', tag: 'Wander', desc: 'Go home a different way today. Notice three things you have never noticed before.', xp: 20, diff: 1, time: '20 min' },
        { id: 'yes', cat: 'adventure', emoji: '🎟️', title: 'Say Yes Once', tag: 'Social', desc: 'The next invitation that scares you a little? Say yes. Just once. See what happens.', xp: 40, diff: 3, time: 'An evening' },
        { id: 'sport', cat: 'adventure', emoji: '🏄', title: 'Try a New Sport', tag: 'Sport', desc: 'Climbing, paddleboarding, fencing, anything. Be a beginner on purpose.', xp: 45, diff: 3, time: '2 hours', partners: ['meetup'] },
        { id: 'coffee', cat: 'relaxing', emoji: '☕', title: 'Slow Down', tag: 'Coffee', desc: 'Make a hot drink and drink it without a screen. Watch the steam. Do nothing else.', xp: 20, diff: 1, time: '15 min' },
        { id: 'phonefree', cat: 'relaxing', emoji: '📵', title: 'One Phone-Free Hour', tag: 'Unplug', desc: 'Put your phone in another room for one full hour. Notice what your mind reaches for.', xp: 25, diff: 2, time: '60 min' },
        { id: 'stars', cat: 'relaxing', emoji: '🌌', title: 'Watch the Sky', tag: 'Stargazing', desc: 'Lie down outside after dark and look up for ten minutes. Count how many stars you can find.', xp: 30, diff: 1, time: '30 min', partners: ['stellarium'] }
,
        { id: 'movie', cat: 'relaxing', emoji: '🎬', title: 'Movie Night', tag: 'Watch', desc: 'Pick a film from a country you have never watched anything from. Phone away, lights low, watch it to the end.', xp: 25, diff: 1, time: '2 hours', partners: ['netflix'] },
        { id: 'trip', cat: 'adventure', emoji: '✈️', title: 'Book a Trip', tag: 'Travel', desc: 'Pick a place that makes your stomach flip a little and book it. Even a weekend counts. A booked trip is a promise to your other side.', xp: 60, diff: 3, time: '45 min', partners: ['skyscanner', 'booking'] },
        { id: 'book', cat: 'relaxing', emoji: '📖', title: 'Read a Book', tag: 'Reading', desc: 'Choose a book outside your usual shelf and read the first 30 pages. Keep going only if it grabs you.', xp: 30, diff: 1, time: '45 min', partners: ['goodreads', 'gutenberg'] },
        { id: 'album', cat: 'relaxing', emoji: '🎧', title: 'Album Start to Finish', tag: 'Music', desc: 'Play one full album in order, no skipping, no scrolling. Let it be the only thing you do.', xp: 20, diff: 1, time: '45 min', partners: ['spotify'] },
        { id: 'language', cat: 'creative', emoji: '🗣️', title: 'Learn 10 Words', tag: 'Language', desc: 'Pick a language you have never studied and learn ten words. Say them out loud to someone.', xp: 30, diff: 2, time: '30 min', partners: ['duolingo'] },
        { id: 'digipaint', cat: 'creative', emoji: '🖌️', title: 'Paint on Screen', tag: 'Digital art', desc: 'Open our Studio, take the daily prompt and paint it. Free brush or pixel mode. Finish it to earn the stamp.', xp: 30, diff: 1, time: '20 min', onsite: 'paint.html' },
        { id: 'quote', cat: 'creative', emoji: '✍️', title: 'Write Your Own Quote', tag: 'Writing', desc: 'Tell us the kind of quote and how you feel. We hand you prompts, words and starters, and you write a quote that is truly yours.', xp: 30, diff: 1, time: '15 min', onsite: 'quote.html' }
    ];

    const BADGES = [
        { id: 'firststep', icon: '👣', name: 'First Step', desc: 'Start your journey', test: s => s.xp > 0 },
        { id: 'mapmaker', icon: '🗺️', name: 'Map Maker', desc: 'Visit all 7 pages', test: s => PAGES.every(p => s.visited.includes(p[0])) },
        { id: 'doer', icon: '✅', name: 'Doer', desc: 'Complete 1 experience', test: s => s.done.length >= 1 },
        { id: 'adventurer', icon: '🧗', name: 'Adventurer', desc: 'Complete 5 experiences', test: s => s.done.length >= 5 },
        { id: 'allrounder', icon: '🌈', name: 'All-Rounder', desc: 'Finish one of each type', test: s => ['creative', 'adventure', 'relaxing'].every(c => s.done.some(id => (EXPERIENCES.find(e => e.id === id) || {}).cat === c)) },
        { id: 'selfaware', icon: '🔮', name: 'Self-Aware', desc: 'Take the quiz', test: s => !!s.quiz },
        { id: 'lucky', icon: '🎡', name: 'Lucky Spinner', desc: 'Spin the wheel 5 times', test: s => s.spins >= 5 },
        { id: 'gamer', icon: '🕹️', name: 'Player One', desc: 'Play all 6 arcade games', test: s => ['memory', 'bubble', 'simon', 'word', 'tiles', 'dest'].every(g => s.games.played.includes(g)) },
        { id: 'memory', icon: '🧠', name: 'Elephant Brain', desc: 'Win Memory in 14 moves or less', test: s => s.games.memoryBest !== null && s.games.memoryBest <= 14 },
        { id: 'sharp', icon: '🎯', name: 'Sharpshooter', desc: 'Score 20+ in Bubble Pop', test: s => s.games.bubbleBest >= 20 },
        { id: 'simon', icon: '🎵', name: 'Pattern Pro', desc: 'Reach round 8 in Simon', test: s => s.games.simonBest >= 8 },
        { id: 'wordy', icon: '🔤', name: 'Word Wizard', desc: 'Unscramble 5 out of 5 words', test: s => s.games.wordBest >= 5 },
        { id: 'tiles', icon: '🔢', name: 'Tile Master', desc: 'Reach the 512 tile in Merge Drop', test: s => s.games.tileBest >= 512 },
        { id: 'globe', icon: '🌍', name: 'Globetrotter', desc: 'Score 12+ in Mystery Destination', test: s => s.games.destBest >= 12 },
        { id: 'quoter', icon: '✍️', name: 'Wordsmith', desc: 'Write your own quote', test: s => s.myQuotes.length >= 1 },
        { id: 'brainy', icon: '🧩', name: 'Trail Brain', desc: 'Score 5+ in Trivia', test: s => s.games.triviaBest >= 5 },
        { id: 'artist', icon: '🖼️', name: 'Digital Artist', desc: 'Finish a painting in the Studio', test: s => s.paintings >= 1 },
        { id: 'connector', icon: '🔗', name: 'Connector', desc: 'Open 3 partner links', test: s => s.partnerOpened.length >= 3 },
        { id: 'writer', icon: '📓', name: 'Storyteller', desc: 'Write 3 journal entries', test: s => s.journal.length >= 3 },
        { id: 'bookworm', icon: '📚', name: 'Bookworm', desc: 'Read 3 blog posts', test: s => s.read.filter(r => r.indexOf('post-') === 0).length >= 3 },
        { id: 'streak', icon: '🔥', name: 'On Fire', desc: 'Visit 3 days in a row', test: s => s.streak >= 3 },
        { id: 'level5', icon: '👑', name: 'Pathfinder', desc: 'Reach level 5', test: s => levelOf(s.xp) >= 5 },
        { id: 'secret', icon: '🗝️', name: 'Secret Keeper', desc: 'Find the hidden secret', test: s => s.secret }
    ];

    const TITLES = ['Curious', 'Wanderer', 'Explorer', 'Trailblazer', 'Pathfinder', 'Voyager', 'Legend'];

    const DEFAULT = {
        xp: 0, name: '', visited: [], done: [], badges: [], quiz: null, spins: 0,
        games: { memoryBest: null, bubbleBest: 0, simonBest: 0, wordBest: 0, triviaBest: 0, tileBest: 0, tileScore: 0, destBest: 0, played: [] },
        journal: [], streak: 0, lastDay: '', dailyDone: '', secret: false, hello: false, read: [], paintings: 0, partnerOpened: [], myQuotes: [], photo: ''
    };

    function levelOf(xp) { return Math.floor(xp / 100) + 1; }
    function titleOf(xp) { return TITLES[Math.min(levelOf(xp) - 1, TITLES.length - 1)]; }
    function today() {
        const d = new Date();
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }

    function load() {
        const base = JSON.parse(JSON.stringify(DEFAULT));
        try {
            const saved = JSON.parse(localStorage.getItem(KEY));
            if (saved) {
                Object.assign(base, saved);
                base.games = Object.assign(JSON.parse(JSON.stringify(DEFAULT.games)), saved.games || {});
            }
        } catch (e) { /* storage blocked: run in-memory */ }
        return base;
    }

    let S = load();
    const listeners = [];

    function save() {
        try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ }
        renderHUD();
        listeners.forEach(fn => fn(S));
    }

    /* ---------- toasts & confetti ---------- */

    function toast(html, big) {
        let box = document.querySelector('.toasts');
        if (!box) { box = document.createElement('div'); box.className = 'toasts'; document.body.appendChild(box); }
        const t = document.createElement('div');
        t.className = 'toast' + (big ? ' big' : '');
        t.innerHTML = html;
        box.appendChild(t);
        setTimeout(() => t.remove(), 3700);
    }

    function confetti(n) {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        n = n || 90;
        const c = document.createElement('canvas');
        c.className = 'confetti';
        document.body.appendChild(c);
        const x = c.getContext('2d');
        c.width = innerWidth; c.height = innerHeight;
        const cols = ['#203D33', '#6C8573', '#C9A24B', '#C77D5A', '#D8D9C6', '#7F98A3'];
        const p = Array.from({ length: n }, () => ({
            x: innerWidth / 2, y: innerHeight / 3, vx: (Math.random() - .5) * 15, vy: Math.random() * -12 - 3,
            s: Math.random() * 7 + 5, c: cols[(Math.random() * cols.length) | 0], r: Math.random() * 6, vr: (Math.random() - .5) * .4
        }));
        let t = 0;
        (function f() {
            x.clearRect(0, 0, c.width, c.height);
            p.forEach(q => {
                q.vy += .35; q.x += q.vx; q.y += q.vy; q.r += q.vr;
                x.save(); x.translate(q.x, q.y); x.rotate(q.r); x.fillStyle = q.c; x.fillRect(-q.s / 2, -q.s / 2, q.s, q.s * .6); x.restore();
            });
            if (++t < 120) requestAnimationFrame(f); else c.remove();
        })();
    }

    /* ---------- XP / badges ---------- */

    function checkBadges() {
        let found = true;
        while (found) {
            found = false;
            BADGES.forEach(b => {
                if (!S.badges.includes(b.id) && b.test(S)) {
                    S.badges.push(b.id);
                    S.xp += 10;
                    found = true;
                    toast('🏅 Badge unlocked: <b>' + b.name + '</b> (+10 XP)', true);
                    confetti(60);
                }
            });
        }
    }

    function addXP(n, why) {
        const before = levelOf(S.xp);
        S.xp += n;
        toast('+' + n + ' XP · ' + (why || 'Nice!'));
        checkBadges();
        const after = levelOf(S.xp);
        if (after > before) {
            toast('⬆️ Level ' + after + ': <b>' + titleOf(S.xp) + '</b>', true);
            confetti(140);
        }
        save();
    }

    function complete(id) {
        const e = EXPERIENCES.find(x => x.id === id);
        if (!e || S.done.includes(id)) return false;
        S.done.push(id);
        addXP(e.xp, e.title + ' complete');
        return true;
    }

    /* ---------- helpers for pages ---------- */

    // record that someone clicked through to a partner (one XP reward per experience)
    function openPartner(expId, partnerKey) {
        if (!S.partnerOpened.includes(expId)) {
            S.partnerOpened.push(expId);
            addXP(5, 'Explored ' + (PARTNERS[partnerKey] || {}).name);
        } else { save(); }
    }

    // partner + on-site buttons for an experience (used by Services and Spin)
    function actionsHTML(e) {
        let html = '';
        if (e.onsite) html += '<a class="main-button go" href="' + e.onsite + '">' + (e.id === 'quote' ? '✍️ Write it on our site →' : '🖌️ Do it on our site →') + '</a>';
        (e.partners || []).forEach(function (k) {
            const P = PARTNERS[k];
            html += '<a class="ghost-button go" data-p="' + k + '" href="' + P.url + '" target="_blank" rel="noopener noreferrer sponsored">' + P.verb + ' ' + P.name + ' ↗</a>';
        });
        return html;
    }
    function wireActions(root, e) {
        root.querySelectorAll('a[data-p]').forEach(function (a) {
            a.onclick = function () { openPartner(e.id, a.dataset.p); };
        });
    }

    function media(e) { return pic(e, e.cat); }

    function onUpdate(fn) { listeners.push(fn); fn(S); }

    /* ---------- layout injection ---------- */

    const here = location.pathname.split('/').pop() || 'index.html';

    function buildLayout() {
        const header = document.createElement('header');
        header.className = 'navbar';
        header.innerHTML =
            '<a href="index.html" class="logo">✧ THE OTHER SIDE.</a>' +
            '<nav id="nav">' + PAGES.map(p => '<a href="' + p[0] + '"' + (p[0] === here ? ' class="active"' : '') + '>' + p[1] + '</a>').join('') +
            '<div class="dropdown' + (PLAY.some(p => p[0] === here) ? ' active' : '') + '"><button class="drop-btn" id="drop-btn" aria-haspopup="true">🎮 Play ▾</button><div class="drop-menu">' +
            PLAY.map(p => '<a href="' + p[0] + '"' + (p[0] === here ? ' class="active"' : '') + '>' + p[1] + '</a>').join('') + '</div></div></nav>' +
            '<a class="hud" href="passport.html" title="Open your passport"><span>Lv <b id="hud-lvl">1</b></span><span class="hud-bar"><i id="hud-fill"></i></span><span><b id="hud-xp">0</b> XP</span></a>' +
            '<button class="burger" id="burger" aria-label="Menu">☰</button>';
        document.body.prepend(header);

        const footer = document.createElement('footer');
        footer.innerHTML = '<p>THE OTHER SIDE © 2026 · <a href="faq.html#privacy">Privacy</a> · <a href="faq.html">FAQ</a> · <a href="contact.html">Contact</a></p><p>There\'s always another side to discover. <span class="star" id="secret-star">✧</span></p>';
        document.body.appendChild(footer);

        document.getElementById('burger').onclick = () => document.getElementById('nav').classList.toggle('open');
        const dd = document.querySelector('.dropdown');
        document.getElementById('drop-btn').onclick = e => { e.stopPropagation(); dd.classList.toggle('open'); };
        document.addEventListener('click', () => dd.classList.remove('open'));
        addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 10), { passive: true });
    }

    function renderHUD() {
        const l = document.getElementById('hud-lvl');
        if (!l) return;
        l.textContent = levelOf(S.xp);
        document.getElementById('hud-xp').textContent = S.xp;
        document.getElementById('hud-fill').style.width = (S.xp % 100) + '%';
    }

    function secretFound() {
        if (S.secret) return;
        S.secret = true;
        addXP(50, 'You found the secret!');
        confetti(200);
    }

    function wireExtras() {
        // reveal on scroll
        const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
        document.querySelectorAll('.reveal').forEach(el => io.observe(el));

        // sparkle trail
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            let last = 0;
            addEventListener('mousemove', e => {
                const now = Date.now();
                if (now - last < 70) return;
                last = now;
                const s = document.createElement('span');
                s.className = 'sparkle'; s.textContent = '✧';
                s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
                document.body.appendChild(s);
                setTimeout(() => s.remove(), 800);
            });
        }

        // secrets: konami code + footer star x7
        const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
        let pos = 0;
        addEventListener('keydown', e => {
            const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
            pos = k === code[pos] ? pos + 1 : (k === code[0] ? 1 : 0);
            if (pos === code.length) { pos = 0; secretFound(); }
        });
        let taps = 0;
        document.getElementById('secret-star').addEventListener('click', () => { if (++taps >= 7) { taps = 0; secretFound(); } });
    }

    function trackVisit() {
        const d = today();
        if (S.lastDay !== d) {
            const y = new Date(); y.setDate(y.getDate() - 1);
            const yd = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
            S.streak = S.lastDay === yd ? S.streak + 1 : 1;
            S.lastDay = d;
        }
        if (!S.visited.includes(here)) {
            S.visited.push(here);
            addXP(10, 'New page discovered');
        } else {
            checkBadges();
            save();
        }
    }

    function reset() {
        try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
        location.reload();
    }

    document.addEventListener('DOMContentLoaded', () => {
        buildLayout();
        renderHUD();
        wireExtras();
        trackVisit();
    });

    window.TOS = {
        get state() { return S; },
        EXPERIENCES, BADGES, PAGES, PLAY, TITLES, PARTNERS, openPartner, pic, imgFallback, actionsHTML, wireActions,
        levelOf, titleOf, today, addXP, complete, toast, confetti, media, onUpdate, save, reset
    };
})();
