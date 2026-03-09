// ============================================================
// CONSTANTES (primero)
// ============================================================
const PROJECT_DATA = [
    {
        title: 'Implementación de CRM Personalizado',
        img: 'images/logo.jpg',
        description: 'En este proyecto, lideré la integración de un CRM custom para empresas B2B en el sector TI. Incluyó desarrollo de dashboards con JS y Microsoft Dynamics, optimizando pipelines y forecast.',
        tech: ['Microsoft Dynamics', 'JavaScript', 'HTML5/CSS3', 'SQL'],
        results: '+40% en eficiencia de ventas, +25% en leads generados.'
    },
    {
        title: 'Campaña Marketing Digital B2B',
        img: 'images/logo1.jpg',
        description: 'Estrategia completa para distribuidores tecnológicos en Colombia. Cubrió SEO, email marketing y analytics, usando HubSpot y Google Analytics para tracking.',
        tech: ['HubSpot', 'Google Analytics', 'SEO Tools', 'Email Automation'],
        results: '+30% en leads cualificados, ROI de 4:1 en inversión.'
    },
    {
        title: 'Plataforma Web para Soluciones DaaS',
        img: 'images/LOGO5.png',
        description: 'Diseño responsive de sitio para servicios cloud y on-premise, con integración de videocolaboración. Enfoque en UX con animaciones JS y accesibilidad.',
        tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
        results: 'Reducción de 20% en tiempo de carga, +15% en engagement usuario.'
    }
];

const OBSERVER_OPTIONS = {
    threshold: 0.4,
    rootMargin: '0px 0px -50px 0px'
};

// ============================================================
// VARIABLES (después de constantes)
// ============================================================
var currentIndex = 0;
var focusTrap = null;

// ============================================================
// FUNCIONES (por último)
// ============================================================

// --- Utilidades ---
function smoothScrollHandler(target) {
    const el = document.querySelector(target);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    document.querySelectorAll('.nav__link').forEach(function(link) {
        link.removeAttribute('aria-current');
    });
    const activeLink = document.querySelector('.nav__link[href="' + target + '"]');
    if (activeLink) {
        activeLink.setAttribute('aria-current', 'page');
    }
}

function closeMenuHandler() {
    const navList = document.getElementById('navList');
    const hamburger = document.getElementById('hamburger');
    if (navList && hamburger) {
        navList.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
    }
}

// --- Menú hamburguesa ---
function initHamburger() {
    const hamburger = document.getElementById('hamburger');
    const navList = document.getElementById('navList');
    if (!hamburger || !navList) {
        return;
    }

    hamburger.addEventListener('click', hamburgerClickHandler);

    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navList.contains(e.target)) {
            closeMenuHandler();
        }
    });
}

function hamburgerClickHandler() {
    const navList = document.getElementById('navList');
    const hamburger = document.getElementById('hamburger');
    if (!navList || !hamburger) {
        return;
    }
    const isOpen = navList.classList.toggle('is-open');
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
}

// --- Navegación suave ---
function initSmoothNav() {
    const navLinks = document.querySelectorAll('.nav__link');
    const ctaBtn = document.querySelector('.hero__cta');
    const backToTopBtn = document.getElementById('backToTop');

    // Combinado en un forEach: gestionar nav links + tooltips de skills
    navLinks.forEach(function(link) {
        link.addEventListener('click', navLinkClickHandler);
    });

    if (ctaBtn) {
        ctaBtn.addEventListener('click', ctaClickHandler);
    }
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', backToTopClickHandler);
    }
}

function navLinkClickHandler(e) {
    e.preventDefault();
    const href = this.getAttribute('href');
    smoothScrollHandler(href);
    closeMenuHandler();
}

function ctaClickHandler(e) {
    e.preventDefault();
    smoothScrollHandler('#sobre-mi');
}

function backToTopClickHandler() {
    smoothScrollHandler('#inicio');
}

// --- Scroll: back to top visibility ---
function initBackToTopVisibility() {
    const backToTopBtn = document.getElementById('backToTop');
    if (!backToTopBtn) {
        return;
    }
    window.addEventListener('scroll', function() {
        backToTopBtn.classList.toggle('is-visible', window.pageYOffset > 150);
    });
}

// --- IntersectionObserver: skills + timeline ---
function initScrollAnimations() {
    const observer = new IntersectionObserver(scrollAnimationHandler, OBSERVER_OPTIONS);

    // forEach combinado para skill-card__progress y timeline__content
    document.querySelectorAll('.skill-card__progress, .timeline__content').forEach(function(el) {
        observer.observe(el);
    });
}

function scrollAnimationHandler(entries) {
    entries.forEach(function(entry) {
        if (!entry.isIntersecting) {
            return;
        }
        const target = entry.target;
        if (target.classList.contains('skill-card__progress')) {
            const width = target.getAttribute('data-width');
            target.style.width = width + '%';
        } else if (target.classList.contains('timeline__content')) {
            target.classList.add('is-animate');
        }
        this.unobserve(target);
    }, observer);
}

// Workaround para pasar observer a scrollAnimationHandler correctamente
function initScrollAnimationsFixed() {
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (!entry.isIntersecting) {
                return;
            }
            const target = entry.target;
            if (target.classList.contains('skill-card__progress')) {
                const dataWidth = target.getAttribute('data-width');
                target.style.width = dataWidth + '%';
            } else if (target.classList.contains('timeline__content')) {
                target.classList.add('is-animate');
            }
            observer.unobserve(target);
        });
    }, OBSERVER_OPTIONS);

    document.querySelectorAll('.skill-card__progress, .timeline__content').forEach(function(el) {
        observer.observe(el);
    });
}

// --- Tooltips de skills ---
function initSkillTooltips() {
    document.querySelectorAll('.skill-card').forEach(function(card) {
        const tooltip = card.querySelector('.skill-card__tooltip');
        if (!tooltip) {
            return;
        }
        card.addEventListener('mouseenter', skillTooltipShowHandler);
        card.addEventListener('focus', skillTooltipShowHandler);
        card.addEventListener('mouseleave', skillTooltipHideHandler);
        card.addEventListener('blur', skillTooltipHideHandler);
    });
}

function skillTooltipShowHandler() {
    const tooltip = this.querySelector('.skill-card__tooltip');
    if (tooltip) {
        tooltip.style.visibility = 'visible';
        tooltip.style.opacity = '1';
    }
}

function skillTooltipHideHandler() {
    const tooltip = this.querySelector('.skill-card__tooltip');
    if (tooltip) {
        tooltip.style.visibility = 'hidden';
        tooltip.style.opacity = '0';
    }
}

// --- Carrusel ---
function getVisibleSlides() {
    if (window.innerWidth > 1024) {
        return 3;
    }
    if (window.innerWidth > 768) {
        return 2;
    }
    return 1;
}

function updateCarouselView(track, slides, indicators, idx) {
    const visibleSlides = getVisibleSlides();
    const slideWidth = 100 / visibleSlides;
    track.style.transform = 'translateX(-' + (idx * slideWidth) + '%)';

    slides.forEach(function(slide, i) {
        slide.setAttribute('aria-hidden', i !== idx ? 'true' : 'false');
    });

    indicators.forEach(function(dot, i) {
        const isActive = i === idx;
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
        dot.setAttribute('tabindex', isActive ? '0' : '-1');
    });
}

function initCarousel() {
    const track = document.getElementById('carouselTrack');
    const indicatorsContainer = document.getElementById('indicators');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (!track || !indicatorsContainer) {
        return;
    }

    const slides = Array.from(track.querySelectorAll('.carousel__slide'));
    const totalSlides = slides.length;
    var indicators = [];

    // Crear indicadores (dots)
    slides.forEach(function(_, i) {
        var dot = document.createElement('button');
        dot.classList.add('carousel__dot');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-controls', 'carouselTrack');
        dot.setAttribute('aria-label', 'Ir al proyecto ' + (i + 1));
        dot.setAttribute('title', 'Proyecto ' + (i + 1));
        dot.setAttribute('tabindex', i === 0 ? '0' : '-1');
        if (i === 0) {
            dot.classList.add('is-active');
            dot.setAttribute('aria-selected', 'true');
        } else {
            dot.setAttribute('aria-selected', 'false');
        }
        dot.addEventListener('click', (function(index) {
            return function() {
                carouselGoToHandler(track, slides, indicators, index);
            };
        }(i)));
        indicatorsContainer.appendChild(dot);
        indicators.push(dot);
    });

    updateCarouselView(track, slides, indicators, currentIndex);

    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            carouselPrevHandler(track, slides, indicators, totalSlides);
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            carouselNextHandler(track, slides, indicators, totalSlides);
        });
    }

    window.addEventListener('resize', function() {
        updateCarouselView(track, slides, indicators, currentIndex);
    });
}

function carouselGoToHandler(track, slides, indicators, index) {
    currentIndex = index;
    updateCarouselView(track, slides, indicators, currentIndex);
}

function carouselPrevHandler(track, slides, indicators, totalSlides) {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateCarouselView(track, slides, indicators, currentIndex);
}

function carouselNextHandler(track, slides, indicators, totalSlides) {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateCarouselView(track, slides, indicators, currentIndex);
}

// --- Modal ---
function initModal() {
    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');
    const closeBtn = document.getElementById('modalClose');
    const openBtns = document.querySelectorAll('.js-open-modal');

    if (!modal) {
        return;
    }

    openBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const projectId = parseInt(this.getAttribute('data-project'), 10);
            modalOpenHandler(modal, modalBody, projectId);
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modalCloseHandler(modal);
        });
    }

    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modalCloseHandler(modal);
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.open) {
            modalCloseHandler(modal);
        }
    });
}

function modalOpenHandler(modal, modalBody, projectId) {
    const data = PROJECT_DATA[projectId];
    if (!data) {
        return;
    }
    modalBody.innerHTML =
        '<img src="' + data.img + '" alt="' + data.title + '" class="modal__img" loading="lazy">' +
        '<h3 id="modal-title">' + data.title + '</h3>' +
        '<p>' + data.description + '</p>' +
        '<h4>Tecnologías Usadas</h4>' +
        '<ul>' + data.tech.map(function(t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' +
        '<h4>Resultados</h4>' +
        '<p>' + data.results + '</p>';
    modal.showModal();
    document.body.style.overflow = 'hidden';
    modal.focus();
}

function modalCloseHandler(modal) {
    modal.close();
    document.body.style.overflow = '';
}

// --- Formulario ---
function initForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) {
        return;
    }
    contactForm.addEventListener('submit', formSubmitHandler);
}

function formSubmitHandler(e) {
    e.preventDefault();
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    nameError.textContent = '';
    emailError.textContent = '';
    messageError.textContent = '';

    var valid = true;

    if (!nameInput.value.trim()) {
        nameError.textContent = 'El nombre es requerido.';
        valid = false;
    }
    if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
        emailError.textContent = 'Email inválido.';
        valid = false;
    }
    if (!messageInput.value.trim()) {
        messageError.textContent = 'El mensaje es requerido.';
        valid = false;
    }

    if (valid) {
        alert('¡Mensaje enviado! Te respondo pronto.');
        this.reset();
    } else {
        nameInput.focus();
    }
}

// ============================================================
// INICIALIZACIÓN
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    initHamburger();
    initSmoothNav();
    initBackToTopVisibility();
    initSkillTooltips();
    initScrollAnimationsFixed();
    initCarousel();
    initModal();
    initForm();
});
