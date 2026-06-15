/* =============================================
   SERAPIS ONE-PAGER - SCRIPTS
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    // =========================================
    //  TRANSLATIONS
    // =========================================
    const translations = {
        nl: {
            nav_what: 'Wat',
            nav_video: 'Video',
            nav_target: 'Doelgroep',
            nav_value: 'Waarde',
            nav_market: 'Markt',
            nav_channels: 'Kanalen',
            hero_badge: 'Mentale welzijnsapp',
            hero_title: 'Mentale rust<br>begint klein.',
            hero_subtitle: 'Serapis helpt je elke dag een kleine actie te ondernemen richting een betere mentale staat zonder dat het extra moeite kost.',
            hero_target: 'Doelgroep: 18\u201328 jaar \u00B7 Stress & angst \u00B7 Laagdrempelig',
            hero_scroll: 'Ontdek meer',
            video_label: 'Productvideo',
            video_title: 'Een korte blik op hoe Serapis werkt',
            video_placeholder: 'Productvideo komt hier binnenkort',
            video_kicker: 'Van gevoel naar kleine actie',
            video_text: 'Deze video laat straks zien hoe een gebruiker binnen Serapis een passende mini-opdracht kiest, voortgang opbouwt en kleine momenten van rust haalbaar maakt.',
            whw_title: 'Wat is Serapis?',
            whw_what: 'Serapis is een mobiele app die mensen helpt kleine stappen te zetten richting een betere mentale staat.',
            whw_how: 'De app biedt dagelijkse mini-opdrachten gecombineerd met gamification zoals beloningen, voortgang en uitdagingen.',
            whw_why: 'Omdat mentale gezondheid niet begint met grote veranderingen, maar met kleine, haalbare acties die je elke dag kunt doen.',
            target_label: 'Doelgroep',
            target_title: 'Voor jongvolwassenen die vastlopen, maar nog geen hulp zoeken',
            target_primary_label: 'Primaire doelgroep',
            target_primary_text: 'Jongvolwassenen van 18 tot 28 jaar in Nederland die mentaal vastlopen in dagelijkse stress, angst of somberheid, maar nog geen actieve hulp zoeken via traditionele zorg.',
            target_secondary_label: 'Secundaire doelgroep',
            target_secondary_text: 'Jongvolwassenen die al lichte ervaring hebben met zelfontwikkeling, zoals journaling of mindfulness apps, maar afhaken door gebrek aan structuur of personalisatie.',
            value_label: 'Waardepropositie',
            value_title: 'Waarom Serapis werkt',
            jobs_1: 'Dagelijks kleine acties uitvoeren die bijdragen aan mentale rust',
            jobs_2: 'Bijhouden of je vooruit gaat en jezelf gemotiveerd houden',
            jobs_3: 'Een structuur vinden die aansluit bij hoe je je op dat moment voelt',
            pains_1: 'Bestaande apps vragen te veel tijd, aandacht of discipline',
            pains_2: 'Meditatie- en sportapps voelen zwaar of onbereikbaar aan op slechte dagen',
            pains_3: 'Geen gevoel van beloning of voortgang bij kleine inspanningen',
            gains_1: 'Kleine opdrachten die direct uitvoerbaar zijn, ook op moeilijke dagen',
            gains_2: 'Zichtbare voortgang en beloningen die motiveren om door te gaan',
            gains_3: 'Een app die aanvoelt als steun, niet als een extra taak op de lijst',
            pos_label: 'Positionering',
            pos_title: 'De markt & onze plek',
            stat_label_1: 'Marktwaarde 2023',
            stat_label_2: 'Verwacht 2032',
            comp_others_desc: 'Meditatie & ademhaling',
            comp_others_detail: 'Deze apps zijn sterk voor mensen die bewust tijd willen maken voor meditatie. Voor jongvolwassenen die al weinig energie hebben, voelt dat vaak als een extra verplichting.',
            comp_others_tag: 'Missen gamification & eenvoud',
            comp_serapis_desc: 'Micro-opdrachten & gamification',
            comp_serapis_detail: 'Serapis begint niet bij lange sessies, maar bij kleine dagelijkse acties. De app geeft structuur, past beter bij hoe iemand zich voelt en maakt vooruitgang zichtbaar.',
            comp_serapis_tag: 'Laagdrempelig & motiverend',
            pos_statement: '\u201CVoor mensen die overweldigd raken door grote stappen, is Serapis de enige mentale welzijnsapp die werkt met laagdrempelige micro-opdrachten en gamification. Zo wordt elke kleine actie een winst.\u201D',
            ch_label: 'Top-2 kanalen',
            ch_title: 'Hoe we de doelgroep bereiken',
            ch_social_desc: 'De doelgroep is mentaal beschikbaar op social media via korte, herkenbare content over stress en dagelijkse struggles. Posts en Reels over \u201Cmental health\u201D sluiten direct aan op de omgeving van de gebruiker.',
            ch_reddit_desc: 'Mensen die actief op zoek zijn naar laagdrempelige oplossingen bevinden zich al in deze communities. Authentieke aanwezigheid bereikt de doelgroep op het moment dat ze er mentaal klaar voor zijn.'
        },
        en: {
            nav_what: 'What',
            nav_video: 'Video',
            nav_target: 'Audience',
            nav_value: 'Value',
            nav_market: 'Market',
            nav_channels: 'Channels',
            hero_badge: 'Mental wellness app',
            hero_title: 'Mental calm<br>starts with little steps.',
            hero_subtitle: 'Serapis helps you take a small action every day toward better mental health without requiring extra effort.',
            hero_target: 'Target: 18\u201328 years \u00B7 Stress & anxiety \u00B7 Low-threshold',
            hero_scroll: 'Discover more',
            video_label: 'Product video',
            video_title: 'A short look at how Serapis works',
            video_placeholder: 'Product video coming soon',
            video_kicker: 'From feeling to small action',
            video_text: 'This video will show how someone uses Serapis to choose a fitting micro-task, build progress and make small moments of calm feel achievable.',
            whw_title: 'What is Serapis?',
            whw_what: 'Serapis is a mobile app that helps people take small steps toward a better mental state.',
            whw_how: 'The app offers daily micro-tasks combined with gamification such as rewards, progress tracking and challenges.',
            whw_why: 'Because mental health doesn\u2019t start with big changes, but with small, achievable actions you can do every day.',
            target_label: 'Audience',
            target_title: 'For young adults who feel stuck, but are not looking for formal care yet',
            target_primary_label: 'Primary audience',
            target_primary_text: 'Young adults aged 18 to 28 in the Netherlands who feel mentally stuck in daily stress, anxiety or low mood, but are not actively seeking help through traditional care.',
            target_secondary_label: 'Secondary audience',
            target_secondary_text: 'Young adults who already have light experience with self-development, such as journaling or mindfulness apps, but drop off because of a lack of structure or personalisation.',
            value_label: 'Value proposition',
            value_title: 'Why Serapis works',
            jobs_1: 'Perform small daily actions that contribute to mental calm',
            jobs_2: 'Track whether you\u2019re making progress and stay motivated',
            jobs_3: 'Find a structure that matches how you feel in the moment',
            pains_1: 'Existing apps demand too much time, attention or discipline',
            pains_2: 'Meditation and fitness apps feel heavy or unreachable on bad days',
            pains_3: 'No sense of reward or progress for small efforts',
            gains_1: 'Small tasks that are immediately doable, even on difficult days',
            gains_2: 'Visible progress and rewards that motivate you to keep going',
            gains_3: 'An app that feels like support, not another task on the list',
            pos_label: 'Positioning',
            pos_title: 'The market & our place',
            stat_label_1: 'Market value 2023',
            stat_label_2: 'Expected 2032',
            comp_others_desc: 'Meditation & breathing',
            comp_others_detail: 'These apps work well for people who deliberately make time for meditation. For young adults with low energy, that can feel like another obligation.',
            comp_others_tag: 'Lack gamification & simplicity',
            comp_serapis_desc: 'Micro-tasks & gamification',
            comp_serapis_detail: 'Serapis does not start with long sessions, but with small daily actions. The app provides structure, adapts better to how someone feels and makes progress visible.',
            comp_serapis_tag: 'Low-threshold & motivating',
            pos_statement: '\u201CFor people overwhelmed by big steps, Serapis is the only mental wellness app that works with low-threshold micro-tasks and gamification. Every small action becomes a win.\u201D',
            ch_label: 'Top 2 channels',
            ch_title: 'How we reach our audience',
            ch_social_desc: 'Our target audience is mentally present on social media through short, relatable content about stress and daily struggles. Posts and Reels about \u201Cmental health\u201D connect directly with the user\u2019s environment.',
            ch_reddit_desc: 'People actively looking for low-threshold solutions are already in these communities. Authentic presence reaches the target audience when they\u2019re mentally ready for it.'
        }
    };

    let currentLang = localStorage.getItem('serapis-lang') || 'nl';

    function applyTranslations(lang) {
        const t = translations[lang];
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key]) el.textContent = t[key];
        });
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const key = el.getAttribute('data-i18n-html');
            if (t[key]) el.innerHTML = t[key];
        });
        document.documentElement.lang = lang;
        document.getElementById('langLabel').textContent = lang.toUpperCase();
    }

    // =========================================
    //  THEME TOGGLE
    // =========================================
    const themeToggle = document.getElementById('themeToggle');
    let currentTheme = localStorage.getItem('serapis-theme') || 'dark';
    document.body.setAttribute('data-theme', currentTheme);

    themeToggle.addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.body.setAttribute('data-theme', currentTheme);
        localStorage.setItem('serapis-theme', currentTheme);
    });

    // =========================================
    //  LANGUAGE TOGGLE
    // =========================================
    const langToggle = document.getElementById('langToggle');
    applyTranslations(currentLang);

    langToggle.addEventListener('click', () => {
        currentLang = currentLang === 'nl' ? 'en' : 'nl';
        localStorage.setItem('serapis-lang', currentLang);
        applyTranslations(currentLang);
    });

    // =========================================
    //  SCROLL FADE-IN ANIMATIONS
    // =========================================
    const fadeElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay * 150);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));

    // =========================================
    //  NAVBAR SCROLL EFFECT
    // =========================================
    const navbar = document.getElementById('navbar');

    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // =========================================
    //  MOBILE MENU
    // =========================================
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    navToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
        document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // =========================================
    //  SMOOTH SCROLL
    // =========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                const navHeight = navbar.offsetHeight;
                const targetPos = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
                window.scrollTo({ top: targetPos, behavior: 'smooth' });
            }
        });
    });

    // =========================================
    //  ACTIVE NAV HIGHLIGHTING
    // =========================================
    const sections = document.querySelectorAll('.section, .hero');
    const navLinks = document.querySelectorAll('.nav-links a');

    const highlightNav = () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.style.color = '';
            if (link.getAttribute('href') === `#${current}`) {
                link.style.color = 'var(--clr-text)';
            }
        });
    };

    window.addEventListener('scroll', highlightNav, { passive: true });

    // =========================================
    //  ANIMATED STAT COUNTERS
    // =========================================
    const statValues = document.querySelectorAll('.stat-value');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const text = el.textContent;
                const match = text.match(/([\$\u20AC]?)([\d.]+)(\w*)/);
                if (match) {
                    const prefix = match[1];
                    const targetNum = parseFloat(match[2]);
                    const suffix = match[3];
                    const duration = 1500;
                    const startTime = performance.now();

                    const animate = (currentTime) => {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        const currentVal = (targetNum * eased).toFixed(2);
                        el.textContent = `${prefix}${currentVal}${suffix}`;

                        if (progress < 1) {
                            requestAnimationFrame(animate);
                        } else {
                            el.textContent = text;
                        }
                    };

                    requestAnimationFrame(animate);
                }
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statValues.forEach(el => counterObserver.observe(el));
});
