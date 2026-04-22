document.addEventListener('DOMContentLoaded', () => {
    const btnEn = document.getElementById('lang-en');
    const btnCz = document.getElementById('lang-cz');
    const translatableElements = document.querySelectorAll('[data-cz][data-en]');

    // Resolve a raw lang param to a supported key ('en' | 'cz')
    const SUPPORTED_LANGS = ['en', 'cz'];
    const LANG_ALIASES = { sk: 'cz', cs: 'cz' };

    function resolveLang(raw) {
        if (!raw) return null;
        const lower = raw.toLowerCase();
        if (SUPPORTED_LANGS.includes(lower)) return lower;
        return LANG_ALIASES[lower] || null;
    }

    let currentLang = 'en';

    const setLang = (lang, updateUrl = true) => {
        currentLang = lang;
        if (lang === 'en') {
            btnEn.classList.add('active');
            btnCz.classList.remove('active');
        } else {
            btnCz.classList.add('active');
            btnEn.classList.remove('active');
        }

        if (updateUrl) {
            const url = new URL(window.location.href);
            url.searchParams.set('lang', lang);
            history.replaceState(null, '', url.toString());
        }

        translatableElements.forEach(el => {
            const inCookieUI = el.closest('#cookie-banner, #cookie-modal');
            if (!inCookieUI) el.style.opacity = 0;
            setTimeout(() => {
                if (el.tagName.toLowerCase() === 'input' || el.tagName.toLowerCase() === 'textarea') {
                    if (el.hasAttribute('placeholder')) {
                        el.setAttribute('placeholder', el.getAttribute(`data-${lang}`));
                    }
                } else {
                    el.innerHTML = el.getAttribute(`data-${lang}`);
                }
                if (!inCookieUI) el.style.opacity = 1;
            }, 300);
        });

        renderSlider();

        // Sync cookie expand button labels with new language
        document.querySelectorAll('.cookie-expand').forEach(btn => {
            const desc = btn.previousElementSibling;
            const expanded = desc && desc.classList.contains('expanded');
            if (expanded) {
                btn.textContent = lang === 'en' ? '...less' : '...méně';
            } else {
                btn.textContent = lang === 'en' ? '...more' : '...více';
            }
        });
    };

    btnEn.addEventListener('click', () => setLang('en'));
    btnCz.addEventListener('click', () => setLang('cz'));

    // Courses Slider Setup
    const courses = [
        { year: "2026/03", enOrg: "Core training", czOrg: "Core training", enTitle: "Prevention and rehabilitation of groin pain or injuries, and returning to sports or physical activity", czTitle: "Prevence a rekondice bolestí nebo zranění třísel a návrat do sportu nebo výkonu" },
        { year: "2026/02", enOrg: "Core training", czOrg: "Core training", enTitle: "Comprehensive physical preparation", czTitle: "Kompletní pohybová příprava" },
        { year: "2026/01", enOrg: "Core training", czOrg: "Core training", enTitle: "FAI and osteoarthritis. Rehabilitation and return to sport.", czTitle: "FAI a osteoartróza. Rehabilitace a návrat ke s portu" },
        { year: "2025/11/8-9", enOrg: "CORE TRAINING – Strength and Movement Academy", czOrg: "CORE TRAINING – Silová a pohybová akademie, Praha, CZ", enTitle: "Science and Practice: Strength Training", czTitle: "Věda a praxe: Silový trénink" },
        { year: "2025/11", enOrg: "Core training", czOrg: "Core training", enTitle: "Prevention and rehabilitation of shoulder pain/injuries and return to training", czTitle: "Prevence a rehabilitace bolestí / zranění ramene a návrat do tréninku" },
        { year: "2025/11", enOrg: "Core training", czOrg: "Core training", enTitle: "CORE Myths and Facts", czTitle: "Mýty a fakta HSSP / CORE" },
        { year: "2025/10/18", enOrg: "CORE TRAINING – Strength and Movement Academy, prague cz", czOrg: "CORE TRAINING – Silová a pohybová akademie, Praha, CZ", enTitle: "Intervertebral Disc Protrusion and Degeneration", czTitle: "Výhřez a degenerace meziobratlové ploténky" },
        { year: "2025/9/27-28", enOrg: "COR-KINETIC (BEN CORMACK, UK), prague, cz", czOrg: "COR-KINETIC (BEN CORMACK, UK), PRAHA, CZ", enTitle: "Rehab for painful Back", czTitle: "Rehabilitace pro bolesti zad" },
        { year: "2025/9/23", enOrg: "Czech chamber of fitness, prague cz", czOrg: "Česká fitness komora, Praha, CZ", enTitle: "Conference #BeActive - Exercise as prevention and cure", czTitle: "Konference #BeActive - Pohyb jako prevence i lék" },
        { year: "2025/9/20", enOrg: "CORE TRAINING – Strength and Movement Academy, prague cz", czOrg: "CORE TRAINING – Silová a pohybová akademie, Praha, CZ", enTitle: "Prevention and Rehabilitation of fundamental Strength Exercises", czTitle: "Prevence a rehabilitace základních silových cviků" },
        { year: "2025/9/9", enOrg: "COR-KINETIC, canterbury, kent uk", czOrg: "COR-KINETIC, CANDERBURY, KENT, UK", enTitle: "From Biomechanics to Biology (online)", czTitle: "Od biomechaniky k biologii (online)" },
        { year: "2025/6/6", enOrg: "CORE TRAINING – Strength and Movement Academy, prague, cz", czOrg: "CORE TRAINING – Silová a pohybová akademie, Praha, CZ", enTitle: "Pain, Biomechanics and Posture (online)", czTitle: "Bolest, biomechanika a držení těla (online)" },
        { year: "2025/4/28", enOrg: "CORE TRAINING – Strength and Movement Academy, prague, cz", czOrg: "CORE TRAINING – Silová a pohybová akademie, Praha, CZ", enTitle: "Myths and Facts about Mobility and Flexibility (online)", czTitle: "Mýty a fakta o mobilitě a flexibilitě (online)" },
        { year: "2025/4/27", enOrg: "Fitness Institute, brno, cz", czOrg: "FITNESS INSTITUT, BRNO, CZ", enTitle: "\"Physiotherapy\" Conference", czTitle: "Konference \"Fyzioterapie\"" },
        { year: "2025/1/26", enOrg: "Fitness Institute, brno, cz", czOrg: "FITNESS INSTITUT, BRNO, CZ", enTitle: "\"Fitness\" Conference", czTitle: "Konference \"Fitness\"" },
        { year: "2025/1/16", enOrg: "Institute of Modern Nutrition, PRAGUE, CZ", czOrg: "Institut moderní výživy, PRAHA, CZ", enTitle: "Everything about the Microbiome (online)", czTitle: "Vše o mikrobiomu (online)" },
        { year: "2024/12/7-8", enOrg: "CORE TRAINING – Strength and Movement Academy, prague, cz", czOrg: "CORE TRAINING – Silová a pohybová akademie, Praha, CZ", enTitle: "Comprehensive diagnosis of the musculoskeletal system", czTitle: "Komplexní diagnostika pohybového aparátu" },
        { year: "2024/11/23", enOrg: "Institute of Modern Nutrition, PRAGUE, CZ", czOrg: "Institut moderní výživy, PRAHA, CZ", enTitle: "VI. International Conference on Modern Nutrition", czTitle: "VI. Mezinárodní konference o moderní výživě" },
        { year: "2024/9/21", enOrg: "Institute of Modern Nutrition, prague, cz", czOrg: "Institut moderní výživy, Praha, CZ", enTitle: "How to Build an Effective Training Program", czTitle: "Jak vytvořit efektivní tréninkový program" },
        { year: "2024/9/8", enOrg: "Institute of Modern Nutrition, prague, cz", czOrg: "Institut moderní výživy, Praha, CZ", enTitle: "Modern Weight Loss", czTitle: "Moderní hubnutí" },
        { year: "2024/8/15", enOrg: "Institute of Modern Nutrition, PRAGUE, CZ", czOrg: "Institut moderní výživy, PRAHA, CZ", enTitle: "Nutrition and the Risk of Heart Diseases (online)", czTitle: "Výživa a riziko srdečních onemocnění (online)" },
        { year: "2024/4/27", enOrg: "Institute of Modern Nutrition & FITCLAN, TRNAVA, SK", czOrg: "Institut moderní výživy a FITCLAN, TRNAVA, SK", enTitle: "Czech-Slovak Conference on Evidence-Based Nutrition, Health, and Fitness", czTitle: "Česko-slovenská konference o výživě založené na důkazech, zdraví a fitness" },
        { year: "2023/11/25", enOrg: "Institute of Modern Nutrition, prague, cz", czOrg: "Institut moderní výživy, Praha, CZ", enTitle: "V. International Conference on Modern Nutrition", czTitle: "V. Mezinárodní konference o moderní výživě" },
        { year: "2023/5/23", enOrg: "Institute of Modern Nutrition, prague, cz", czOrg: "Institut moderní výživy, Praha, CZ", enTitle: "Working with Obese Clients", czTitle: "Práce s obézními klienty" },
        { year: "2023/5/11", enOrg: "MediSpo Academy, Prague, CZ", czOrg: "Akademie MediSpo, Praha, CZ", enTitle: "Diabetic in Fitness I", czTitle: "Diabetik ve fitness I" },
        { year: "2023/4/22", enOrg: "Institute of Modern Nutrition, prague, cz", czOrg: "Institut moderní výživy, Praha, CZ", enTitle: "Achieve Natural Maximum", czTitle: "Dosáhni naturálního maxima" },
        { year: "2023/4/20", enOrg: "MediSpo Academy, prague, cz", czOrg: "Akademie MediSpo, Praha, CZ", enTitle: "High Blood Pressure", czTitle: "Vysoký krevní tlak" },
        { year: "2023/4/6", enOrg: "MediSpo Academy, prague, cz", czOrg: "Akademie MediSpo, Praha, CZ", enTitle: "Obesity I", czTitle: "Obezita I" },
        { year: "2022/9/25", enOrg: "Institute of Modern Nutrition, prague, cz", czOrg: "Institut moderní výživy, Praha, CZ", enTitle: "Full-Day Course on Modern Nutrition", czTitle: "Celodenní kurz moderní výživy" },
        { year: "2021/11/6", enOrg: "International Fitness and Bodybuilding Federation, Las rozas de madrid, sp", czOrg: "Mezinárodní federace pro fitness a kulturistiku, Las Rozas de Madrid, SP", enTitle: "IFBB Anti-Doping Course (online)", czTitle: "Kurz antidopingu IFBB (online)" },
        { year: "2021/10/7", enOrg: "Fitness Institute, brno, cz", czOrg: "FITNESS INSTITUT, BRNO, CZ", enTitle: "Dietary Supplements for Endurance Sports (online)", czTitle: "Doplňky stravy pro vytrvalostní sporty (online)" },
        { year: "2021/9/15", enOrg: "Fitness Institute, brno, cz", czOrg: "FITNESS INSTITUT, BRNO, CZ", enTitle: "Exercise Repertoire and proper Training on the Workout Playground (online)", czTitle: "Zásobník cviků a správný trénink na workoutovém hřišti (online)" },
        { year: "2021/9/14", enOrg: "Fitness Institute, brno, cz", czOrg: "FITNESS INSTITUT, BRNO, CZ", enTitle: "Secrets of the Microbiome (online)", czTitle: "Tajemství mikrobiomu (online)" },
        { year: "2021/8/24", enOrg: "Fitness Institute, brno, cz", czOrg: "FITNESS INSTITUT, BRNO, CZ", enTitle: "Practical Meal Planning (online)", czTitle: "Praktické plánování jídelníčku (online)" },
        { year: "2021/6/22", enOrg: "Fitness Institute, brno, cz", czOrg: "FITNESS INSTITUT, BRNO, CZ", enTitle: "Methodology of Competitive Preparation in Fitness – Women's Categories (online)", czTitle: "Metodika soutěžní přípravy ve fitness – kategorie žen (online)" }
    ];

    const sliderTrack = document.getElementById('slider-track');
    let currentIndex = 0;
    const itemsPerSlide = window.innerWidth > 900 ? 5 : 1;

    function renderSlider() {
        if (!sliderTrack) return;
        sliderTrack.innerHTML = '';
        courses.forEach(c => {
            const courseEl = document.createElement('div');
            courseEl.className = 'course-card';
            const title = currentLang === 'en' ? c.enTitle : c.czTitle;
            const org = currentLang === 'en' ? c.enOrg : c.czOrg;
            courseEl.innerHTML = `
                <div style="font-weight:900;color:var(--red);font-size:1.2rem;">${c.year}</div>
                <h4 style="margin:10px 0;font-size:1.1rem;">${title}</h4>
                <p style="color:#aaa;font-weight:700;">${org}</p>
            `;
            sliderTrack.appendChild(courseEl);
        });
        updatePosition();
    }

    function updatePosition() {
        if (!sliderTrack || !sliderTrack.children[0]) return;
        const itemWidth = sliderTrack.children[0].offsetWidth;
        const gap = 32;
        sliderTrack.style.transform = `translateX(-${currentIndex * (itemWidth + gap)}px)`;
    }

    const nextBtn = document.getElementById('slider-next');
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if(currentIndex < courses.length - itemsPerSlide) { currentIndex++; updatePosition(); }
        });
    }
    
    const prevBtn = document.getElementById('slider-prev');
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if(currentIndex > 0) { currentIndex--; updatePosition(); }
        });
    }

    window.addEventListener('resize', updatePosition);
    renderSlider();

    // Apply language from URL param on load
    const urlLang = resolveLang(new URLSearchParams(window.location.search).get('lang'));
    if (urlLang && urlLang !== 'en') {
        setLang(urlLang, false);
    }

    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    const style = document.createElement('style');
    style.innerHTML = `
        .slide-up {
            opacity: 0;
            transform: translateY(50px);
            transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .slide-up.visible {
            opacity: 1;
            transform: translateY(0);
        }
        [data-cz], [data-en] {
            transition: opacity 0.3s ease;
        }
    `;
    document.head.appendChild(style);

    document.querySelectorAll('.block-header, .huge-title, .hero-subtitle, .about-text-area, .block-img, .cred-col, .service-box, .c-col').forEach(el => {
        el.classList.add('slide-up');
        observer.observe(el);
    });

    // Burger Menu Logic
    const burger = document.getElementById('burger-menu');
    const navLinks = document.querySelector('.nav-links');
    if (burger) {
        burger.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');
        });
    }
    
    // Close mobile menu on link click
    if (navLinks) {
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('nav-active');
            });
        });
    }

    // Back to Top Button
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
    }

    // Mobile service cards toggle filter
    const serviceBoxes = document.querySelectorAll('.service-box');
    serviceBoxes.forEach(box => {
        box.addEventListener('click', () => {
             // Toggle class for flipping on click directly for mobile.
             if (window.innerWidth <= 1000) {
                 box.classList.toggle('flipped');
             }
        });
    });

    // ===== Cookie Consent =====
    (function () {
        const banner       = document.getElementById('cookie-banner');
        const modal        = document.getElementById('cookie-modal');
        const acceptAllBtn = document.getElementById('cookie-accept-all');
        const settingsBtn  = document.getElementById('cookie-settings-btn');
        const rejectBtn    = document.getElementById('cookie-reject');
        const closeBtn     = document.getElementById('cookie-modal-close');
        const selectedBtn  = document.getElementById('cookie-accept-selected');
        const acceptAllModalBtn = document.getElementById('cookie-accept-all-modal');

        const toggleAnalytics    = document.getElementById('toggle-analytics');
        const togglePersonalized = document.getElementById('toggle-personalized');
        const toggleMarketing    = document.getElementById('toggle-marketing');

        const expandBtns = document.querySelectorAll('.cookie-expand');

        // Don't show if already decided
        if (localStorage.getItem('cookieConsent')) {
            banner.classList.add('hidden');
            return;
        }

        function getLang() {
            return document.getElementById('lang-en').classList.contains('active') ? 'en' : 'cz';
        }

        function saveAndClose(prefs) {
            localStorage.setItem('cookieConsent', JSON.stringify(prefs));
            banner.classList.add('hidden');
            closeModal();
        }

        function openModal() {
            modal.style.display = 'flex';
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    modal.classList.add('visible');
                });
            });
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }

        function closeModal() {
            modal.classList.remove('visible');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            modal.addEventListener('transitionend', () => {
                if (!modal.classList.contains('visible')) {
                    modal.style.display = 'none';
                }
            }, { once: true });
        }

        acceptAllBtn.addEventListener('click', () =>
            saveAndClose({ technical: true, analytics: true, personalized: true, marketing: true })
        );

        acceptAllModalBtn.addEventListener('click', () =>
            saveAndClose({ technical: true, analytics: true, personalized: true, marketing: true })
        );

        rejectBtn.addEventListener('click', () =>
            saveAndClose({ technical: true, analytics: false, personalized: false, marketing: false })
        );

        settingsBtn.addEventListener('click', openModal);
        closeBtn.addEventListener('click', closeModal);

        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        selectedBtn.addEventListener('click', () =>
            saveAndClose({
                technical:    true,
                analytics:    toggleAnalytics.checked,
                personalized: togglePersonalized.checked,
                marketing:    toggleMarketing.checked
            })
        );

        // Expand / collapse descriptions
        expandBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const desc = btn.previousElementSibling;
                const expanded = desc.classList.toggle('expanded');
                const lang = getLang();
                if (expanded) {
                    btn.textContent = lang === 'en' ? '...less' : '...méně';
                } else {
                    btn.textContent = lang === 'en' ? '...more' : '...více';
                }
            });
        });
    })();

});
