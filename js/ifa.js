/* =====================================================================
   IFÁ · Fowobaje David's portfolio assistant
   ---------------------------------------------------------------------
   Runs entirely in the browser. No API key, no server, no cost.

   To add or change what IFÁ knows, edit BRAIN below. Each entry is:
     id  : unique name
     k   : keywords/phrases that should route a question here.
           Multi-word entries are treated as phrases and score higher.
     a   : the answer (HTML string, or a function returning one)
   The matcher normalises the question, expands synonyms, light-stems
   each token, then scores every entry. Highest scorer above the
   thresholds wins.
   ===================================================================== */

(function () {
    'use strict';

    /* ---------------------------------------------------------------
       1. THE BRAIN
       --------------------------------------------------------------- */

    const PROFILE = {
        name: 'Fowobaje David',
        email: 'fowobajedavid6@gmail.com',
        github: 'https://github.com/Fowobaje-David',
        linkedin: 'https://www.linkedin.com/in/fowobaje-david/'
    };

    const BRAIN = [
        {
            id: 'greeting',
            k: ['hi', 'hey', 'hello', 'yo', 'sup', 'howdy', 'good morning', 'good evening', 'good afternoon', 'wagwan'],
            a: `<p>Hey, I'm <strong>IFÁ</strong>, David's assistant. Ask me about his work, his stack, the projects on this page, or how to reach him.</p>`
        },
        {
            id: 'who-is-ifa',
            k: ['who are you', 'what are you', 'ifa', 'your name', 'about you', 'what is ifa', 'who is ifa', 'bot', 'assistant', 'ai'],
            a: `<p>I'm <strong>IFÁ</strong>, named after the Yorùbá system of knowledge and divination. Fitting, since my whole job is answering questions.</p>
                <p>I run locally in your browser from a set of notes David wrote. No server, no tracking. If I don't know something, he's one email away.</p>`
        },
        {
            id: 'identity',
            k: ['who is david', 'who is he', 'who is fowobaje', 'about david', 'about him',
                'tell me about him', 'tell me about david', 'introduce', 'summary', 'bio',
                'biography', 'background'],
            a: `<p><strong>Fowobaje David</strong> is a <strong>Design Engineer</strong>. He does the UI/UX <em>and</em> writes the code that ships it.</p>
                <p>He's also a fullstack software engineer, working mostly in <code>C#</code>. Currently at <strong>CoralPay</strong> and <strong>Bitnob</strong>.</p>
                <p>Short version: he sits in the gap between design and engineering, which is exactly where most products quietly fall apart.</p>`
        },
        {
            id: 'role',
            k: ['role', 'title', 'design engineer', 'what does he do', 'what do you do',
                'job title', 'position', 'profession', 'occupation', 'career'],
            a: `<p>He wears three hats that are really one:</p>
                <ul>
                    <li><strong>Design Engineer</strong>: the bridge role, designing the interface then building it</li>
                    <li><strong>UI/UX Designer</strong>: flows, design systems, prototypes</li>
                    <li><strong>Fullstack / Software Engineer</strong>: frontend through to services and data</li>
                </ul>
                <p>The point of combining them is that nothing gets lost in handoff.</p>`
        },
        {
            id: 'work',
            k: ['where does he work', 'work', 'works', 'working', 'company', 'companies', 'employer', 'employed', 'currently', 'right now', 'job', 'coralpay', 'coral pay', 'bitnob', 'bit nob'],
            a: `<p>Two places right now:</p>
                <ul>
                    <li><strong>CoralPay</strong>: payment infrastructure. Heavy <code>C#</code>/.NET, the kind of systems where correctness is not optional.</li>
                    <li><strong>Bitnob</strong>: bitcoin-native financial products. Design and build.</li>
                </ul>
                <p>Both are fintech, which is why so much of his work is about making genuinely complex things feel simple.</p>`
        },
        {
            id: 'csharp',
            k: ['c#', 'csharp', 'dotnet', '.net', 'asp.net', 'aspnet', 'main language',
                'primary language', 'favourite language', 'favorite language', 'what language',
                'entity framework', 'blazor'],
            a: `<p><code>C#</code> is his primary language. It's what he writes most days.</p>
                <p>Around it: <strong>.NET / ASP.NET Core</strong> for services and APIs, <strong>Entity Framework</strong> for data access, and <strong>SQL Server</strong> or <strong>PostgreSQL</strong> underneath.</p>
                <p>A designer's eye paired with a C# backend background is a slightly unusual combination, and it's the reason he can own a feature end to end.</p>`
        },
        {
            id: 'stack',
            k: ['stack', 'tech stack', 'technologies', 'tools', 'tech', 'skills', 'languages', 'what does he use', 'frameworks', 'toolkit', 'expertise'],
            a: `<p>The working set:</p>
                <ul>
                    <li><strong>Languages</strong>: C#, TypeScript, JavaScript, SQL, Python</li>
                    <li><strong>Backend</strong>: .NET, ASP.NET Core, Entity Framework, PostgreSQL, SQL Server, Redis</li>
                    <li><strong>Frontend</strong>: React, Next.js, Tailwind, Blazor</li>
                    <li><strong>Design</strong>: Figma, Framer, design systems, prototyping</li>
                    <li><strong>Tools</strong>: Docker, Git, Azure, GitHub Actions</li>
                </ul>
                <p>C# is the centre of gravity.</p>`
        },
        {
            id: 'frontend',
            k: ['frontend', 'front end', 'react', 'nextjs', 'next.js', 'client side', 'javascript', 'typescript', 'tailwind', 'css', 'html'],
            a: `<p>Frontend is <strong>React</strong> and <strong>Next.js</strong> with TypeScript, styled with Tailwind, plus <strong>Blazor</strong> when the project is already deep in .NET.</p>
                <p>Because he designs as well as builds, the frontend work tends to be unusually close to the intended design. No "close enough" implementations.</p>`
        },
        {
            id: 'backend',
            k: ['backend', 'back end', 'server', 'api', 'apis', 'database', 'databases', 'sql', 'postgres', 'postgresql', 'redis', 'architecture', 'infrastructure'],
            a: `<p>Backend is <strong>.NET / ASP.NET Core</strong> in C#: REST APIs, service layers, background jobs.</p>
                <p>Data sits in <strong>PostgreSQL</strong> or <strong>SQL Server</strong> via Entity Framework, with <strong>Redis</strong> for caching. Containerised with Docker, deployed through GitHub Actions.</p>
                <p>He cares a lot about clean architecture: clear boundaries, sane naming, code the next person can actually read.</p>`
        },
        {
            id: 'design',
            k: ['design', 'designs', 'designer', 'designing', 'ui', 'ux', 'ui/ux', 'user experience',
                'user interface', 'interface', 'figma', 'framer', 'design system', 'design systems',
                'prototype', 'prototyping', 'visual', 'branding', 'typography'],
            a: `<p>Yes. UI/UX is half of what he does, not a side interest.</p>
                <p>He works in <strong>Figma</strong> and <strong>Framer</strong>: user flows, interface design, design systems, and interactive prototypes. Then he builds them.</p>
                <p>His bias is toward interfaces that get out of the way: honest typography, real hierarchy, and no decoration that isn't doing a job.</p>`
        },
        {
            id: 'projects',
            // Nudged below 1 so a question naming a specific project wins the
            // tie against this generic index entry.
            w: 0.9,
            k: ['projects', 'project', 'work samples', 'portfolio', 'built', 'build', 'shipped',
                'made', 'selected works', 'what has he built'],
            a: `<p>Six selected pieces are on this page:</p>
                <ul>
                    <li><strong>BitVault</strong>: inventory management for Bitnob, with plain-English stock search</li>
                    <li><strong>LegendPay</strong>: bills, subscriptions and rewards in one wallet</li>
                    <li><strong>Pínówó</strong>: split expenses in Bitcoin and USDT, reconciled to USD</li>
                    <li><strong>GENALTÉ</strong>: futuristic Nigerian streetwear commerce</li>
                    <li><strong>Nerdiness</strong>: platform for a tech &amp; financial services firm</li>
                    <li><strong>Pure Bloom</strong>: organic skincare storefront</li>
                </ul>
                <p>Ask me about any one by name. More on <a href="${PROFILE.github}" target="_blank" rel="noopener">GitHub</a>.</p>`
        },
        {
            id: 'bitvault',
            k: ['bitvault', 'bit vault', 'inventory', 'stock', 'inventory management'],
            a: `<p><strong>BitVault</strong> is inventory management built for Bitnob.</p>
                <p>Instead of hunting through tables, you ask a plain-English question like <em>"what's running low on stock?"</em> and get an answer. Categories and full inventory browsing sit behind the same search surface.</p>
                <p>Dark, dense, built for people who live in it all day. <a href="https://bitnob-inventory.vercel.app" target="_blank" rel="noopener">See it live →</a></p>`
        },
        {
            id: 'legendpay',
            k: ['legendpay', 'legend pay', 'bills', 'bill payment', 'utility', 'utilities',
                'subscriptions', 'wallet', 'rewards', 'airtime'],
            a: `<p><strong>LegendPay</strong> puts every recurring bill behind one wallet. "All your bills, one wallet, zero stress."</p>
                <p>It automates utility payments, manages subscriptions, and pays out rewards on spend, aimed at Nigerian lifestyle expenses. The dashboard covers wallet balance, upcoming bills, renewals, and a spending breakdown by category.</p>
                <p>Fintech product design plus the front-end build. It's the kind of dense, data-heavy UI that only works if the hierarchy is right.</p>`
        },
        {
            id: 'pinowo',
            k: ['pinowo', 'pínówó', 'split expenses', 'expense', 'expenses', 'crypto', 'bitcoin', 'btc', 'usdt', 'stablecoin', 'settle', 'splitting'],
            a: `<p><strong>Pínówó</strong> solves a real annoyance: splitting group expenses when everyone paid in a different currency.</p>
                <p>Log an expense in BTC or USDT and it's snapshotted at the live rate, then reconciled to a common USD reference. Balances update in real time; one tap marks a debt settled.</p>
                <p>No math, no spreadsheets, which was the whole design brief.</p>`
        },
        {
            id: 'genalte',
            k: ['genalte', 'genalté', 'streetwear', 'fashion', 'clothing', 'ecommerce', 'e-commerce', 'store', 'shop', 'commerce'],
            a: `<p><strong>GENALTÉ</strong> is futuristic Nigerian streetwear. "Unapologetically bold" is literally the tagline.</p>
                <p>The design had to be as loud as the clothes: heavy type, red-to-white gradients on black, high contrast throughout. Full commerce front-end with collections, search, and cart.</p>
                <p>A good example of range. This and <strong>Pure Bloom</strong> are the same engineer, opposite ends of the spectrum.</p>`
        },
        {
            id: 'nerdiness',
            k: ['nerdiness', 'academy', 'financial services', 'corporate', 'platform'],
            a: `<p><strong>Nerdiness</strong> is a platform for a technology and financial services firm, covering academy, financials, projects, and account management under one identity.</p>
                <p>The interesting part was the design system: a deep plum brand with a modular grid motif, applied consistently across quite different sections.</p>`
        },
        {
            id: 'purebloom',
            k: ['pure bloom', 'purebloom', 'skincare', 'organic', 'beauty', 'cosmetics'],
            a: `<p><strong>Pure Bloom</strong> is an organic, cruelty-free skincare storefront.</p>
                <p>Soft editorial layout, warm cream palette, generous whitespace. The interface deliberately stays out of the way of the product photography. Branding and UI both.</p>`
        },
        {
            id: 'experience',
            k: ['experience', 'years', 'how long', 'seniority', 'senior', 'junior', 'level', 'been coding', 'started'],
            a: `<p><strong>3+ years</strong> professionally, with <strong>30+ shipped projects</strong> behind him.</p>
                <p>The unusual bit isn't the number of years, it's the span. Most engineers pick design or backend. He's been doing both the whole time, which is why he ends up owning features end to end.</p>`
        },
        {
            id: 'philosophy',
            k: ['philosophy', 'approach', 'how does he work', 'process', 'style', 'principles', 'values', 'believe', 'thinking', 'mindset', 'workflow'],
            a: `<p>One idea, applied stubbornly: <strong>the person using the product should never have to think about the complexity underneath.</strong></p>
                <p>In practice that means clean architecture, honest typography, and no decoration that isn't earning its place. He'd rather ship something simple that holds up than something clever that doesn't.</p>
                <p>And he tests in the real world. A design that only works in the mockup isn't finished.</p>`
        },
        {
            id: 'strengths',
            // "hire"/"hiring" tokens belong to the contact entry, so this one
            // leans on phrases and its own distinctive words instead.
            k: ['why should i hire', 'why should', 'why him', 'what makes him', 'worth hiring',
                'strengths', 'good at', 'best at', 'strong', 'unique', 'stand out', 'different',
                'special', 'value', 'sell'],
            a: `<p>The honest pitch: <strong>he removes the handoff.</strong></p>
                <p>Most teams lose fidelity between the designer and the engineer. David does both, so the thing that ships is the thing that was designed, and design decisions get made by someone who knows what they'll cost to build.</p>
                <p>Add a real C#/.NET backend background and you get someone who can take a feature from a blank Figma file to production.</p>`
        },
        {
            id: 'contact',
            k: ['contact', 'reach', 'email', 'get in touch', 'hire', 'hiring', 'available', 'availability', 'freelance', 'work together', 'talk', 'message', 'connect', 'dm', 'mail'],
            a: `<p>Easiest route is email. He actually reads it:</p>
                <ul>
                    <li><a href="mailto:${PROFILE.email}">${PROFILE.email}</a></li>
                    <li><a href="${PROFILE.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li>
                    <li><a href="${PROFILE.github}" target="_blank" rel="noopener">GitHub</a></li>
                </ul>
                <p>He's open to interesting projects and conversations, especially design engineering, fullstack, or fintech work.</p>`
        },
        {
            id: 'github',
            k: ['github', 'git hub', 'code', 'repos', 'repositories', 'open source', 'source code'],
            a: `<p>Code lives here: <a href="${PROFILE.github}" target="_blank" rel="noopener">github.com/Fowobaje-David</a>.</p>
                <p>Worth noting that a lot of his best work is behind company auth at CoralPay and Bitnob, so the public repos are only part of the picture.</p>`
        },
        {
            id: 'linkedin',
            k: ['linkedin', 'linked in', 'social', 'twitter', 'x', 'profile'],
            a: `<p><a href="${PROFILE.linkedin}" target="_blank" rel="noopener">LinkedIn</a> is the best place for the professional history.</p>
                <p>For anything faster, just email <a href="mailto:${PROFILE.email}">${PROFILE.email}</a>.</p>`
        },
        {
            id: 'resume',
            k: ['resume', 'cv', 'curriculum', 'download'],
            a: `<p>There's no CV on the site yet. Email <a href="mailto:${PROFILE.email}">${PROFILE.email}</a> and he'll send the current one.</p>
                <p>In the meantime, the <a href="#projects">Selected Works</a> section and <a href="${PROFILE.linkedin}" target="_blank" rel="noopener">LinkedIn</a> cover most of it.</p>`
        },
        {
            id: 'location',
            k: ['where', 'location', 'based', 'live', 'lives', 'country', 'city', 'remote', 'timezone', 'nigeria', 'lagos', 'relocate'],
            a: `<p>He works with Nigerian fintechs, CoralPay and Bitnob, and builds for that market.</p>
                <p>For specifics on location, timezone, or remote arrangements, ask him directly at <a href="mailto:${PROFILE.email}">${PROFILE.email}</a>. I'd rather not guess on your behalf.</p>`
        },
        {
            id: 'education',
            k: ['education', 'school', 'university', 'degree', 'studied', 'study', 'college', 'certification', 'course', 'graduate', 'self taught'],
            a: `<p>David hasn't given me his education details, so I won't invent them.</p>
                <p>He'd answer that one himself: <a href="mailto:${PROFILE.email}">${PROFILE.email}</a>.</p>`
        },
        {
            id: 'testimonials',
            // Longer than identity's "about him" phrase on purpose, so
            // "what do people say about him" lands here and not on the bio.
            k: ['testimonial', 'testimonials', 'reviews', 'references', 'people say',
                'what do people say', 'what people say', 'people say about him',
                'recommend', 'recommendation', 'feedback', 'reputation', 'colleagues'],
            a: `<p>There's a <a href="#contact">What People Say</a> section further down, with words from engineers, managers, and teammates he's worked with at CoralPay, Bitnob, ServiceNow and beyond.</p>
                <p>The themes that keep coming up: he flags problems early, he doesn't need chasing, and his components arrive already thought through. One colleague put it as "no clever tricks that fall over at 2am," which is high praise between engineers.</p>`
        },
        {
            id: 'blog',
            // Bare "write" is deliberately absent: it would swallow both
            // "write me a poem" and "does he write c#". Only long phrases here.
            k: ['blog', 'blogs', 'blogging', 'articles', 'posts', 'learning', 'newsletter',
                'medium', 'where does he write', 'what does he write about',
                'does he write articles'],
            a: `<p>He writes on Medium: <a href="https://medium.com/@fowobajedavid6" target="_blank" rel="noopener">medium.com/@fowobajedavid6</a>.</p>
                <p>Same link is in the hero, under "Blog."</p>`
        },
        {
            id: 'site',
            k: ['this site', 'this website', 'built this', 'made this', 'how was this made',
                'who built this', 'glassmorphism', 'this page'],
            a: `<p>This site is hand-written HTML, CSS, and vanilla JavaScript. No framework, no build step.</p>
                <p>The look is glassmorphism over a warm cream base: frosted surfaces, drifting ambient orbs so the glass has something to refract, and a Playfair Display / Inter type pairing.</p>
                <p>And me? I'm plain JS running in your tab.</p>`
        },
        {
            id: 'thanks',
            k: ['thanks', 'thank you', 'thx', 'cheers', 'appreciate', 'nice', 'cool', 'awesome', 'great', 'love it'],
            a: `<p>Anytime. If you want to take it further, David's at <a href="mailto:${PROFILE.email}">${PROFILE.email}</a>.</p>`
        },
        {
            id: 'bye',
            k: ['bye', 'goodbye', 'later', 'see you', 'cya', 'good night'],
            a: `<p>Take care. <kbd>Esc</kbd> closes me, and I'll be here.</p>`
        }
    ];

    /* ---------------------------------------------------------------
       2. MATCHER
       --------------------------------------------------------------- */

    // A match must clear MIN_SCORE and explain enough of the question
    // (MIN_COVERAGE), otherwise we say we don't know rather than guess.
    const MIN_SCORE = 3;
    const MIN_COVERAGE = 0.4;

    const STOPWORDS = new Set([
        'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'am', 'do', 'does', 'did',
        'of', 'to', 'in', 'on', 'at', 'for', 'with', 'and', 'or', 'but', 'if', 'so', 'as',
        'i', 'me', 'my', 'you', 'your', 'it', 'its', 'this', 'that', 'these', 'those',
        'can', 'could', 'would', 'should', 'will', 'shall', 'may', 'might', 'must',
        'about', 'from', 'into', 'than', 'then', 'there', 'here', 'know', 'tell', 'told',
        'give', 'show', 'please', 'just', 'any', 'some', 'all', 'much', 'many', 'lot',
        'really', 'like', 'more', 'also', 'even', 'ever', 'well', 'thing', 'things', 'stuff',
        // question words carry no topic signal on their own
        'what', 'who', 'whose', 'whom', 'where', 'when', 'why', 'how', 'which',
        // the subject of every question here is David, so his name is noise
        'david', 'dave', 'fowobaje', 'he', 'him', 'his', 'she', 'her', 'they', 'them',
        'their', 'we', 'us', 'our', 'guy', 'dude',
        'has', 'have', 'had', 'get', 'got', 'want', 'need', 'use', 'used', 'using'
    ]);

    // Map many ways of saying a thing onto one canonical token.
    const SYNONYMS = {
        'c#': 'csharp', 'cs': 'csharp', 'dotnet': 'csharp', '.net': 'csharp', 'net': 'csharp',
        'aspnet': 'csharp', 'asp': 'csharp',
        'employer': 'company', 'workplace': 'company', 'firm': 'company',
        'organisation': 'company', 'organization': 'company', 'employed': 'work',
        'built': 'build', 'building': 'build', 'builds': 'build', 'made': 'build',
        'created': 'build', 'shipped': 'build',
        'reach': 'contact', 'email': 'contact', 'mail': 'contact', 'touch': 'contact',
        'hire': 'contact', 'hiring': 'contact',
        // Note: "framework" is deliberately NOT folded into "stack". It belongs
        // to Entity Framework on the C# entry.
        'skill': 'stack', 'skills': 'stack', 'technology': 'stack', 'technologies': 'stack',
        'toolkit': 'stack',
        'btc': 'bitcoin', 'crypto': 'bitcoin', 'coin': 'bitcoin',
        'db': 'database', 'sql': 'database', 'postgres': 'database', 'postgresql': 'database'
    };

    function normalise(str) {
        return String(str)
            .toLowerCase()
            .normalize('NFD')                        // fold accents: "Pínówó" -> "pinowo"
            .replace(/[̀-ͯ]/g, '')         // strip the separated diacritics
            .replace(/['‘’`]/g, '')
            .replace(/[^a-z0-9#.+\s]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    // Very light stemmer, enough to match "projects"/"project", "designing"/"design".
    function stem(word) {
        if (word.length <= 3) return word;
        if (word.endsWith('ies')) return word.slice(0, -3) + 'y';
        if (word.endsWith('sses')) return word.slice(0, -2);
        if (word.endsWith('ing') && word.length > 5) return word.slice(0, -3);
        if (word.endsWith('ed') && word.length > 4) return word.slice(0, -2);
        if (word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
        return word;
    }

    function canonical(word) {
        if (SYNONYMS[word]) return SYNONYMS[word];
        const s = stem(word);
        return SYNONYMS[s] || s;
    }

    function tokenise(str) {
        return normalise(str)
            .split(' ')
            .filter(w => w.length > 1 && !STOPWORDS.has(w))
            .map(canonical)
            // Filter again after canonicalising: "whats" only stems to the
            // stopword "what" once it has been through the stemmer.
            .filter(w => w && w.length > 1 && !STOPWORDS.has(w));
    }

    // Pre-compute each entry's token set and phrase list once at load.
    const INDEX = BRAIN.map(entry => {
        const phrases = [];
        const tokens = new Set();

        entry.k.forEach(key => {
            const clean = normalise(key);
            if (clean.includes(' ')) {
                // Multi-word keys match as phrases only. Letting them also seed
                // the bag of words is what made "why should i hire" quietly claim
                // the token "hire" from the contact entry.
                phrases.push(clean);
            } else {
                tokenise(key).forEach(t => tokens.add(t));
            }
        });

        return { entry, phrases, tokens };
    });

    // Inverse document frequency: a token that only one entry claims (say
    // "genalte") is far more telling than one half the brain shares ("work").
    const DOC_FREQ = Object.create(null);
    INDEX.forEach(({ tokens }) => {
        tokens.forEach(t => { DOC_FREQ[t] = (DOC_FREQ[t] || 0) + 1; });
    });

    function idf(token) {
        const df = DOC_FREQ[token] || INDEX.length;
        return 1 + Math.log(INDEX.length / df);
    }

    function findAnswer(question) {
        const normalised = normalise(question);
        if (!normalised) return null;

        const unique = [...new Set(tokenise(question))];
        let best = null;
        let bestScore = 0;
        let bestPhrase = false;
        let bestHits = 0;

        INDEX.forEach(({ entry, phrases, tokens }) => {
            let score = 0;
            let hits = 0;
            let phraseHit = false;

            // Whole-phrase hits are the strongest signal ("where does he work"),
            // and they survive stopword removal, so "tell me about him" still lands.
            phrases.forEach(phrase => {
                if (normalised.includes(phrase)) {
                    // Weighted to outrank a single rare token: "design engineer"
                    // as a phrase must beat the bare token "design".
                    score += (4 + phrase.split(' ').length) * 3;
                    phraseHit = true;
                }
            });

            unique.forEach(token => {
                if (tokens.has(token)) {
                    score += 3 * idf(token);
                    hits++;
                } else if (token.length >= 5) {
                    // Partial credit for prefixes: "postgre" ~ "postgresql".
                    for (const t of tokens) {
                        if (t.startsWith(token) || token.startsWith(t)) {
                            score += 1.25 * idf(t);
                            hits += 0.5;
                            break;
                        }
                    }
                }
            });

            // Optional per-entry weight, for entries that should yield on ties.
            score *= (entry.w == null ? 1 : entry.w);

            if (score > bestScore) {
                bestScore = score;
                best = entry;
                bestPhrase = phraseHit;
                bestHits = hits;
            }
        });

        if (!best || bestScore < MIN_SCORE) return null;

        // A phrase match is specific enough on its own. A bag-of-words match has
        // to account for a decent share of the question, so "his favourite pizza"
        // doesn't get answered by the entry that happens to know "favourite".
        if (bestPhrase) return best;
        if (!unique.length) return null;
        return (bestHits / unique.length) >= MIN_COVERAGE ? best : null;
    }

    const FALLBACK = `<p>That one's not in my notes yet. I only know what David has written down for me, and I'd rather say so than make something up.</p>
        <p>Try asking about his <strong>role</strong>, <strong>stack</strong>, <strong>where he works</strong>, or any project by name. For anything else, he's at <a href="mailto:${PROFILE.email}">${PROFILE.email}</a>.</p>`;

    /* ---------------------------------------------------------------
       3. UI
       --------------------------------------------------------------- */

    const SUGGESTIONS = [
        'Who is David?',
        'Where does he work?',
        "What's his tech stack?",
        'Does he do UI/UX?',
        'Tell me about Pínówó',
        'Why should I hire him?',
        'How do I contact him?'
    ];

    const WELCOME = `<p>I'm <strong>IFÁ</strong>. Ask me anything about David: his work, his stack, the projects on this page, or how to reach him.</p>`;

    document.addEventListener('DOMContentLoaded', () => {
        const overlay = document.getElementById('ifa-overlay');
        const thread = document.getElementById('ifa-thread');
        const chipRow = document.getElementById('ifa-chips');
        const form = document.getElementById('ifa-form');
        const input = document.getElementById('ifa-input');

        if (!overlay || !thread || !form || !input) return;

        let lastFocused = null;
        let busy = false;

        /* --- rendering --- */

        function scrollToEnd() {
            thread.scrollTop = thread.scrollHeight;
        }

        function addMessage(html, who) {
            const node = document.createElement('div');
            node.className = 'ifa-msg ' + who;
            node.innerHTML = html;
            thread.appendChild(node);
            scrollToEnd();
            return node;
        }

        function showTyping() {
            const node = document.createElement('div');
            node.className = 'ifa-typing';
            node.innerHTML = '<i></i><i></i><i></i>';
            thread.appendChild(node);
            scrollToEnd();
            return node;
        }

        function renderChips() {
            chipRow.innerHTML = '';
            // Rotate through the suggestion pool so it doesn't feel static.
            SUGGESTIONS.slice()
                .sort(() => Math.random() - 0.5)
                .slice(0, 4)
                .forEach(text => {
                    const chip = document.createElement('button');
                    chip.type = 'button';
                    chip.className = 'ifa-chip';
                    chip.textContent = text;
                    chip.addEventListener('click', () => ask(text));
                    chipRow.appendChild(chip);
                });
        }

        /* --- conversation --- */

        function ask(question) {
            const text = question.trim();
            if (!text || busy) return;

            busy = true;
            input.value = '';
            addMessage(escapeHtml(text), 'user');

            const typing = showTyping();
            const match = findAnswer(text);
            const answer = match ? (typeof match.a === 'function' ? match.a() : match.a) : FALLBACK;

            // A short pause reads as "thinking" rather than a lookup table.
            const delay = 420 + Math.random() * 380;

            setTimeout(() => {
                typing.remove();
                addMessage(answer, 'bot');
                renderChips();
                busy = false;
                if (overlay.classList.contains('open')) input.focus();
            }, delay);
        }

        function escapeHtml(str) {
            const div = document.createElement('div');
            div.textContent = str;
            return div.innerHTML;
        }

        /* --- open / close --- */

        function open() {
            if (!overlay.hidden) return;
            lastFocused = document.activeElement;
            overlay.hidden = false;
            document.body.classList.add('no-scroll');

            // Force a reflow so the opening transition actually plays.
            void overlay.offsetWidth;
            overlay.classList.add('open');

            if (!thread.childElementCount) {
                addMessage(WELCOME, 'bot');
                renderChips();
            }
            setTimeout(() => input.focus(), 120);
        }

        function close() {
            if (overlay.hidden) return;
            overlay.classList.remove('open');
            document.body.classList.remove('no-scroll');
            setTimeout(() => { overlay.hidden = true; }, 280);
            if (lastFocused && lastFocused.focus) lastFocused.focus();
        }

        /* --- wiring --- */

        document.querySelectorAll('[data-ifa-open]').forEach(btn =>
            btn.addEventListener('click', open)
        );
        document.querySelectorAll('[data-ifa-close]').forEach(btn =>
            btn.addEventListener('click', close)
        );

        overlay.addEventListener('mousedown', e => {
            if (e.target === overlay) close();
        });

        form.addEventListener('submit', e => {
            e.preventDefault();
            ask(input.value);
        });

        document.addEventListener('keydown', e => {
            const cmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k';
            if (cmdK) {
                e.preventDefault();
                overlay.hidden ? open() : close();
                return;
            }
            if (e.key === 'Escape' && !overlay.hidden) close();

            // Keep focus in the panel while it's open.
            if (e.key === 'Tab' && !overlay.hidden) {
                const focusable = overlay.querySelectorAll('button, input, a[href]');
                if (!focusable.length) return;
                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault(); last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault(); first.focus();
                }
            }
        });

        // Exposed so you can drive IFÁ from the console or other scripts.
        window.IFA = { open, close, ask, findAnswer };
    });
})();
