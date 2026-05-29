document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileLinks = mobileNav ? mobileNav.querySelectorAll('a[href^="#"]') : [];
    const projectCards = document.querySelectorAll('.project-card');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const modals = document.querySelectorAll('.modal');
    const backdrop = document.querySelector('.modal-backdrop');
    const yearHolder = document.getElementById('current-year');
    const contactForm = document.querySelector('.contact-form');
    const feedback = document.getElementById('form-feedback');
    const body = document.body;
    const focusableSelector = 'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])';
    const whatsappNumber = '573145778098';
    const counters = document.querySelectorAll('.metric-count');
    const metricsSection = document.querySelector('.metrics');
    const faqQuestions = document.querySelectorAll('.faq-question');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let activeModal = null;
    let lastFocusedElement = null;

    if (yearHolder) {
        yearHolder.textContent = new Date().getFullYear();
    }

    // Navegaci�n m�vil
    if (navToggle && mobileNav) {
        navToggle.addEventListener('click', () => {
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', String(!isExpanded));
            mobileNav.classList.toggle('is-open', !isExpanded);
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.setAttribute('aria-expanded', 'false');
                mobileNav.classList.remove('is-open');
            });
        });
    }

    const formatMetricValue = (value) => new Intl.NumberFormat('es-CO').format(value);

    const animateCounter = (element) => {
        const rawTarget = Number(element.dataset.target || '0');
        if (Number.isNaN(rawTarget)) {
            return;
        }

        const target = rawTarget;
        const prefix = element.dataset.prefix ?? '';
        const suffix = element.dataset.suffix ?? '';

        const render = (current) => {
            element.textContent = `${prefix}${formatMetricValue(current)}${suffix}`;
        };

        if (prefersReducedMotion) {
            render(target);
            return;
        }

        const duration = 1500;
        const startTime = performance.now();

        const step = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.round(eased * target);
            render(currentValue);

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                render(target);
            }
        };

        requestAnimationFrame(step);
    };

    if (counters.length) {
        const triggerCounters = () => {
            counters.forEach(counter => {
                if (counter.dataset.animated === 'true') {
                    return;
                }
                animateCounter(counter);
                counter.dataset.animated = 'true';
            });
        };

        if (metricsSection && 'IntersectionObserver' in window && !prefersReducedMotion) {
            const observer = new IntersectionObserver((entries, observerInstance) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        triggerCounters();
                        observerInstance.disconnect();
                    }
                });
            }, { threshold: 0.35 });

            observer.observe(metricsSection);
        } else {
            triggerCounters();
        }
    }

    // Filtros de proyectos
    if (filterButtons.length) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                if (button.classList.contains('is-active')) {
                    return;
                }

                filterButtons.forEach(control => {
                    control.classList.remove('is-active');
                    control.setAttribute('aria-pressed', 'false');
                });

                button.classList.add('is-active');
                button.setAttribute('aria-pressed', 'true');

                const filter = button.dataset.filter;
                projectCards.forEach(card => {
                    const category = card.dataset.category;
                    const isMatch = filter === 'all' || category === filter;
                    card.classList.toggle('is-hidden', !isMatch);
                    card.setAttribute('aria-hidden', String(!isMatch));
                    card.tabIndex = isMatch ? 0 : -1;
                });
            });
        });
    }

    // Gesti�n de modales
    const openModal = (modal) => {
        if (!modal) return;
        lastFocusedElement = document.activeElement;
        modal.setAttribute('aria-hidden', 'false');
        backdrop?.classList.add('is-visible');
        body.classList.add('modal-open');
        activeModal = modal;
        const focusableElements = modal.querySelectorAll(focusableSelector);
        if (focusableElements.length > 0) {
            focusableElements[0].focus();
        }
    };

    const closeModal = (modal) => {
        if (!modal) return;
        modal.setAttribute('aria-hidden', 'true');
        activeModal = null;
        if (![...modals].some(m => m.getAttribute('aria-hidden') === 'false')) {
            backdrop?.classList.remove('is-visible');
            body.classList.remove('modal-open');
        }
        if (lastFocusedElement) {
            lastFocusedElement.focus({ preventScroll: true });
            lastFocusedElement = null;
        }
    };

    projectCards.forEach(card => {
        const modalTarget = card.dataset.modalTarget;
        const redirectURL = card.dataset.url;

        if (modalTarget) {
            const handleOpen = () => {
                const target = document.querySelector(modalTarget);
                openModal(target);
            };

            card.addEventListener('click', handleOpen);
            card.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleOpen();
                }
            });
            return;
        }

        if (redirectURL) {
            const goToProject = () => {
                window.location.href = redirectURL;
            };

            card.setAttribute('role', 'link');

            card.addEventListener('click', (event) => {
                const link = event.target instanceof Element ? event.target.closest('a') : null;
                if (!link) {
                    goToProject();
                }
            });

            card.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    goToProject();
                }
            });
        }
    });

    modals.forEach(modal => {
        modal.querySelectorAll('[data-close]').forEach(button => {
            button.addEventListener('click', () => closeModal(modal));
        });

        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                closeModal(modal);
            }
        });

        modal.addEventListener('keydown', (event) => {
            if (event.key === 'Tab') {
                const focusable = [...modal.querySelectorAll(focusableSelector)];
                if (focusable.length === 0) return;
                const first = focusable[0];
                const last = focusable[focusable.length - 1];

                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        });
    });

    backdrop?.addEventListener('click', () => {
        if (activeModal) {
            closeModal(activeModal);
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && activeModal) {
            closeModal(activeModal);
        }
    });

    if (faqQuestions.length) {
        const closeFaq = (question) => {
            question.setAttribute('aria-expanded', 'false');
            const answer = question.nextElementSibling;
            if (answer) {
                answer.hidden = true;
            }
        };

        faqQuestions.forEach(question => {
            const answer = question.nextElementSibling;
            if (!answer) {
                return;
            }

            question.addEventListener('click', () => {
                const isExpanded = question.getAttribute('aria-expanded') === 'true';

                faqQuestions.forEach(other => {
                    if (other !== question) {
                        closeFaq(other);
                    }
                });

                question.setAttribute('aria-expanded', String(!isExpanded));
                answer.hidden = isExpanded;
            });
        });
    }

    // Env�o de formulario por WhatsApp
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const formData = new FormData(contactForm);
            const name = (formData.get('name') || '').toString().trim();
            const email = (formData.get('email') || '').toString().trim();
            const phone = (formData.get('phone') || '').toString().trim();
            const projectDescription = (formData.get('message') || '').toString().trim();

            if (!name || !email || !phone || !projectDescription) {
                if (feedback) {
                    feedback.textContent = 'Por favor completa todos los campos antes de enviar tu consulta.';
                }
                return;
            }

            // Corrección del mensaje y URL de WhatsApp
            const message = `Hola Construcciones Pugliese, soy ${name}.\nCorreo: ${email}\nTeléfono: ${phone}\nProyecto: ${projectDescription}`;
            const encodedMessage = encodeURIComponent(message);
            const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

            if (feedback) {
                feedback.textContent = 'Abriendo WhatsApp para enviar tu consulta...';
            }

            window.open(whatsappURL, '_blank', 'noopener');
            contactForm.reset();
            const firstField = contactForm.querySelector('input, textarea');
            firstField?.focus({ preventScroll: false });
        });
    }
});
