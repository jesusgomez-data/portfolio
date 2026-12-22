/* ══════════════════════════════════════════════════
   JGStudio · script.js  v4.0
   Three.js · GSAP + ScrollTrigger · Lenis · SplitType
══════════════════════════════════════════════════ */

/* ── Scramble text utility ─────────────────────── */
function scramble(el, opts) {
    if (!el) return;
    const text = opts.text || el.textContent;
    const dur  = opts.duration || 900;
    const delay = opts.delay || 0;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$!?&';
    setTimeout(() => {
        let t0 = null;
        (function frame(ts) {
            if (!t0) t0 = ts;
            const p = Math.min((ts - t0) / dur, 1);
            el.textContent = text.split('').map((c, i) => {
                if (c === ' ') return ' ';
                if (i / text.length < p) return c;
                return chars[Math.floor(Math.random() * chars.length)];
            }).join('');
            if (p < 1) requestAnimationFrame(frame);
            else el.textContent = text;
        })(performance.now());
    }, delay);
}

/* ── Preloader ─────────────────────────────────── */
function initPreloader(onDone) {
    const el    = document.getElementById('preloader');
    const word  = document.getElementById('preloader-wordmark');
    const fill  = document.getElementById('preloader-fill');
    const label = document.getElementById('preloader-label');
    if (!el) { onDone(); return; }

    scramble(word, { text:'JGStudio', duration:650, delay:120 });
    setTimeout(() => { if (fill) fill.style.width = '100%'; }, 60);

    const labels = ['Cargando', 'Preparando', 'JGStudio'];
    let li = 0;
    const iv = setInterval(() => { li++; if (label && li < labels.length) label.textContent = labels[li]; }, 580);

    setTimeout(() => {
        clearInterval(iv);
        el.classList.add('hidden');
        setTimeout(onDone, 700);
    }, 1900);
}

/* ── Three.js hero scene ───────────────────────── */
function initThreeHero() {
    const canvas = document.getElementById('hero-3d');
    const hero   = document.querySelector('.hero');
    if (!canvas || !hero || !window.THREE) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias:true, alpha:true });
    renderer.setSize(window.innerWidth, hero.offsetHeight);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / hero.offsetHeight, 0.1, 1000);
    camera.position.set(0, 6, 32);
    camera.lookAt(0, 0, 0);

    const gridGeo = new THREE.PlaneGeometry(90, 65, 52, 36);
    const gridMat = new THREE.ShaderMaterial({
        uniforms: { uTime:{ value:0 }, uMouse:{ value:new THREE.Vector2(0,0) }, uColor:{ value:new THREE.Color(0xD63031) } },
        vertexShader:`
            uniform float uTime; uniform vec2 uMouse;
            void main(){
                vec3 p=position;
                float w=sin(p.x*.22+uTime*.65)*cos(p.y*.18+uTime*.48)+sin(p.x*.13-uTime*.38)*sin(p.y*.26+uTime*.3)*.55;
                p.z=w*3.2;
                vec2 mw=uMouse*vec2(44.,28.);
                float md=length(p.xy-mw);
                p.z+=exp(-md*.07)*sin(md*.38-uTime*2.8)*3.5;
                gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
            }`,
        fragmentShader:`uniform vec3 uColor; void main(){ gl_FragColor=vec4(uColor,.14); }`,
        wireframe:true, transparent:true,
    });
    const grid = new THREE.Mesh(gridGeo, gridMat);
    grid.rotation.x = -Math.PI * .36;
    grid.position.set(0, -14, -4);
    scene.add(grid);

    const m = { x:0,y:0,tx:0,ty:0 };
    window.addEventListener('mousemove', e => { m.x=(e.clientX/innerWidth)*2-1; m.y=-(e.clientY/innerHeight)*2+1; }, { passive:true });

    const clock = new THREE.Clock();
    (function loop() {
        const t = clock.getElapsedTime();
        m.tx += (m.x-m.tx)*.04; m.ty += (m.y-m.ty)*.04;
        gridMat.uniforms.uTime.value = t;
        gridMat.uniforms.uMouse.value.set(m.tx, m.ty);
        camera.position.x = m.tx*2.6; camera.position.y = m.ty*1.6+6;
        camera.lookAt(0,0,0);
        renderer.render(scene, camera);
        requestAnimationFrame(loop);
    })();

    window.addEventListener('resize', () => {
        const w = innerWidth, h = hero.offsetHeight;
        camera.aspect = w/h; camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    }, { passive:true });
}

/* ── Hero Promo Video Mode & Transitions ────────── */
function initHeroPromoVideo(heroTL) {
    const hero = document.getElementById('hero');
    const promoVideo = document.getElementById('hero-video');
    const ambientVideo = document.getElementById('hero-ambient-video');
    const soundBtn = document.getElementById('hero-sound-btn');
    const skipBtn = document.getElementById('hero-skip-btn');
    const fill = document.getElementById('hero-video-progress-fill');

    if (!hero || !promoVideo) {
        if (heroTL) heroTL.play();
        if (ambientVideo) ambientVideo.play().catch(() => {});
        return;
    }

    let isIntroFinished = false;

    function finishIntro() {
        if (isIntroFinished) return;
        isIntroFinished = true;

        hero.classList.remove('hero-playing-intro');
        hero.classList.add('hero-intro-complete');

        // Pausar video promocional y activar video ambiental original (burger)
        try {
            promoVideo.pause();
            promoVideo.muted = true;
        } catch(e) {}

        if (ambientVideo) {
            ambientVideo.loop = true;
            ambientVideo.muted = true;
            if (ambientVideo.paused) {
                ambientVideo.play().catch(() => {});
            }
        }

        if (soundBtn) {
            soundBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i> <span class="btn-text">Activar sonido</span>';
        }

        // Revelar y animar el texto y la foto con GSAP
        if (heroTL) {
            heroTL.restart();
        }
        if (window.ScrollTrigger) {
            setTimeout(() => ScrollTrigger.refresh(), 50);
        }
    }

    // Selección explícita del video según viewport: vertical en móvil, panorámico en escritorio
    function selectPromoSource() {
        const isMobile = window.innerWidth <= 768;
        const targetFilename = isMobile ? 'JGStudio_Promo_2026_Vertical.mp4' : 'JGStudio_Promo_2026.mp4';
        const targetSrc = isMobile 
            ? 'videos%20promocionales/JGStudio_Promo_2026_Vertical.mp4' 
            : 'videos%20promocionales/JGStudio_Promo_2026.mp4';
        const targetPoster = isMobile
            ? 'videos%20promocionales/JGStudio_Promo_2026_Vertical_portada.jpg'
            : 'videos%20promocionales/JGStudio_Promo_2026_poster.jpg';

        promoVideo.poster = targetPoster;

        const current = promoVideo.currentSrc || promoVideo.src || '';
        if (!current.includes(targetFilename)) {
            promoVideo.src = targetSrc;
            promoVideo.load();
        }
    }
    selectPromoSource();

    window.addEventListener('resize', () => {
        if (!hero.classList.contains('hero-intro-complete')) {
            selectPromoSource();
        }
    });

    // Estado inicial: intro activa con el video promocional
    hero.classList.add('hero-playing-intro');
    hero.classList.remove('hero-intro-complete');
    promoVideo.loop = false;
    promoVideo.muted = true; // Muted requerido para autoplay en navegadores

    function ensurePlayback() {
        promoVideo.muted = true;
        if (promoVideo.paused) {
            const p = promoVideo.play();
            if (p !== undefined) {
                p.catch(() => {
                    // Si el navegador bloquea el autoplay, pasar directamente al modo normal
                    finishIntro();
                });
            }
        }
    }

    if (promoVideo.readyState >= 2) {
        ensurePlayback();
    } else {
        promoVideo.addEventListener('canplay', ensurePlayback, { once: true });
        promoVideo.addEventListener('loadeddata', ensurePlayback, { once: true });
    }

    // Toggle de sonido al hacer clic en el propio video promocional
    promoVideo.addEventListener('click', () => {
        if (!isIntroFinished) {
            promoVideo.muted = !promoVideo.muted;
            if (soundBtn) {
                soundBtn.innerHTML = promoVideo.muted 
                    ? '<i class="fa-solid fa-volume-xmark"></i> <span class="btn-text">Activar sonido</span>'
                    : '<i class="fa-solid fa-volume-high"></i> <span class="btn-text">Silenciar</span>';
            }
        }
    });

    // 1. Al terminar el video promocional (38s), cambiar al video ambiental original
    promoVideo.addEventListener('ended', finishIntro);

    // 2. Barra de progreso en vivo durante el intro
    promoVideo.addEventListener('timeupdate', () => {
        if (!isIntroFinished && promoVideo.duration && fill) {
            const pct = Math.min((promoVideo.currentTime / promoVideo.duration) * 100, 100);
            fill.style.width = pct + '%';
        }
    });

    // 3. Botón para activar / silenciar sonido
    if (soundBtn) {
        soundBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            promoVideo.muted = !promoVideo.muted;
            if (promoVideo.muted) {
                soundBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i> <span class="btn-text">Activar sonido</span>';
            } else {
                soundBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i> <span class="btn-text">Silenciar</span>';
            }
        });
    }

    // 4. Botón de saltar intro
    if (skipBtn) {
        skipBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            finishIntro();
        });
    }

    // 5. Si el usuario hace scroll hacia abajo mientras se reproduce, completar transición
    let hasScrolled = false;
    window.addEventListener('scroll', () => {
        if (!isIntroFinished && !hasScrolled && window.scrollY > 200) {
            hasScrolled = true;
            finishIntro();
        }
    }, { passive: true });

}

/* ── Main ──────────────────────────────────────── */
function main() {

    /* Smooth scroll desactivado por lentitud. Usando scroll nativo ultra responsivo. */
    let lenis = null;

    /* GSAP */
    if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
        if (lenis) {
            lenis.on('scroll', ScrollTrigger.update);
            gsap.ticker.add(t => lenis.raf(t*1000));
            gsap.ticker.lagSmoothing(0);
        }

        /* Scroll progress bar */
        gsap.to('#scroll-progress', { width:'100%', ease:'none', scrollTrigger:{ start:'top top', end:'bottom bottom', scrub:.3 } });

        /* Hero entrance (se pausa para dispararse cuando termine o se salte el video intro) */
        const heroTL = gsap.timeline({ paused: true, defaults:{ ease:'power4.out' } });

        // Revelar foto (deslizamiento de clip-path y escala inversa suave)
        if (document.querySelector('.hero-photo-inner')) {
            heroTL.fromTo('.hero-photo-inner', 
                { clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' },
                { clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0% 100%)', duration: 1.5, ease: 'power4.out' },
                .2
            );
            heroTL.fromTo('.hero-photo img',
                { scale: 1.2 },
                { scale: 1, duration: 1.8, ease: 'power3.out' },
                .2
            );
        }

        heroTL.to('#hero-kicker', { opacity:1, y:0, duration:.7 }, .3);
        if (document.querySelector('.hero-proof-strip')) {
            heroTL.fromTo('.hero-proof-strip', { opacity:0, y:10 }, { opacity:1, y:0, duration:.7 }, .38);
        }
        if (window.SplitType) {
            const h1 = document.getElementById('hero-mega');
            if (h1) {
                const sp = new SplitType(h1, { types:'words' });
                gsap.set(sp.words, { y:80, opacity:0 });
                heroTL.to(sp.words, { y:0, opacity:1, stagger:.05, duration:.85, ease:'power3.out' }, .45);
            }
        }

        // Logo flotante con sutil efecto rebote (escala)
        if (document.querySelector('.hero-logo-float')) {
            heroTL.fromTo('.hero-logo-float',
                { opacity: 0, scale: 0.5 },
                { opacity: 1, scale: 1, duration: 1.1, ease: 'back.out(1.5)' },
                .65
            );
        }

        heroTL.to('.hero-bottom', { opacity:1, y:0, duration:.8 }, .9);

        // Stagger premium de los indicadores de servicios
        if (document.querySelector('.hero-indicator-item')) {
            heroTL.fromTo('.hero-indicator-item',
                { opacity: 0, y: 15 },
                { opacity: 1, y: 0, stagger: 0.08, duration: 0.7, ease: 'power2.out' },
                1.05
            );
        }

        /* Manejador del video promocional full-screen y transición al hero */
        initHeroPromoVideo(heroTL);

        /* [data-reveal-l] — slide from left */
        gsap.utils.toArray('[data-reveal-l]').forEach(el =>
            gsap.fromTo(el, { x:-18,opacity:0 }, { x:0,opacity:1,duration:.65,ease:'power2.out', scrollTrigger:{ trigger:el, start:'top 90%', once:true } })
        );

        /* [data-title] — split lines */
        gsap.utils.toArray('[data-title]').forEach(el => {
            if (window.SplitType) {
                const sp = new SplitType(el, { types:'lines' });
                gsap.set(sp.lines, { y:48,opacity:0 });
                gsap.to(sp.lines, { y:0,opacity:1,stagger:.08,duration:.9,ease:'power3.out', scrollTrigger:{ trigger:el, start:'top 88%', once:true } });
            } else {
                gsap.fromTo(el, { y:32,opacity:0 }, { y:0,opacity:1,duration:.9, scrollTrigger:{ trigger:el, start:'top 88%', once:true } });
            }
        });

        /* [data-reveal] — staggered reveals grouped by section context */
        gsap.utils.toArray('.about-section [data-reveal], .contact-section [data-reveal]').forEach(el =>
            gsap.fromTo(el,
                { y:28, opacity:0 },
                { y:0, opacity:1, duration:.85, ease:'power3.out',
                  scrollTrigger:{ trigger:el, start:'top 90%', once:true } }
            )
        );
        /* Generic [data-reveal] outside named sections (excluding cont-item to manage its filter animations separately) */
        gsap.utils.toArray('[data-reveal]').forEach(el => {
            if (!el.closest('.about-section') && !el.closest('.contact-section') && !el.classList.contains('cont-item')) {
                gsap.fromTo(el,
                    { y:20, opacity:0 },
                    { y:0, opacity:1, duration:.75, ease:'power3.out',
                      scrollTrigger:{ trigger:el, start:'top 89%', once:true } }
                );
            }
        });

        /* Services columns stagger */
        const svcCols = document.querySelectorAll('.svc-col');
        if (svcCols.length) {
            gsap.fromTo(svcCols,
                { y:24, opacity:0 },
                { y:0, opacity:1, stagger:.12, duration:.75, ease:'power2.out',
                  scrollTrigger:{ trigger:'.svc-grid', start:'top 84%', once:true } }
            );
        }

        /* Project list items — polished entrance with clip-path reveal */
        const projItems = document.querySelectorAll('.proj-item');
        if (projItems.length) {
            gsap.fromTo(projItems,
                { y:32, opacity:0, clipPath:'inset(0 0 100% 0)' },
                { y:0, opacity:1, clipPath:'inset(0 0 0% 0)',
                  stagger:.07, duration:.7, ease:'power2.out',
                  scrollTrigger:{ trigger:'.proj-list', start:'top 82%', once:true } }
            );
        }

        /* Hero photo parallax */
        if (document.querySelector('.hero-photo-inner')) {
            gsap.fromTo('.hero-photo img', 
                { yPercent: -8 },
                {
                    yPercent: 8,
                    ease: 'none',
                    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.2 }
                }
            );
        }

        /* IA cards stagger */
        const iaCards = document.querySelectorAll('.ia-card');
        if (iaCards.length) {
            gsap.fromTo(iaCards,
                { y:28, opacity:0 },
                { y:0, opacity:1, stagger:.08, duration:.7, ease:'power2.out',
                  scrollTrigger:{ trigger:'.ia-grid', start:'top 85%', once:true } }
            );
        }
        const iaStats = document.querySelectorAll('.ia-stat');
        if (iaStats.length) {
            gsap.fromTo(iaStats,
                { y:20, opacity:0 },
                { y:0, opacity:1, stagger:.1, duration:.65, ease:'power2.out',
                  scrollTrigger:{ trigger:'.ia-stats', start:'top 88%', once:true } }
            );
        }

        /* Stack rows stagger */
        const stackRows = document.querySelectorAll('.stack-row');
        if (stackRows.length) {
            gsap.fromTo(stackRows,
                { x:-20, opacity:0 },
                { x:0, opacity:1, stagger:.06, duration:.65, ease:'power2.out',
                  scrollTrigger:{ trigger:'.stack-rows', start:'top 85%', once:true } }
            );
        }

        /* About numbers count-up */
        document.querySelectorAll('[data-count]').forEach(el => {
            const target = parseFloat(el.dataset.count);
            const isF    = el.dataset.count.includes('.');
            ScrollTrigger.create({ trigger:el, start:'top 88%', once:true, onEnter:() => {
                const obj = { v:0 };
                gsap.to(obj, { v:target, duration:1.8, ease:'power2.out', onUpdate:() => { el.textContent = isF ? obj.v.toFixed(1) : Math.ceil(obj.v); } });
            }});
        });

        /* Dynamic Red Ambient Flares (Efectos rojos y micro-cruces que descienden fluidamente con el scroll) */
        const ambientSections = document.querySelectorAll('#servicios, #stack, .vz-section--alt, #precios, #express-quiz');
        ambientSections.forEach(sec => {
            let stage = sec.querySelector('.vz-ambient-stage');
            if (!stage) {
                stage = document.createElement('div');
                stage.className = 'vz-ambient-stage';
                stage.setAttribute('aria-hidden', 'true');
                stage.innerHTML = `
                    <div class="vz-ambient-glow vz-ambient-glow--left"></div>
                    <div class="vz-ambient-glow vz-ambient-glow--right"></div>
                    <div class="vz-ambient-glow vz-ambient-glow--top"></div>
                    <div class="vz-ambient-crosses"></div>
                `;
                sec.prepend(stage);
            }

            const leftGlow = stage.querySelector('.vz-ambient-glow--left');
            const rightGlow = stage.querySelector('.vz-ambient-glow--right');
            const topGlow = stage.querySelector('.vz-ambient-glow--top');
            const crosses = stage.querySelector('.vz-ambient-crosses');

            if (window.gsap && window.ScrollTrigger) {
                // Resplandor lateral izquierdo: desciende con el scroll con inercia fluida
                if (leftGlow) {
                    gsap.fromTo(leftGlow,
                        { y: -260, scale: 0.88 },
                        {
                            y: 340,
                            scale: 1.16,
                            ease: 'power1.out',
                            scrollTrigger: {
                                trigger: sec,
                                start: 'top bottom',
                                end: 'bottom top',
                                scrub: 1.0
                            }
                        }
                    );
                }

                // Resplandor lateral derecho: desciende con desfase dinámico e inercia cinematográfica
                if (rightGlow) {
                    gsap.fromTo(rightGlow,
                        { y: -300, scale: 1.16 },
                        {
                            y: 380,
                            scale: 0.92,
                            ease: 'power1.out',
                            scrollTrigger: {
                                trigger: sec,
                                start: 'top bottom',
                                end: 'bottom top',
                                scrub: 1.3
                            }
                        }
                    );
                }

                // Sutil acento superior
                if (topGlow) {
                    gsap.fromTo(topGlow,
                        { y: -90 },
                        {
                            y: 160,
                            ease: 'none',
                            scrollTrigger: {
                                trigger: sec,
                                start: 'top bottom',
                                end: 'bottom top',
                                scrub: 1.1
                            }
                        }
                    );
                }

                // Micro-cruces de precisión (+): descienden en paralaje de profundidad 3D
                if (crosses) {
                    gsap.fromTo(crosses,
                        { y: -80 },
                        {
                            y: 150,
                            ease: 'none',
                            scrollTrigger: {
                                trigger: sec,
                                start: 'top bottom',
                                end: 'bottom top',
                                scrub: 1.4
                            }
                        }
                    );
                }
            }
        });
    } else {
        /* Fallback si GSAP no está disponible */
        document.querySelectorAll(
            '#hero-kicker, .hero-title, .hero-proof-strip, .hero-logo-float, .hero-bottom, .hero-indicator-item, [data-reveal], [data-reveal-l], .svc-col, .proj-item, .ia-card, .iac, .ia-stat, .stack-row'
        ).forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
            el.style.clipPath = 'none';
        });
        initHeroPromoVideo(null);
    }

    /* Theme toggle (sol / luna) */
    (function initTheme() {
        const btn  = document.getElementById('theme-toggle');
        const icon = document.getElementById('theme-icon');
        const saved = localStorage.getItem('jgs-theme') || 'dark';
        document.documentElement.setAttribute('data-theme', saved);
        if (icon) icon.className = saved === 'dark' ? 'fas fa-sun' : 'fas fa-moon';

        btn?.addEventListener('click', () => {
            const curr = document.documentElement.getAttribute('data-theme') || 'dark';
            const next = curr === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('jgs-theme', next);
            if (icon) {
                icon.className = next === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            }
        });
    })();

    /* Navbar subtle scroll effect */
    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        const y = scrollY;
        nav.classList.toggle('scrolled', y > 40);
    }, { passive:true });

    /* Mobile menu */
    const tog   = document.getElementById('menu-toggle');
    const links = document.getElementById('nav-links');
    const icon  = document.getElementById('menu-icon');
    if (tog && links) {
        tog.addEventListener('click', () => {
            const open = links.classList.toggle('open');
            if (nav) nav.classList.toggle('menu-open', open);
            document.body.classList.toggle('menu-open', open);
            icon.className = open ? 'fas fa-times' : 'fas fa-bars';
            if (open && window.gsap) {
                gsap.fromTo(links.querySelectorAll('li'), { x:30,opacity:0 }, { x:0,opacity:1,stagger:.05,duration:.35,ease:'power3.out',delay:.05 });
            }
        });
        links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { 
            links.classList.remove('open'); 
            if (nav) nav.classList.remove('menu-open');
            document.body.classList.remove('menu-open');
            icon.className = 'fas fa-bars'; 
        }));
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && links.classList.contains('open')) {
                links.classList.remove('open');
                if (nav) nav.classList.remove('menu-open');
                document.body.classList.remove('menu-open');
                icon.className = 'fas fa-bars';
            }
        });
    }

    /* Smooth anchor scroll */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const t = document.querySelector(a.getAttribute('href'));
            if (!t) return; e.preventDefault();
            if (lenis) lenis.scrollTo(t, { offset:-80 });
            else t.scrollIntoView({ behavior:'smooth' });
        });
    });

    /* Magnetic buttons */
    if (window.gsap) {
        document.querySelectorAll('.magnetic').forEach(b => {
            b.addEventListener('mousemove', e => {
                const r = b.getBoundingClientRect();
                gsap.to(b, { x:(e.clientX-r.left-r.width/2)*.25, y:(e.clientY-r.top-r.height/2)*.25, duration:.3, ease:'power2.out' });
            });
            b.addEventListener('mouseleave', () => gsap.to(b, { x:0,y:0,duration:.6,ease:'elastic.out(1,.5)' }));
        });
    }
}

/* ── Media Lightbox ────────────────────────────── */
function initMediaLightbox() {
    const vlb      = document.getElementById('vlb');
    const vid      = document.getElementById('vlb-video');
    const img      = document.getElementById('vlb-img');
    const closeBtn = document.getElementById('vlb-close');
    const backdrop = document.getElementById('vlb-backdrop');
    if (!vlb || !vid || !img) return;

    function open(src, type) {
        if (type === 'video') {
            vid.src = src;
            vid.style.display = 'block';
            img.style.display = 'none';
            vid.load();
            vid.play().catch(() => {});
        } else {
            img.src = src;
            img.style.display = 'block';
            vid.style.display = 'none';
        }
        vlb.classList.add('vlb-open');
        document.body.style.overflow = 'hidden';
    }

    function close() {
        vlb.classList.remove('vlb-open');
        vid.pause();
        setTimeout(() => { vid.src = ''; img.src = ''; }, 300);
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.cont-item--video[data-video]').forEach(item => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', () => open(item.dataset.video, 'video'));
    });

    document.querySelectorAll('[data-img]').forEach(item => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', () => open(item.dataset.img, 'img'));
    });

    closeBtn.addEventListener('click', close);
    backdrop.addEventListener('click', close);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && vlb.classList.contains('vlb-open')) close(); });
}

/* ── Contenido filter (con paginación) ──────────── */
function initContenidoFilter() {
    const PAGE_SIZE = 6;
    const btns   = document.querySelectorAll('.cf-btn');
    const items  = Array.from(document.querySelectorAll('.cont-item'));
    const pager  = document.getElementById('cont-pagination');
    const prevBtn = document.getElementById('cont-prev');
    const nextBtn = document.getElementById('cont-next');
    const status  = document.getElementById('cont-page-status');
    if (!btns.length) return;

    const activeBtn = document.querySelector('.cf-btn.active');
    let currentFilter = activeBtn ? activeBtn.dataset.filter : 'brand';
    let currentPage = 0;

    function itemsForFilter(f) {
        return items.filter(item => f === 'all' || item.dataset.cat === f);
    }

    function renderPage(animate) {
        const filtered = itemsForFilter(currentFilter);
        const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
        currentPage = Math.min(currentPage, totalPages - 1);

        const start = currentPage * PAGE_SIZE;
        const pageItems = filtered.slice(start, start + PAGE_SIZE);
        const pageItemsSet = new Set(pageItems);

        const toShow = [];
        const toHide = [];
        items.forEach(item => {
            const shouldShow = pageItemsSet.has(item);
            const isHidden = item.classList.contains('cf-hidden');
            if (shouldShow && isHidden) toShow.push(item);
            if (!shouldShow && !isHidden) toHide.push(item);
        });

        if (pager) {
            pager.classList.toggle('cont-pagination--hidden', filtered.length <= PAGE_SIZE);
        }
        if (status) status.textContent = `${currentPage + 1} / ${totalPages}`;
        if (prevBtn) prevBtn.disabled = currentPage === 0;
        if (nextBtn) nextBtn.disabled = currentPage >= totalPages - 1;

        if (window.gsap && animate) {
            gsap.killTweensOf(items);
            if (toHide.length > 0) {
                gsap.to(toHide, {
                    opacity: 0, y: -10, scale: 0.95, duration: 0.22, stagger: 0.015, ease: 'power2.in',
                    onComplete: () => {
                        toHide.forEach(item => item.classList.add('cf-hidden'));
                        showNew();
                    }
                });
            } else {
                showNew();
            }
            function showNew() {
                if (toShow.length > 0) {
                    toShow.forEach(item => item.classList.remove('cf-hidden'));
                    gsap.fromTo(toShow,
                        { opacity: 0, y: 15, scale: 0.95 },
                        { opacity: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.03, ease: 'power2.out',
                          onComplete: () => { if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh(); } }
                    );
                } else if (typeof ScrollTrigger !== 'undefined') {
                    ScrollTrigger.refresh();
                }
            }
        } else {
            toHide.forEach(item => item.classList.add('cf-hidden'));
            toShow.forEach(item => item.classList.remove('cf-hidden'));
            if (window.gsap) gsap.set(toShow, { opacity: 0, y: 15, scale: 0.95 });
            if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
        }
    }

    // Estado inicial
    items.forEach(item => item.classList.add('cf-hidden'));
    renderPage(false);

    // Animar entrada de los items visibles al hacer scroll
    if (window.ScrollTrigger && window.gsap) {
        ScrollTrigger.create({
            trigger: '#cont-grid',
            start: 'top 85%',
            once: true,
            onEnter: () => {
                const visible = items.filter(item => !item.classList.contains('cf-hidden'));
                gsap.to(visible, {
                    opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.04, ease: 'power2.out',
                    onComplete: () => ScrollTrigger.refresh()
                });
            }
        });
    }

    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.classList.contains('active')) return;
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            currentPage = 0;
            renderPage(true);
        });
    });

    if (prevBtn) prevBtn.addEventListener('click', () => {
        if (currentPage > 0) {
            currentPage -= 1;
            renderPage(true);
            document.getElementById('cont-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
    if (nextBtn) nextBtn.addEventListener('click', () => {
        const totalPages = Math.max(1, Math.ceil(itemsForFilter(currentFilter).length / PAGE_SIZE));
        if (currentPage < totalPages - 1) {
            currentPage += 1;
            renderPage(true);
            document.getElementById('cont-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
}

/* ── Card Spotlight Glow ───────────────────────── */
function initCardSpotlight() {
    const cards = document.querySelectorAll('.cap-card, .prc, .price-card, .results-card, .svc-col');
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
}

/* ── Region Switch (discreto y expandible) ─────────── */
function initRegionSwitch() {
    const toggle = document.getElementById('region-switch-toggle');
    const wrap = document.querySelector('.region-switch');
    if (!toggle || !wrap) return;

    const close = () => {
        wrap.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = wrap.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', (e) => {
        if (!wrap.contains(e.target)) close();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') close();
    });
}

/* ── Boot ──────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
    initThreeHero();
    initPreloader(main);
    initCardSpotlight();
    initContenidoFilter();
    initMediaLightbox();
    initAssistant();
    initRegionSwitch();
});

/* ── Assistant AI (RAG + Guardrails + Anti-Repetition + Form Handoff) ── */
function initAssistant() {
    const trigger = document.getElementById('assistant-trigger');
    const chatbox = document.getElementById('assistant-chatbox');
    const closeBtn = document.getElementById('chatbox-close');
    const tooltip = document.getElementById('assistant-tooltip');
    const messagesContainer = document.getElementById('chatbox-messages');
    const quickOptions = document.getElementById('quick-options');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('chat-send');

    if (!trigger || !chatbox || !closeBtn) return;

    let lastUserQueryText = '';

    // Show tooltip after 3s, then re-show every 45s if chat is still closed
    function showTooltip() {
        if (!tooltip || chatbox.classList.contains('open')) return;
        tooltip.classList.add('show');
        setTimeout(() => tooltip.classList.remove('show'), 5500);
    }
    setTimeout(showTooltip, 3000);
    setInterval(showTooltip, 45000);

    // Toggle chatbox
    trigger.addEventListener('click', () => {
        chatbox.classList.add('open');
        if (tooltip) tooltip.classList.remove('show');
        setTimeout(() => {
            if (messagesContainer) messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }, 100);
        if (chatInput) chatInput.focus();
    });

    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        chatbox.classList.remove('open');
    });

    // Helper: Navigate to #contacto form and pre-fill user's query
    function handoffToContactForm(options = {}) {
        const projectType = options.projectType || 'Página web';
        const prefillText = (options.prefill || lastUserQueryText || '').trim();
        const contactSection = document.getElementById('contacto');

        if (!contactSection) {
            window.location.href = `index.html#contacto`;
            return;
        }

        // On mobile/tablet, close the chatbox so the user sees the contact form clearly
        if (window.innerWidth <= 900) {
            chatbox.classList.remove('open');
        }

        if (typeof window.selectProjectType === 'function') {
            window.selectProjectType(projectType, 'assistant_rag_handoff');
        } else {
            if (lenis) lenis.scrollTo(contactSection, { offset: -60 });
            else contactSection.scrollIntoView({ behavior: 'smooth' });
        }

        const detailsField = document.getElementById('form-details') || document.getElementById('cf-msg');
        if (detailsField && prefillText) {
            const ignoredGeneric = ['servicios disponibles', 'automatizacion ia', 'caso rival fit', 'tiempos de entrega', 'tarifas y precios', 'como empezamos', 'cuales son los precios'];
            if (!ignoredGeneric.includes(prefillText.toLowerCase()) && !detailsField.value.trim()) {
                detailsField.value = prefillText;
            }
        }

        const formCard = contactSection.querySelector('.vz-form-card') || contactSection;
        if (formCard) {
            formCard.classList.remove('rag-form-highlight');
            void formCard.offsetWidth;
            formCard.classList.add('rag-form-highlight');
            setTimeout(() => formCard.classList.remove('rag-form-highlight'), 2600);
        }

        setTimeout(() => {
            const firstEmptyInput = document.getElementById('form-name') || detailsField;
            if (firstEmptyInput && !firstEmptyInput.value.trim()) {
                firstEmptyInput.focus({ preventScroll: true });
            } else if (detailsField) {
                detailsField.focus({ preventScroll: true });
            }
        }, 650);
    }

    // Intercept clicks on anchor links inside chat messages (e.g. [Formulario de Contacto](#contacto))
    if (messagesContainer) {
        messagesContainer.addEventListener('click', (e) => {
            const anchor = e.target.closest('a.chat-anchor-link, a[href^="#"]');
            if (!anchor) return;

            const href = anchor.getAttribute('href') || '';
            if (href === '#contacto' || anchor.dataset.chatAction === 'scroll-contact') {
                e.preventDefault();
                handoffToContactForm({ prefill: lastUserQueryText });
                return;
            }

            if (href.startsWith('#') && href.length > 1) {
                const targetEl = document.querySelector(href);
                if (targetEl) {
                    e.preventDefault();
                    if (window.innerWidth <= 900) chatbox.classList.remove('open');
                    if (lenis) lenis.scrollTo(targetEl, { offset: -70 });
                    else targetEl.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    }

    // Handle Quick Option clicks
    if (quickOptions) {
        quickOptions.addEventListener('click', (e) => {
            const btn = e.target.closest('.opt-btn');
            if (!btn) return;

            if (btn.dataset.action === 'scroll-contact') {
                handoffToContactForm({
                    projectType: btn.dataset.projectType || 'Página web',
                    prefill: btn.dataset.prefill || lastUserQueryText
                });
                return;
            }

            const url = btn.dataset.url;
            if (url) {
                if (url.startsWith('#')) {
                    if (url === '#contacto') {
                        handoffToContactForm({ prefill: lastUserQueryText });
                    } else {
                        const targetEl = document.querySelector(url);
                        if (targetEl) {
                            if (window.innerWidth <= 900) chatbox.classList.remove('open');
                            if (lenis) lenis.scrollTo(targetEl, { offset: -70 });
                            else targetEl.scrollIntoView({ behavior: 'smooth' });
                        }
                    }
                    return;
                }
                if (btn.dataset.external === 'true' || url.startsWith('http')) {
                    window.open(url, '_blank', 'noopener,noreferrer');
                } else {
                    window.location.href = url;
                }
                return;
            }

            const queryText = btn.dataset.query || btn.textContent.trim();
            handleUserQuery(queryText);
        });
    }

    // Handle input field send
    function handleSend() {
        if (!chatInput) return;
        const query = chatInput.value.trim();
        if (!query) return;

        chatInput.value = '';
        handleUserQuery(query);
    }

    async function handleUserQuery(query) {
        lastUserQueryText = query;
        addUserMessage(query);
        if (quickOptions) quickOptions.style.display = 'none';

        showTypingIndicator();

        // Calculate dynamic typing delay for realistic interaction
        const typingDelay = Math.min(Math.max(query.length * 18, 480), 1150);

        try {
            let aiResult = null;
            if (window.JGAIEngine && typeof window.JGAIEngine.processUserMessage === 'function') {
                aiResult = await window.JGAIEngine.processUserMessage(query);
            }

            setTimeout(() => {
                removeTypingIndicator();

                if (aiResult) {
                    const formattedHtml = window.jgFormatMarkdown
                        ? window.jgFormatMarkdown(aiResult.text)
                        : aiResult.text;

                    addAssistantMessage(formattedHtml, {
                        isSuccess: aiResult.isLeadCaptured,
                        isRedirect: Boolean(aiResult.guardrailTriggered || aiResult.notFoundRedirect)
                    });
                    renderSuggestions(aiResult.suggestions || []);

                    if (aiResult.isLeadCaptured && typeof trackConversionEvent === 'function') {
                        trackConversionEvent('chat_lead_captured', { query });
                    }
                } else {
                    addAssistantMessage("Disculpa, no pude procesar esa consulta. Puedes enviarnos tu mensaje directamente en el <a href=\"#contacto\" class=\"chat-link chat-anchor-link\" data-chat-action=\"scroll-contact\">Formulario de Contacto</a>.");
                }
            }, typingDelay);
        } catch (err) {
            console.error('[Assistant] Error:', err);
            setTimeout(() => {
                removeTypingIndicator();
                addAssistantMessage("Ha ocurrido un error inesperado. Puedes escribir directamente a Jesús en el <a href=\"#contacto\" class=\"chat-link chat-anchor-link\" data-chat-action=\"scroll-contact\">Formulario de Contacto</a> o en <a href=\"presupuesto.html\" class=\"chat-link\">Presupuesto</a>.");
            }, 500);
        }
    }

    if (sendBtn) sendBtn.addEventListener('click', handleSend);
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSend();
        });
    }

    function getTime() {
        return new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    }

    function addUserMessage(text) {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message user-msg';
        msgDiv.innerHTML = `<div class="msg-bubble">${escapeHtml(text)}</div><span class="msg-time">${getTime()}</span>`;
        messagesContainer.appendChild(msgDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function addAssistantMessage(htmlContent, opts = {}) {
        const isSuccess = typeof opts === 'boolean' ? opts : Boolean(opts.isSuccess);
        const isRedirect = typeof opts === 'object' && Boolean(opts.isRedirect);
        const msgDiv = document.createElement('div');
        msgDiv.className = `message assistant-msg${isSuccess ? ' lead-success-msg' : ''}${isRedirect ? ' redirect-contact-msg' : ''}`;
        msgDiv.innerHTML = `<div class="msg-bubble">${htmlContent}</div><span class="msg-time">${getTime()}</span>`;
        messagesContainer.appendChild(msgDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    let typingIndicator = null;
    function showTypingIndicator() {
        if (typingIndicator) return;
        typingIndicator = document.createElement('div');
        typingIndicator.className = 'message assistant-msg typing-indicator-msg';
        typingIndicator.innerHTML = `
            <div class="msg-bubble">
                <div class="typing-status-text">Jesús está escribiendo...</div>
                <div class="typing-dots"><span></span><span></span><span></span></div>
            </div>`;
        messagesContainer.appendChild(typingIndicator);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function removeTypingIndicator() {
        if (typingIndicator) {
            typingIndicator.remove();
            typingIndicator = null;
        }
    }

    function renderSuggestions(suggestions = []) {
        if (!quickOptions) return;
        quickOptions.innerHTML = '';

        if (!suggestions || suggestions.length === 0) {
            quickOptions.style.display = 'none';
            return;
        }

        suggestions.forEach(opt => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'opt-btn';

            if (opt.action === 'scroll-contact') {
                btn.classList.add('opt-btn--contact');
                btn.dataset.action = 'scroll-contact';
                if (opt.projectType) btn.dataset.projectType = opt.projectType;
                if (opt.prefill) btn.dataset.prefill = opt.prefill;
                btn.innerHTML = `<i class="fas fa-paper-plane" style="font-size:0.72em; margin-right:4px;"></i> ${opt.text}`;
            } else if (opt.url) {
                btn.dataset.url = opt.url;
                if (opt.external) btn.dataset.external = 'true';
                const iconClass = opt.url.startsWith('#') ? 'fa-arrow-down' : 'fa-arrow-up-right-from-square';
                btn.innerHTML = `${opt.text} <i class="fas ${iconClass}" style="font-size:0.7em; margin-left:4px; opacity:0.75;"></i>`;
            } else {
                btn.dataset.query = opt.query || opt.text;
                btn.textContent = opt.text;
            }
            quickOptions.appendChild(btn);
        });

        quickOptions.style.display = 'flex';
        messagesContainer.appendChild(quickOptions);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function escapeHtml(str) {
        return (str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }
}

/* ══════════════════════════════════════════════════
   LOGICA: STICKY CTA MOVIL Y DIAGNÓSTICO EXPRESS QUIZ
══════════════════════════════════════════════════ */

function initMobileStickyCTA() {
    const bar = document.getElementById('mobile-sticky-cta');
    if (!bar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 350) {
            bar.classList.add('show');
        } else {
            bar.classList.remove('show');
        }
    }, { passive: true });
}

function initExpressQuiz() {
    const quizSection = document.getElementById('express-quiz');
    if (!quizSection) return;

    const steps = quizSection.querySelectorAll('.quiz-step');
    const fill = document.getElementById('quiz-progress-fill');
    const answers = { q1: '', q2: '', q3: '' };

    const opts = quizSection.querySelectorAll('.quiz-opt-btn');
    opts.forEach(opt => {
        opt.addEventListener('click', () => {
            const stepNum = parseInt(opt.dataset.quizQ, 10);
            const val = opt.dataset.quizVal;
            answers[`q${stepNum}`] = val;

            if (stepNum < 3) {
                steps.forEach(s => s.classList.remove('active'));
                const nextStep = quizSection.querySelector(`.quiz-step[data-step="${stepNum + 1}"]`);
                if (nextStep) nextStep.classList.add('active');
                if (fill) fill.style.width = `${((stepNum + 1) / 3) * 100}%`;
            } else {
                showQuizResults(answers);
            }
        });
    });

    const resetBtn = document.getElementById('quiz-reset-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            answers.q1 = ''; answers.q2 = ''; answers.q3 = '';
            steps.forEach(s => s.classList.remove('active'));
            const firstStep = quizSection.querySelector('.quiz-step[data-step="1"]');
            if (firstStep) firstStep.classList.add('active');
            if (fill) fill.style.width = '33.33%';
        });
    }

    function showQuizResults(ans) {
        steps.forEach(s => s.classList.remove('active'));
        const resultStep = quizSection.querySelector('.quiz-step[data-step="result"]');
        if (!resultStep) return;

        resultStep.classList.add('active');
        if (fill) fill.style.width = '100%';

        let res = {
            title: "Web Corporativa & Autoridad",
            desc: "Tu negocio necesita una presencia digital sólida, de alto impacto y orientada a transmitir confianza absoluta y captar clientes en piloto automático.",
            tipoParam: "web",
            priceTag: "Desde $250 USD",
            features: ["Diseño exclusivo responsive", "SEO & Analítica configurada", "Formulario & WhatsApp directo", "100% Adaptada a móvil"]
        };

        if (ans.q1 === 'manual' || ans.q2 === 'auto') {
            res = {
                title: "Sistema de Automatización con IA",
                desc: "Tu principal cuello de botella es la pérdida de tiempo en tareas repetitivas. Diseñamos e integramos flujos inteligentes con n8n, Make e IA para liberar más de 15h a la semana.",
                tipoParam: "automatizacion",
                priceTag: "Desde $650 USD",
                features: ["Integración de herramientas (CRM, Email)", "Agentes IA conversacionales 24/7", "Eliminación de tareas repetitivas", "Optimización de operativa interna"]
            };
        } else if (ans.q1 === 'app' || ans.q2 === 'app') {
            res = {
                title: "Desarrollo de App / Plataforma SaaS",
                desc: "Necesitas una arquitectura a medida escalable. Desarrollamos portales web privados, CRMs personalizados o plataformas SaaS con Next.js y Supabase.",
                tipoParam: "app",
                priceTag: "Desde $1.000 USD",
                features: ["Panel de control interactivo", "Base de datos segura & APIs", "Gestión de usuarios y pagos", "Código propio 100% escalable"]
            };
        } else if (ans.q1 === 'leads' && ans.q2 === 'sales') {
            res = {
                title: "Landing Page de Alta Conversión",
                desc: "Ideal para captar clientes inmediatos y maximizar el retorno de tu publicidad. Una estructura diseñada 100% para transformar visitas en mensajes directos.",
                tipoParam: "landing",
                priceTag: "Desde $250 USD",
                features: ["Estructura orientada a ventas", "Carga ultrarrápida (<1s)", "Integración con WhatsApp & CRM", "Optimización móvil avanzada"]
            };
        } else if (ans.q1 === 'leads' || ans.q2 === 'sales') {
            res = {
                title: "Tienda Online / E-Commerce",
                desc: "Tu prioridad es impulsar las ventas. Una plataforma e-commerce completa con catálogo, pagos automatizados y checkout sin fricción.",
                tipoParam: "ecom",
                priceTag: "Desde $850 USD",
                features: ["Catálogo dinámico de productos", "Pasarelas de pago (Stripe/Zelle)", "Panel de control de pedidos", "Sin comisiones por venta"]
            };
        }

        // Incorporar el plazo seleccionado en la pregunta 3
        if (ans.q3 === 'urgent') {
            res.features.unshift("Entrega prioritaria (1 - 2 semanas)");
        } else if (ans.q3 === 'month') {
            res.features.unshift("Plazo estimado (3 - 4 semanas)");
        } else if (ans.q3 === 'flexible') {
            res.features.unshift("Propuesta & alcance a medida");
        }

        const titleEl = document.getElementById('quiz-res-title');
        const descEl = document.getElementById('quiz-res-desc');
        const featsEl = document.getElementById('quiz-res-features');
        const ctaBtn = document.getElementById('quiz-res-cta');
        const badgeEl = quizSection.querySelector('.quiz-result-badge');

        const typeLabelMap = {
            web: 'Página web',
            landing: 'Página web',
            ecom: 'E-commerce',
            automatizacion: 'Automatización / IA',
            ia: 'Automatización / IA',
            app: 'Software a medida'
        };
        const targetLabel = typeLabelMap[res.tipoParam] || 'Página web';

        if (titleEl) titleEl.textContent = res.title;
        if (descEl) descEl.textContent = res.desc;
        if (badgeEl) {
            badgeEl.textContent = `DIAGNÓSTICO COMPLETADO // ${res.priceTag}`;
        }
        if (featsEl) {
            featsEl.innerHTML = res.features.map(f => `<span class="quiz-rf-item"><i class="fas fa-check"></i> ${f}</span>`).join('');
        }
        if (ctaBtn) {
            ctaBtn.textContent = `Solicitar propuesta para ${res.title} →`;
            const hasInlineContact = document.getElementById('contacto') && document.getElementById('project-chips');
            if (hasInlineContact) {
                ctaBtn.href = '#contacto';
                ctaBtn.setAttribute('onclick', `selectProjectType('${targetLabel}', 'quiz_result')`);
            } else {
                ctaBtn.href = `presupuesto.html?tipo=${res.tipoParam}`;
                ctaBtn.removeAttribute('onclick');
            }
        }
    }
}

/* ── Contact Form Google Sheets Integration ───────────────── */
function initIndexContactForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    const SHEETS_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbzX01G9pz9yjuG7Vw1d-nzMTHFKdO-vZmLiW37I1jg1RaZzTCsNmqJmgmtLXARujCry/exec';

    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
        }

        const name = document.getElementById('cf-name') ? document.getElementById('cf-name').value.trim() : '';
        const email = document.getElementById('cf-email') ? document.getElementById('cf-email').value.trim() : '';
        const projectType = document.getElementById('form-project-type') ? document.getElementById('form-project-type').value : 'Página web';
        const message = document.getElementById('cf-msg') ? document.getElementById('cf-msg').value.trim() : '';

        // Analytics & Ads Conversion Event
        if (typeof trackConversionEvent === 'function') {
            trackConversionEvent('form_submit', { project_type: projectType, page: 'index' });
        }
        if (typeof gtag === 'function') {
            gtag('event', 'conversion', { 'send_to': 'AW-18402857875/uBXJCJCavuUcEJOnIcdE' });
        }

        // Send to Google Sheets Web App
        const sheetsData = new URLSearchParams();
        sheetsData.append('name', name);
        sheetsData.append('_replyto', email);
        sheetsData.append('tipo_proyecto', projectType);
        sheetsData.append('message', message);
        sheetsData.append('region', 'ES');
        sheetsData.append('fecha', new Date().toISOString());

        try {
            await fetch(SHEETS_WEBAPP_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
                body: sheetsData.toString()
            });
        } catch (err) {
            console.warn('Google Sheets sync:', err);
        }

        // Send to Formspree
        const formspreeData = new FormData(form);
        try {
            await fetch(form.action || 'https://formspree.io/f/mqakvjbe', {
                method: 'POST',
                body: formspreeData,
                headers: { 'Accept': 'application/json' }
            });
        } catch (err) {
            console.warn('Formspree sync:', err);
        }

        // Display feedback message
        let feedback = document.getElementById('index-form-feedback');
        if (!feedback) {
            feedback = document.createElement('div');
            feedback.id = 'index-form-feedback';
            feedback.style.cssText = 'margin-top:16px; padding:16px; border-radius:12px; background:rgba(52,211,153,0.12); border:1px solid rgba(52,211,153,0.3); color:#34d399; font-size:0.9rem; text-align:center; font-family:var(--f-b);';
            form.appendChild(feedback);
        }

        feedback.style.display = 'block';
        feedback.innerHTML = '<i class="fas fa-check-circle"></i> <strong>¡Solicitud enviada con éxito!</strong><br>Te contactaremos en menos de 24 horas. ¡Muchas gracias!';

        if (submitBtn) {
            submitBtn.style.display = 'none';
        }
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initMobileStickyCTA();
        initExpressQuiz();
        initIndexContactForm();
    });
} else {
    initMobileStickyCTA();
    initExpressQuiz();
    initIndexContactForm();
}

/* ── Global CTA Select Project Type Handler (venezuela.html style) ── */
window.selectChip = function(btn, value) {
    if (!btn) return;
    const parent = btn.parentElement;
    if (parent) {
        parent.querySelectorAll('.vz-chip-btn, .chip-btn').forEach(el => el.classList.remove('selected'));
    }
    btn.classList.add('selected');
    const input = document.getElementById('form-project-type');
    if (input) input.value = value;
};

window.selectProjectType = function(typeName, sourceId) {
    if (typeof trackConversionEvent === 'function') {
        trackConversionEvent('click_proposal', { source: sourceId || 'cta', preselected_type: typeName });
    }

    const contactSection = document.getElementById('contacto');
    const projectChips = document.getElementById('project-chips');

    if (contactSection && projectChips) {
        const chipMap = {
            'Página web': 'Página web',
            'Landing Page': 'Página web',
            'Web Corporativa': 'Página web',
            'E-commerce': 'E-commerce',
            'Tienda Online': 'E-commerce',
            'Automatización / IA': 'Automatización / IA',
            'Automatización & IA': 'Automatización / IA',
            'Software a medida': 'Software a medida',
            'App / SaaS': 'Software a medida',
            'Branding & Contenido': 'Página web'
        };
        const targetChip = chipMap[typeName] || typeName;
        projectChips.querySelectorAll('.vz-chip-btn, .chip-btn').forEach(btn => {
            if (btn.textContent.trim().toLowerCase() === targetChip.toLowerCase()) {
                window.selectChip(btn, btn.textContent.trim());
            }
        });
        contactSection.scrollIntoView({ behavior: 'smooth' });
        return;
    }

    const typeParams = {
        'Página web': 'web',
        'Landing Page': 'landing',
        'Web Corporativa': 'web',
        'E-commerce': 'ecom',
        'Tienda Online': 'ecom',
        'Automatización / IA': 'ia',
        'Automatización & IA': 'ia',
        'Software a medida': 'app',
        'App / SaaS': 'app'
    };
    const p = typeParams[typeName] || 'web';

    window.location.href = `presupuesto.html?tipo=${p}`;
};

/* ═══════════════════════════════════════════════════════════
   DYNAMIC ARCHITECTURAL SCHEMATICS ENGINE (#problema & #ia)
   ═══════════════════════════════════════════════════════════ */
(function initDynamicSchematics() {
    /* ── Los textos que rotan solos reservan la altura del más largo,
       para que la página no salte mientras se lee (JGS-002) ── */
    function lockRotatingTextHeights() {
        const groups = [
            ['diag-funnel-lbl', '#diag-funnel-steps [data-lbl]', 'data-lbl'],
            ['diag-pipe-stage-name', '#diag-card-03 [data-stage]', 'data-stage'],
            ['diag-pipe-trace', '#diag-card-03 [data-trace]', 'data-trace']
        ];
        groups.forEach(([id, sourceSelector, attr]) => {
            const el = document.getElementById(id);
            if (!el) return;
            // El rótulo se fija a sí mismo; los del pipeline, a su fila
            const box = id === 'diag-funnel-lbl' ? el : el.parentElement;
            const current = el.innerHTML;
            box.style.minHeight = '';
            let max = 0;
            document.querySelectorAll(sourceSelector).forEach(source => {
                el.textContent = source.getAttribute(attr);
                max = Math.max(max, Math.ceil(box.getBoundingClientRect().height));
            });
            el.innerHTML = current;
            if (max) box.style.minHeight = max + 'px';
        });
    }

    function setup() {
        /* ── 01. CRO FUNNEL: Checkpoint Sync + Counter + Hover/Click ── */
        const funnelCard = document.getElementById('diag-card-01');
        if (funnelCard) {
            const steps = Array.from(funnelCard.querySelectorAll('#diag-funnel-steps span[data-step]'));
            const dots = Array.from(funnelCard.querySelectorAll('.diag-cp-dot'));
            const valEl = document.getElementById('diag-funnel-val');
            const lblEl = document.getElementById('diag-funnel-lbl');
            const svgLbl = document.getElementById('diag-funnel-svg-label');
            let funnelIdx = 2;
            let funnelPaused = false;

            function animateValue(targetFloat, durationMs) {
                if (!valEl) return;
                const startVal = parseFloat(valEl.textContent) || 1.0;
                const t0 = performance.now();
                function tick(now) {
                    const p = Math.min((now - t0) / durationMs, 1);
                    const ease = 1 - Math.pow(1 - p, 3);
                    const cur = startVal + (targetFloat - startVal) * ease;
                    valEl.textContent = cur.toFixed(1);
                    if (p < 1) requestAnimationFrame(tick);
                }
                requestAnimationFrame(tick);
            }

            function activateFunnelStep(idx, animateNum) {
                funnelIdx = idx;
                steps.forEach((s, i) => s.classList.toggle('is-active', i === idx));
                dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
                const activeStep = steps[idx];
                if (activeStep) {
                    const targetMult = parseFloat(activeStep.getAttribute('data-mult') || '3.4');
                    if (animateNum) animateValue(targetMult, 420);
                    else if (valEl) valEl.textContent = targetMult.toFixed(1);
                    if (lblEl) lblEl.textContent = activeStep.getAttribute('data-lbl') || '';
                    if (svgLbl) svgLbl.textContent = activeStep.getAttribute('data-svg') || 'ARQUITECTURA CRO';
                }
            }

            steps.forEach((s, i) => {
                s.addEventListener('mouseenter', () => { funnelPaused = true; activateFunnelStep(i, true); });
                s.addEventListener('click', () => { funnelPaused = true; activateFunnelStep(i, true); });
            });
            funnelCard.addEventListener('mouseleave', () => { funnelPaused = false; });

            setInterval(() => {
                if (funnelPaused || document.hidden) return;
                const next = (funnelIdx + 1) % steps.length;
                activateFunnelStep(next, true);
            }, 2200);
        }

        /* ── 02. AI SWITCHBOARD: Live Queue Routing + Hub Radar Pulse ── */
        const routerCard = document.getElementById('diag-card-02');
        if (routerCard) {
            const inItems = Array.from(routerCard.querySelectorAll('#diag-router-in .diag-dm-item'));
            const outItems = Array.from(routerCard.querySelectorAll('#diag-router-out .diag-out-item'));
            const hubCore = document.getElementById('diag-hub-core');
            const hubSpeed = document.getElementById('diag-hub-speed');
            let routeIdx = 0;
            let routePaused = false;

            function activateRoute(idx) {
                routeIdx = idx;
                inItems.forEach((el, i) => el.classList.toggle('is-active', i === idx));
                outItems.forEach((el, i) => el.classList.toggle('is-active', i === idx));
                if (hubSpeed && inItems[idx]) {
                    hubSpeed.textContent = inItems[idx].getAttribute('data-speed') || '0.8s';
                }
                if (hubCore) {
                    hubCore.classList.remove('is-pulsing');
                    void hubCore.offsetWidth;
                    hubCore.classList.add('is-pulsing');
                }
            }

            inItems.forEach((el, i) => {
                el.addEventListener('mouseenter', () => { routePaused = true; activateRoute(i); });
                el.addEventListener('click', () => { routePaused = true; activateRoute(i); });
            });
            outItems.forEach((el, i) => {
                el.addEventListener('mouseenter', () => { routePaused = true; activateRoute(i); });
                el.addEventListener('click', () => { routePaused = true; activateRoute(i); });
            });
            routerCard.addEventListener('mouseleave', () => { routePaused = false; });

            setInterval(() => {
                if (routePaused || document.hidden) return;
                activateRoute((routeIdx + 1) % inItems.length);
            }, 1900);
        }

        /* ── 03. DAG PIPELINE: 4-Node Execution Wave + Laser Connectors + Inspector ── */
        const dagCard = document.getElementById('diag-card-03');
        if (dagCard) {
            const nodes = Array.from(dagCard.querySelectorAll('.diag-dag-node'));
            const links = Array.from(dagCard.querySelectorAll('.diag-dag-link'));
            const stageName = document.getElementById('diag-pipe-stage-name');
            const traceEl = document.getElementById('diag-pipe-trace');
            const msEl = document.getElementById('diag-pipe-ms');
            let dagIdx = 1;
            let dagPaused = false;

            function activateDagNode(idx) {
                dagIdx = idx;
                nodes.forEach((n, i) => {
                    n.classList.toggle('diag-dag-node--active', i === idx);
                    n.classList.toggle('diag-dag-node--done', i < idx);
                });
                links.forEach((l, i) => {
                    l.classList.toggle('is-firing', i === idx - 1 || (idx === 0 && i === 0));
                });
                const activeNode = nodes[idx];
                if (activeNode) {
                    if (stageName) stageName.textContent = activeNode.getAttribute('data-stage') || 'PIPELINE // N8N_SUPABASE_SYNC';
                    if (traceEl) traceEl.textContent = activeNode.getAttribute('data-trace') || '';
                    if (msEl) msEl.textContent = activeNode.getAttribute('data-ms') || '180ms';
                }
            }

            nodes.forEach((n, i) => {
                n.addEventListener('mouseenter', () => { dagPaused = true; activateDagNode(i); });
                n.addEventListener('click', () => { dagPaused = true; activateDagNode(i); });
            });
            dagCard.addEventListener('mouseleave', () => { dagPaused = false; });

            setInterval(() => {
                if (dagPaused || document.hidden) return;
                activateDagNode((dagIdx + 1) % nodes.length);
            }, 1450);
        }

        /* ── 04. CUSTOM CORE: Animated Radial Gauge + Stack Scanner ── */
        const coreCard = document.getElementById('diag-card-04');
        if (coreCard) {
            const rows = Array.from(coreCard.querySelectorAll('#diag-core-rows .diag-spec-row'));
            const arc = document.getElementById('diag-core-arc');
            const numEl = document.getElementById('diag-core-num');
            const lblEl = document.getElementById('diag-core-lbl');
            const lcpEl = document.getElementById('diag-core-lcp');
            const gaugeWrap = document.getElementById('diag-gauge-trigger');
            const CIRC = 201;
            let coreIdx = 0;
            let corePaused = false;

            function animateGauge(targetScore, durationMs) {
                if (!arc || !numEl) return;
                const startScore = parseInt(numEl.textContent, 10) || 40;
                const t0 = performance.now();
                function step(now) {
                    const p = Math.min((now - t0) / durationMs, 1);
                    const ease = 1 - Math.pow(1 - p, 3);
                    const cur = Math.round(startScore + (targetScore - startScore) * ease);
                    numEl.textContent = String(cur);
                    const offset = CIRC - (cur / 100) * (CIRC - 3);
                    arc.style.strokeDashoffset = String(Math.max(2, offset));
                    if (p < 1) requestAnimationFrame(step);
                }
                requestAnimationFrame(step);
            }

            function activateCoreRow(idx, sweepFromZero) {
                coreIdx = idx;
                rows.forEach((r, i) => r.classList.toggle('is-active', i === idx));
                const row = rows[idx];
                if (!row) return;
                const targetScore = parseInt(row.getAttribute('data-score') || '99', 10);
                const lbl = row.getAttribute('data-lbl') || 'CORE VITAL';
                const meta = row.getAttribute('data-meta') || 'LCP';
                const val = row.getAttribute('data-val') || '0.4s';

                if (lblEl) lblEl.textContent = lbl;
                if (lcpEl) lcpEl.innerHTML = `${meta} <span>${val}</span>`;
                if (sweepFromZero && numEl && arc) {
                    numEl.textContent = '12';
                    arc.style.strokeDashoffset = '180';
                }
                animateGauge(targetScore, sweepFromZero ? 900 : 420);
            }

            rows.forEach((r, i) => {
                r.addEventListener('mouseenter', () => { corePaused = true; activateCoreRow(i, false); });
                r.addEventListener('click', () => { corePaused = true; activateCoreRow(i, true); });
            });
            if (gaugeWrap) {
                gaugeWrap.addEventListener('click', () => { activateCoreRow(coreIdx, true); });
                gaugeWrap.addEventListener('mouseenter', () => { activateCoreRow(coreIdx, true); });
            }
            coreCard.addEventListener('mouseleave', () => { corePaused = false; });

            if ('IntersectionObserver' in window) {
                const io = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            activateCoreRow(0, true);
                        }
                    });
                }, { threshold: 0.35 });
                io.observe(coreCard);
            }

            setInterval(() => {
                if (corePaused || document.hidden) return;
                activateCoreRow((coreIdx + 1) % rows.length, false);
            }, 2300);
        }

        /* ── 05. #ia CONSOLE & SCHEMATIC LIVE CYCLING ── */
        const iaTraces = Array.from(document.querySelectorAll('.ia-arch-console .ia-trace-row'));
        if (iaTraces.length) {
            let tIdx = 0;
            iaTraces.forEach((r, i) => {
                r.classList.toggle('is-active', i === 0);
                r.addEventListener('mouseenter', () => {
                    tIdx = i;
                    iaTraces.forEach((el, j) => el.classList.toggle('is-active', j === i));
                });
            });
            setInterval(() => {
                if (document.hidden) return;
                tIdx = (tIdx + 1) % iaTraces.length;
                iaTraces.forEach((el, j) => el.classList.toggle('is-active', j === tIdx));
            }, 1800);
        }

        document.querySelectorAll('.ia-mini-schematic').forEach(schem => {
            const nodes = Array.from(schem.querySelectorAll('.ia-ms-node'));
            if (nodes.length < 2) return;
            let sIdx = nodes.findIndex(n => n.classList.contains('ia-ms-node--active'));
            if (sIdx < 0) sIdx = 0;
            nodes.forEach((n, i) => {
                n.addEventListener('mouseenter', () => {
                    sIdx = i;
                    nodes.forEach((el, j) => el.classList.toggle('ia-ms-node--active', j === i));
                });
            });
            setInterval(() => {
                if (document.hidden) return;
                sIdx = (sIdx + 1) % nodes.length;
                nodes.forEach((el, j) => el.classList.toggle('ia-ms-node--active', j === sIdx));
            }, 1650);
        });

        lockRotatingTextHeights();
        if (document.fonts) document.fonts.ready.then(lockRotatingTextHeights);
        let lockTimer;
        window.addEventListener('resize', () => {
            clearTimeout(lockTimer);
            lockTimer = setTimeout(lockRotatingTextHeights, 150);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setup);
    } else {
        setup();
    }
})();



