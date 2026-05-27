document.addEventListener('DOMContentLoaded', () => {

    /* -------------------------------------------------------------
       NAVBAR MÓVIL
       ------------------------------------------------------------- */
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('show');
        });
    }

    // Cerrar menú al hacer clic en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (menuToggle && navMenu) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('show');
            }
        });
    });

    // Scroll Spy: marcar link activo según la sección visible
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });


    /* -------------------------------------------------------------
       FILTROS DE LA GALERÍA
       ------------------------------------------------------------- */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryCards = document.querySelectorAll('.gallery-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remover activo de otros botones
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Añadir activo al actual
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            galleryCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                
                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.classList.remove('hide');
                    // Pequeña animación de entrada
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                    }, 50);
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });


    /* -------------------------------------------------------------
       LIGHTBOX / DETALLE DE OBRA
       ------------------------------------------------------------- */
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const lightboxBadge = document.getElementById('lightbox-badge');
    const lightboxFolds = document.getElementById('lightbox-folds');
    const lightboxPaper = document.getElementById('lightbox-paper');

    // Mapear descripciones y características extra para la vista detallada
    const obraDetalles = {
        'card-grulla': {
            desc: "La Grulla Imperial de Oro es una obra que combina la disciplina oriental clásica con materiales de lujo. Está plegada a partir de papel Washi japonés tradicional fabricado artesanalmente, impregnado con vetas de pan de oro real de 24 quilates. No contiene cortes y requiere un plegado preciso y lento para evitar fisuras en la capa dorada.",
            folds: "120 Pliegues",
            paper: "Washi Metalizado 24k"
        },
        'card-dragon': {
            desc: "Inspirado en el mitológico dragón Ryū, este modelo representa una de las cumbres técnicas de PaperMaster. Confeccionado a partir de una única hoja gigante de papel Tant texturizado de 80x80cm, cada pliegue de las 420 fases del mapa de diseño debe ser perfecto para estructurar las escamas en acordeón, los cuernos curvados y los dedos en sus garras.",
            folds: "420 Pliegues",
            paper: "Tant de Alta Densidad"
        },
        'card-loto': {
            desc: "La Flor de Loto Zen busca capturar la serenidad y pureza de la naturaleza. Utilizando papel Unryu translúcido (con fibras de morera visibles), la obra utiliza pliegues curvos y tensiones orgánicas del papel húmedo (técnica de Wet-folding) para modelar la delicadeza de los pétalos envolventes que parecen flotar en el agua.",
            folds: "85 Pliegues",
            paper: "Unryu de Fibra Natural"
        },
        'card-zorro': {
            desc: "El Zorro del Bosque abraza la tendencia del origami geométrico contemporáneo. Plagado con un papel Kraft bicolor (naranja y blanco), el contraste cromático se revela naturalmente a medida que los pliegues se estructuran. Sus líneas minimalistas transmiten tensión espacial, dotando al animal de un dinamismo y una viveza salvaje únicos.",
            folds: "68 Pliegues",
            paper: "Kraft Bicolor Importado"
        }
    };

    galleryCards.forEach(card => {
        card.addEventListener('click', () => {
            const cardId = card.getAttribute('id');
            const info = obraDetalles[cardId];
            
            if (info) {
                // Obtener datos del HTML original del card
                const imgUrl = card.querySelector('.card-image').getAttribute('src');
                const title = card.querySelector('.card-title').textContent;
                const category = card.querySelector('.card-badge').textContent;

                // Cargar datos en Lightbox
                lightboxImg.setAttribute('src', imgUrl);
                lightboxImg.setAttribute('alt', title);
                lightboxTitle.textContent = title;
                lightboxBadge.textContent = category;
                lightboxDesc.textContent = info.desc;
                lightboxFolds.textContent = info.folds;
                lightboxPaper.textContent = info.paper;

                // Abrir
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden'; // Detener scroll de fondo
            }
        });
    });

    // Cerrar Lightbox
    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // Escapar con teclado
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });


    /* -------------------------------------------------------------
       SIMULADOR DE PLEGADO (EL TALLER)
       ------------------------------------------------------------- */
    const virtualPaper = document.getElementById('virtual-paper');
    const stepCurrent = document.getElementById('step-current');
    const stepTitle = document.getElementById('step-title');
    const stepDesc = document.getElementById('step-desc');
    const stepProgress = document.getElementById('step-progress');
    const simPrev = document.getElementById('sim-prev');
    const simNext = document.getElementById('sim-next');
    const stepSvgContent = document.getElementById('step-svg-content');

    const steps = [
        {
            title: "El Lienzo Inicial",
            desc: "Todo origami comienza con una hoja de papel perfectamente cuadrada. Este formato geométrico de fibra vegetal simboliza el equilibrio, la pureza y el orden que precede al caos.",
            paperClass: "paper-step-1",
            svg: `<rect x="25" y="25" width="50" height="50" fill="none" stroke="var(--primary-color)" stroke-width="1.5" stroke-dasharray="3 3"/>`
        },
        {
            title: "El Pliegue Diagonal",
            desc: "Plegamos el papel a la mitad uniendo las esquinas opuestas. Este pliegue en valle es la guía fundamental que define los dos hemisferios del modelo, creando tensiones simétricas.",
            paperClass: "paper-step-2",
            svg: `<line x1="25" y1="25" x2="75" y2="75" stroke="var(--accent-color)" stroke-width="1.5" stroke-dasharray="3 3"/><polygon points="25,25 75,75 25,75" fill="none" stroke="var(--primary-color)" stroke-width="1.5"/>`
        },
        {
            title: "La Base Preliminar",
            desc: "Doblamos las cuatro esquinas hacia el centro repitiendo dobleces internos. Al colapsar los laterales, el papel adopta una forma concéntrica de rombo compacto con múltiples capas internas.",
            paperClass: "paper-step-3",
            svg: `<polygon points="50,25 75,50 50,75 25,50" fill="none" stroke="var(--primary-color)" stroke-width="1.5"/><line x1="50" y1="25" x2="50" y2="75" stroke="var(--primary-color)" stroke-dasharray="2 2" stroke-width="1"/><line x1="25" y1="50" x2="75" y2="50" stroke="var(--primary-color)" stroke-dasharray="2 2" stroke-width="1"/>`
        },
        {
            title: "Base de Pájaro",
            desc: "Llevamos las solapas laterales hacia el eje central. Con pliegues en pétalo, estiramos la estructura hacia arriba logrando una silueta romboide alargada, la base para cuellos y alas.",
            paperClass: "paper-step-4",
            svg: `<polygon points="50,15 80,60 50,90 20,60" fill="none" stroke="var(--primary-color)" stroke-width="1.5"/><line x1="50" y1="15" x2="50" y2="90" stroke="var(--accent-color)" stroke-width="1"/>`
        },
        {
            title: "La Grulla Cobrando Vida",
            desc: "Plegamos el cuello con un doblez inverso en la punta para formar la cabeza, tiramos de la cola hacia el extremo opuesto y abrimos las alas principales. La grulla ha nacido.",
            paperClass: "paper-step-5",
            svg: `<polygon points="50,15 20,45 50,35 80,45" fill="none" stroke="var(--accent-color)" stroke-width="1.5"/><polygon points="50,35 20,45 50,85 80,45" fill="none" stroke="var(--accent-color)" stroke-width="1.5"/>`
        }
    ];

    let currentStep = 0;

    const updateSimulator = () => {
        const step = steps[currentStep];
        
        // Actualizar Textos
        stepCurrent.textContent = `Paso ${currentStep + 1}`;
        stepTitle.textContent = step.title;
        stepDesc.textContent = step.desc;
        
        // Actualizar barra de progreso
        const progressPercent = ((currentStep + 1) / steps.length) * 100;
        stepProgress.style.width = `${progressPercent}%`;

        // Remover clases de pasos anteriores de la hoja de papel
        virtualPaper.className = 'virtual-paper';
        // Añadir clase del paso actual
        virtualPaper.classList.add(step.paperClass);

        // Actualizar dibujo vectorial interno con un leve fade
        stepSvgContent.style.opacity = '0';
        setTimeout(() => {
            stepSvgContent.innerHTML = step.svg;
            stepSvgContent.style.opacity = '1';
        }, 150);

        // Habilitar/deshabilitar botones
        simPrev.disabled = currentStep === 0;

        if (currentStep === steps.length - 1) {
            simNext.innerHTML = `
                ¡Reiniciar!
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
            `;
        } else {
            simNext.innerHTML = `
                Plegar
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
            `;
        }
    };

    if (simNext) {
        simNext.addEventListener('click', () => {
            if (currentStep === steps.length - 1) {
                currentStep = 0;
            } else {
                currentStep++;
            }
            updateSimulator();
        });
    }

    if (simPrev) {
        simPrev.addEventListener('click', () => {
            if (currentStep > 0) {
                currentStep--;
                updateSimulator();
            }
        });
    }


    /* -------------------------------------------------------------
       SOBRE INTERACTIVO (CONTACTO)
       ------------------------------------------------------------- */
    const envelope = document.getElementById('envelope');
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const btnToggleEnvelope = document.getElementById('btn-toggle-envelope');
    const contactForm = document.getElementById('contact-form');

    const toggleEnvelope = () => {
        if (envelope && !envelope.classList.contains('send-flight')) {
            const isOpen = envelope.classList.toggle('open');
            if (btnToggleEnvelope) {
                btnToggleEnvelope.textContent = isOpen ? 'Cerrar la carta' : 'Hacer clic para abrir la carta';
            }
        }
    };

    // Abrir con botón
    if (btnToggleEnvelope) {
        btnToggleEnvelope.addEventListener('click', toggleEnvelope);
    }

    // Abrir al hacer clic directamente en el sobre cerrado
    if (envelope) {
        envelope.addEventListener('click', (e) => {
            // Evitar cerrar/abrir si se hace click en inputs/textarea del formulario dentro del sobre
            if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'LABEL') {
                toggleEnvelope();
            }
        });
    }

    // Envío del formulario con efecto de avión
    if (contactForm && envelope) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Cerrar la solapa y contraer la carta antes de volar
            envelope.classList.remove('open');
            if (btnToggleEnvelope) {
                btnToggleEnvelope.style.display = 'none';
            }

            setTimeout(() => {
                // Volar sobre!
                envelope.classList.add('send-flight');

                // Crear y mostrar mensaje de agradecimiento estilo nota de origami
                setTimeout(() => {
                    // Remover sobre del flujo visual temporalmente
                    envelope.style.display = 'none';

                    // Crear contenedor del mensaje de éxito
                    const successNote = document.createElement('div');
                    successNote.className = 'success-paper-note';
                    successNote.innerHTML = `
                        <div class="polaroid-photo" style="transform: rotate(1deg); max-width: 400px; margin: 0 auto; padding: 30px;">
                            <div class="tape tape-top"></div>
                            <svg viewBox="0 0 100 100" style="width:60px; height:60px; color:var(--accent-color); margin: 0 auto 15px auto; display:block;">
                                <polygon points="50,15 20,45 50,35 80,45" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
                                <polygon points="50,35 20,45 50,85 80,45" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
                            </svg>
                            <h3 style="font-family:var(--font-serif); font-size:2rem; color:var(--primary-color); text-align:center; margin-bottom:15px;">¡Mensaje en Vuelo!</h3>
                            <p style="color:var(--text-muted); text-align:center; font-size:0.98rem; line-height:1.5; margin-bottom:20px;">
                                Tu carta ha sido doblada en forma de avión de papel y va camino al taller de PaperMaster. Te responderemos más rápido de lo que toma hacer una grulla.
                            </p>
                            <button class="btn btn-secondary" id="btn-reset-envelope" style="width:100%;">Plegar otro mensaje</button>
                        </div>
                    `;
                    envelopeWrapper.appendChild(successNote);

                    // Resetear el sobre al hacer clic en el botón de la nota
                    document.getElementById('btn-reset-envelope').addEventListener('click', () => {
                        successNote.remove();
                        contactForm.reset();
                        envelope.style.display = '';
                        envelope.className = 'envelope';
                        if (btnToggleEnvelope) {
                            btnToggleEnvelope.style.display = '';
                            btnToggleEnvelope.textContent = 'Hacer clic para abrir la carta';
                        }
                    });

                }, 1500); // Duración de la animación de vuelo
            }, 600); // Tiempo para colapsar sobre antes de volar
        });
    }

});
