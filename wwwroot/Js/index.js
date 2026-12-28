(function () {
    const FALLBACK = {
        nombre: 'Wilman Jesús',
        apellido: 'Sánchez',
        nombreCompleto: 'Wilman Jesús Sánchez Benavides',
        titulo: 'Desarrollador de Software',
        bio: 'Construyo APIs REST robustas y seguras con ASP.NET Core 10, PostgreSQL y despliegues en la nube. Me enfoco en código limpio, datos confiables y soluciones que funcionan de punta a punta.',
        github: 'https://github.com/swilman293-jpg',
        telefono: '0997806918',
        whatsapp: '593997806918',
        ubicacion: 'Guayaquil, Ecuador'
    };

    const ICONS = {
        github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.3-3.2-.1-.3-.6-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>',
        linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg>',
        mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
        wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.83 9.83 0 0 1 9.88 9.89c0 5.45-4.44 9.88-9.88 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42z"/></svg>',
        pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
        arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>'
    };

    const TECH_META = {
        lenguajes: { title: 'Lenguajes', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>' },
        backend: { title: 'Backend & Frameworks', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/></svg>' },
        datos: { title: 'Bases de Datos & Cloud', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19a4.5 4.5 0 0 0 .5-8.97A6 6 0 0 0 6.3 8.5 4.5 4.5 0 0 0 6.5 19z"/></svg>' },
        herramientas: { title: 'Herramientas', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>' }
    };

    const BADGE_COLORS = {
        'c#': '#68217A', csharp: '#68217A', typescript: '#3178C6', python: '#3776AB', java: '#E76F00',
        php: '#777BB4', html: '#E44D26', 'html 5': '#E44D26', css: '#1572B6', javascript: '#F7DF1E',
        'asp.net': '#512BD4', 'asp.net core': '#512BD4', '.net': '#512BD4', jwt: '#D63384',
        postgresql: '#336791', postgres: '#336791', docker: '#2496ED', firebase: '#F57C00',
        cloudinary: '#3448C5', render: '#111827', swagger: '#85EA2D', postman: '#FF6C37', git: '#F05032', github: '#24292F'
    };

    const CACHE_KEY = 'ws-portfolio-cache-v1';
    const SNAPSHOT_URL = './data/portfolio-snapshot.json';
    const LIVE_TIMEOUT_MS = 180000;
    const SNAPSHOT_TIMEOUT_MS = 8000;
    const ENDPOINT_KEYS = {
        usu: '/api/Usu',
        edu: '/api/Educacion',
        exp: '/api/Experiencia',
        hab: '/api/Habilidades',
        pruebas: '/api/Prueba'
    };

    let perfil = null;
    let proyectos = [];
    let lightboxItems = [];
    let lightboxIndex = 0;
    let modalImages = [];
    let modalImageIndex = 0;
    let renderedSerialized = '';
    let hasRenderedContent = false;
    let liveApplied = false;

    function $(id) { return document.getElementById(id); }

    function text(value, fallback) {
        const v = (value == null ? '' : String(value)).trim();
        return v || fallback || '';
    }

    function prettyName(value) {
        return String(value || '').replace(/\bJesus\b/g, 'Jesús');
    }

    function modernizeCopy(value) {
        return String(value || '')
            .replace(/ASP\.NET Core 8/gi, 'ASP.NET Core 10')
            .replace(/\.NET 8/gi, '.NET 10')
            .replace(/NET 8/gi, 'NET 10');
    }

    function safeUrl(url) {
        const v = text(url);
        if (!v) return '';
        if (/^(https?:|mailto:|tel:)/i.test(v)) return v;
        return '';
    }

    function el(tag, props, children) {
        const node = document.createElement(tag);
        if (props) {
            Object.keys(props).forEach((key) => {
                const val = props[key];
                if (val == null || val === false) return;
                if (key === 'className') node.className = val;
                else if (key === 'text') node.textContent = val;
                else if (key === 'html') node.innerHTML = val;
                else if (key.startsWith('on') && typeof val === 'function') node.addEventListener(key.slice(2).toLowerCase(), val);
                else node.setAttribute(key, val === true ? '' : val);
            });
        }
        (children || []).forEach((child) => {
            if (child == null) return;
            node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
        });
        return node;
    }

    function hidePreloader() {
        const pre = $('preloader');
        if (pre) pre.classList.add('hidden');
    }

    function formatRange(start, end) {
        const a = parseDate(start);
        const b = parseDate(end);
        if (!a) return 'Sin registro';
        const left = monthYear(a);
        if (!b) return left + ' – Actualidad';
        return left + ' – ' + monthYear(b);
    }

    function parseDate(iso) {
        if (!iso) return null;
        const d = new Date(iso);
        if (isNaN(d) || d.getFullYear() <= 1) return null;
        return d;
    }

    function monthYear(d) {
        return d.toLocaleDateString('es-ES', { month: 'short', year: 'numeric' }).replace('.', '');
    }

    function skillGroup(name) {
        const n = String(name || '').toLowerCase();
        if (/swagger|postman|git|github|vs code|visual studio|jira/.test(n)) return 'herramientas';
        if (/postgres|mysql|sql server|mongodb|sqlite|firebase|render|cloudinary|docker|azure|aws|redis|cloud/.test(n)) return 'datos';
        if (/asp\.?net|\.net|entity framework|ef core|jwt|rest|web api|blazor/.test(n)) return 'backend';
        if (/c#|csharp|python|java(?!script)|php|typescript|javascript|html|css|kotlin|go\b/.test(n)) return 'lenguajes';
        return 'herramientas';
    }

    function badgeLabel(name) {
        const n = String(name || '').trim();
        if (n.length <= 3) return n;
        const parts = n.split(/\s+/);
        if (parts.length > 1) return (parts[0][0] + parts[1][0]).toUpperCase();
        return n.slice(0, 2);
    }

    function badgeColor(name) {
        const key = String(name || '').toLowerCase();
        return BADGE_COLORS[key] || '#0e7490';
    }

    function projectCategory(desc) {
        const n = String(desc || '').toLowerCase();
        const cats = [];
        if (/caja|sistema|erp|clinic|paciente|flow/.test(n)) cats.push('sistemas');
        if (/panel|admin|full-?stack|portafolio|cms|socio|cajero|caja/.test(n)) cats.push('fullstack');
        if (/api|swagger|rest|endpoint|backend|\.net|jwt|patient|paciente/.test(n)) cats.push('backend');
        if (!cats.length) cats.push('backend');
        return cats;
    }

    function detectProject(desc) {
        const n = String(desc || '').toLowerCase();
        if (/caja de ahorro|caja flow|cajaflow/.test(n)) {
            return { key: 'cajaflow', title: 'Sistema Caja de Ahorro (Caja Flow)', cats: ['fullstack', 'sistemas'] };
        }
        if (/paciente|clinicflow|\/api\/patient|tenantid|swagger|jwt|credencial/.test(n)) {
            return { key: 'pacientes', title: 'API REST de Gestión de Pacientes', cats: ['backend', 'sistemas'] };
        }
        if (/portafolio|portfolio|cms admin/.test(n)) {
            return { key: 'portafolio', title: 'Portafolio Full-Stack + CMS Admin', cats: ['fullstack', 'backend'] };
        }
        return null;
    }

    function shortTitle(textValue) {
        const clean = modernizeCopy(String(textValue || '').replace(/\s+/g, ' ').trim());
        if (clean.length <= 72) return clean || 'Evidencia de proyecto';
        return clean.slice(0, 69).trim() + '…';
    }

    function categoryLabel(cats) {
        if (cats.includes('fullstack') && cats.includes('sistemas')) return 'Full-Stack · Sistema';
        if (cats.includes('fullstack')) return 'Full-Stack';
        if (cats.includes('sistemas')) return 'Sistemas';
        return 'Backend & APIs';
    }

    function firstLines(desc) {
        return String(desc || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    }

    function groupProjects(lista) {
        const map = new Map();
        (lista || []).forEach((p) => {
            const detected = detectProject(p.descripcion);
            const key = (detected && detected.key) || text(p.grupo) || ('ind-' + p.id);
            if (!map.has(key)) map.set(key, { detected, items: [] });
            map.get(key).items.push(p);
        });
        return Array.from(map.values()).map(({ detected, items }) => {
            items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            const lines = firstLines(items[0].descripcion);
            const cats = (detected && detected.cats) || projectCategory(items.map((p) => p.descripcion).join(' '));
            const title = (detected && detected.title) || shortTitle(lines[0]);
            const summary = detected
                ? (detected.key === 'pacientes'
                    ? 'API REST multi-tenant en ASP.NET Core para gestionar pacientes: CRUD, paginación, búsqueda por DNI y borrado lógico.'
                    : shortTitle(lines[1] || lines[0]))
                : shortTitle(lines[1] || lines[0]);
            return {
                id: items[0].id,
                title,
                summary,
                description: modernizeCopy([...new Set(items.map((p) => firstLines(p.descripcion)[0]).filter(Boolean))].slice(0, 6).join('\n')),
                cats,
                label: categoryLabel(cats),
                images: (() => {
                    const seen = new Set();
                    return items.filter((p) => p.imagenUrl).map((p) => ({
                        src: window.cdnUrl(p.imagenUrl, 1400),
                        thumb: window.cdnUrl(p.imagenUrl, 280),
                        alt: shortTitle(firstLines(p.descripcion)[0] || title)
                    })).filter((im) => {
                        if (seen.has(im.src)) return false;
                        seen.add(im.src);
                        return true;
                    });
                })(),
                year: (parseDate(items[0].createdAt) || new Date()).getFullYear()
            };
        });
    }

    function renderSocials(container, data) {
        if (!container) return;
        container.replaceChildren();
        const github = safeUrl(data.githubUrl) || FALLBACK.github;
        const linkedin = safeUrl(data.linkedinUrl);
        const email = text(data.email);
        const phone = text(data.telefono, FALLBACK.telefono);
        const wa = 'https://wa.me/' + FALLBACK.whatsapp;

        const add = (href, label, icon, external) => {
            const a = el('a', { href, 'aria-label': label, title: label, html: icon });
            if (external) { a.target = '_blank'; a.rel = 'noopener'; }
            container.appendChild(a);
        };
        add(github, 'GitHub', ICONS.github, true);
        add(linkedin || '#contacto', linkedin ? 'LinkedIn' : 'LinkedIn (enlace pendiente)', ICONS.linkedin, !!linkedin);
        add(email ? 'mailto:' + email : '#contacto', email || 'Correo', ICONS.mail, false);
        add(wa, 'WhatsApp', ICONS.wa, true);
        if (phone) { /* phone is used in contact cards */ }
    }

    function renderHero(data) {
        const nombre = prettyName(text(data.nombre, FALLBACK.nombre));
        const apellido = prettyName(text(data.apellido, FALLBACK.apellido));
        const accent = (apellido.split(/\s+/)[0] || 'Sánchez');
        const h1 = $('heroName');
        h1.replaceChildren(document.createTextNode(nombre + ' '));
        h1.appendChild(el('span', { className: 'accent', text: accent }));

        $('heroRole').textContent = text(data.tituloProfesional, FALLBACK.titulo) + ' · Backend .NET & Full-Stack';
        $('heroBio').textContent = modernizeCopy(text(data.acercaDe, FALLBACK.bio));
        renderSocials($('heroSocials'), data);
        renderSocials($('footerSocials'), data);
    }

    function renderAbout(data, educacion) {
        const card = $('aboutCard');
        card.replaceChildren();
        const bio = modernizeCopy(text(data.acercaDe));
        if (bio) {
            card.appendChild(el('p', { text: bio }));
        } else {
            const p1 = el('p');
            p1.append(
                document.createTextNode('Soy '),
                el('strong', { text: 'Ingeniero en Sistemas' }),
                document.createTextNode(' en formación, egresando de la '),
                el('strong', { text: 'Universidad Agraria del Ecuador' }),
                document.createTextNode(', especializado en desarrollo backend con '),
                el('strong', { text: 'ASP.NET Core 10' }),
                document.createTextNode(', '),
                el('strong', { text: 'APIs REST' }),
                document.createTextNode(', '),
                el('strong', { text: 'PostgreSQL' }),
                document.createTextNode(' y despliegues en la nube.')
            );
            card.appendChild(p1);
            card.appendChild(el('p', { text: 'Disfruto resolver problemas de lógica de negocio, seguridad y datos, y llevar cada proyecto desde el diseño de la API hasta su publicación.' }));
        }

        const edu = (educacion && educacion[0]) || null;
        const meta = el('ul', { className: 'about-meta' });
        const items = [
            ['<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg>',
                edu ? (text(edu.titulo_Obtenido, 'Ingeniería en Sistemas') + ' · ' + text(edu.institución, 'Universidad Agraria del Ecuador')) : 'Ingeniería en Sistemas · Universidad Agraria del Ecuador'],
            [ICONS.pin, FALLBACK.ubicacion],
            ['<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>', 'Backend .NET · APIs REST · Full-Stack']
        ];
        items.forEach(([icon, label]) => {
            const li = el('li');
            const ico = el('span', { html: icon });
            li.appendChild(ico.firstChild);
            li.appendChild(el('span', { text: label }));
            meta.appendChild(li);
        });
        card.appendChild(meta);
    }

    function renderTimeline(container, items, kind) {
        container.replaceChildren();
        if (!items || !items.length) {
            container.appendChild(el('p', { className: 'empty-note', text: 'Aún no hay registros en esta sección.' }));
            return;
        }
        items.forEach((item) => {
            const article = el('article', { className: 'tl-item' });
            const card = el('div', { className: 'tl-card' });
            if (kind === 'exp') {
                card.appendChild(el('span', { className: 'tl-date', text: formatRange(item.fechaIni, item.fechaFin) }));
                card.appendChild(el('h4', { text: text(item.cargo, 'Experiencia') }));
                card.appendChild(el('p', { className: 'tl-org', text: modernizeCopy(text(item.experiencia, '')) }));
            } else {
                card.appendChild(el('span', { className: 'tl-date', text: formatRange(item.fecha_Inicio, item.fecha_Fin) }));
                card.appendChild(el('h4', { text: text(item.titulo_Obtenido, 'Formación') }));
                card.appendChild(el('p', { className: 'tl-org', text: text(item.institución, '') }));
            }
            article.appendChild(card);
            container.appendChild(article);
        });
    }

    function renderTech(habilidades) {
        const grid = $('techGrid');
        grid.replaceChildren();
        const groups = { lenguajes: [], backend: [], datos: [], herramientas: [] };
        (habilidades || []).forEach((h) => groups[skillGroup(h.nombre)].push(h));

        Object.keys(TECH_META).forEach((key) => {
            const card = el('article', { className: 'tech-card reveal' });
            const head = el('div', { className: 'tech-head' });
            head.appendChild(el('span', { className: 'ico', html: TECH_META[key].icon }));
            head.appendChild(el('h3', { text: TECH_META[key].title }));
            card.appendChild(head);
            const list = el('ul', { className: 'tech-list' });
            const items = groups[key];
            if (!items.length) {
                list.appendChild(el('li', { text: 'Sin registros todavía' }));
            } else {
                items.forEach((h) => {
                    const li = el('li');
                    const badge = el('span', { className: 'badge', text: badgeLabel(h.nombre) });
                    badge.style.background = badgeColor(h.nombre);
                    if (String(h.nombre).toLowerCase().includes('swagger')) badge.style.color = '#173B0B';
                    li.appendChild(badge);
                    li.appendChild(document.createTextNode(modernizeCopy(h.nombre)));
                    if (h.nivel) li.appendChild(el('span', { className: 'nivel', text: h.nivel }));
                    list.appendChild(li);
                });
            }
            card.appendChild(list);
            grid.appendChild(card);
        });
        observeReveals();
    }

    function renderProjects(lista) {
        proyectos = groupProjects(lista);
        const wrap = $('projects');
        wrap.replaceChildren();
        if (!proyectos.length) {
            wrap.appendChild(el('p', { className: 'empty-note', text: 'Pronto publicaré evidencias de proyectos.' }));
            return;
        }
        wrap.dataset.ready = '1';
        proyectos.forEach((p, idx) => {
            const article = el('article', { className: 'project reveal', 'data-cats': p.cats.join(' ') });
            const thumb = el('div', { className: 'thumb' });
            if (p.images[0]) {
                const img = el('img', { src: p.images[0].src, alt: p.images[0].alt, loading: 'lazy' });
                img.addEventListener('click', () => openLightbox(p.images, 0));
                thumb.appendChild(img);
            }
            thumb.appendChild(el('span', { className: 'cat', text: p.label }));
            const body = el('div', { className: 'project-body' });
            body.appendChild(el('h3', { text: p.title }));
            body.appendChild(el('p', { text: p.summary }));
            const actions = el('div', { className: 'project-actions' });
            const details = el('button', { className: 'btn btn-primary btn-sm', type: 'button', text: 'Ver detalles' });
            details.addEventListener('click', () => openProject(idx));
            const github = el('a', { className: 'btn btn-ghost btn-sm', href: (perfil && safeUrl(perfil.githubUrl)) || FALLBACK.github, target: '_blank', rel: 'noopener', text: 'GitHub' });
            const demo = el('button', { className: 'btn btn-ghost btn-sm', type: 'button', text: 'Demo' });
            demo.addEventListener('click', () => p.images.length ? openLightbox(p.images, 0) : openProject(idx));
            actions.append(details, github, demo);
            body.appendChild(actions);
            article.append(thumb, body);
            wrap.appendChild(article);
        });
        observeReveals();
        applyFilter(document.querySelector('.filter.active')?.dataset.filter || 'todos');
    }

    function applyFilter(filter) {
        const cards = [...document.querySelectorAll('.project')];
        let visible = 0;
        cards.forEach((card) => {
            const cats = (card.dataset.cats || '').split(' ');
            const show = filter === 'todos' || cats.includes(filter);
            card.classList.toggle('hidden', !show);
            if (show) visible += 1;
        });
        const wrap = $('projects');
        const empty = wrap.querySelector('.filter-empty');
        if (empty) empty.remove();
        if (cards.length && visible === 0) {
            wrap.appendChild(el('p', { className: 'empty-note filter-empty', text: 'No hay proyectos en esta categoría todavía.' }));
        }
    }

    function openProject(idx) {
        const p = proyectos[idx];
        if (!p) return;
        modalImages = p.images;
        modalImageIndex = 0;
        $('modalCat').textContent = p.label;
        $('modalTitle').textContent = p.title;
        $('modalUrl').textContent = 'evidencia · ' + p.title;
        $('modalProblem').textContent = p.summary || 'Este proyecto necesitaba una solución confiable, con datos consistentes y una API clara.';
        $('modalSolution').textContent = p.title === 'API REST de Gestión de Pacientes'
            ? 'Una API REST multi-tenant en ASP.NET Core con endpoints para crear, consultar, actualizar, eliminar lógicamente y restaurar pacientes, documentada y probada en Swagger.'
            : (p.description || p.summary);
        $('modalRole').textContent = 'Desarrollo de software';
        $('modalYear').textContent = String(p.year);
        const bullets = $('modalBullets');
        bullets.replaceChildren();
        firstLines(p.description).slice(1, 6).forEach((line) => bullets.appendChild(el('li', { text: line })));
        if (!bullets.children.length) bullets.appendChild(el('li', { text: p.summary || p.title }));
        const stack = $('modalStack');
        stack.replaceChildren();
        ['.NET 10', 'ASP.NET Core 10', 'PostgreSQL', 'REST API'].forEach((s) => stack.appendChild(el('span', { text: s })));
        $('modalGithub').href = (perfil && safeUrl(perfil.githubUrl)) || FALLBACK.github;
        renderModalImage();
        const modal = $('projectModal');
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        modal.querySelector('.modal-close').focus();
    }

    function renderModalImage() {
        const gallery = $('modalGallery');
        gallery.replaceChildren();
        if (!modalImages.length) {
            $('modalImg').removeAttribute('src');
            gallery.style.display = 'none';
            return;
        }
        const current = modalImages[modalImageIndex];
        $('modalImg').src = current.src;
        $('modalImg').alt = current.alt;
        if (modalImages.length > 1) {
            modalImages.forEach((im, i) => {
                const b = el('button', { type: 'button', 'aria-label': im.alt });
                b.appendChild(el('img', { src: im.thumb, alt: '' }));
                if (i === modalImageIndex) b.classList.add('active');
                b.addEventListener('click', () => { modalImageIndex = i; renderModalImage(); });
                gallery.appendChild(b);
            });
            gallery.style.display = '';
        } else {
            gallery.style.display = 'none';
        }
    }

    function closeProject() {
        const modal = $('projectModal');
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
    }

    function openLightbox(images, index) {
        lightboxItems = images || [];
        if (!lightboxItems.length) return;
        lightboxIndex = index || 0;
        paintLightbox();
        const box = $('lightbox');
        box.classList.add('open');
        box.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        $('luzClose').focus();
    }

    function paintLightbox() {
        const item = lightboxItems[lightboxIndex];
        $('luzImg').src = item.src;
        $('luzImg').alt = item.alt || 'Captura ampliada';
        $('luzCount').textContent = (lightboxIndex + 1) + ' / ' + lightboxItems.length;
    }

    function closeLightbox() {
        $('lightbox').classList.remove('open');
        $('lightbox').setAttribute('aria-hidden', 'true');
        if (!$('projectModal').classList.contains('open')) document.body.classList.remove('modal-open');
    }

    function moveLightbox(dir) {
        if (!lightboxItems.length) return;
        lightboxIndex = (lightboxIndex + dir + lightboxItems.length) % lightboxItems.length;
        paintLightbox();
    }

    function renderContact(data) {
        const email = text(data.email);
        const phone = text(data.telefono, FALLBACK.telefono);
        const github = safeUrl(data.githubUrl) || FALLBACK.github;
        const linkedin = safeUrl(data.linkedinUrl);
        const wrap = $('contactCards');
        wrap.replaceChildren();

        const card = (opts) => {
            const node = el(opts.href ? 'a' : 'div', { className: 'contact-card' });
            if (opts.href) {
                node.href = opts.href;
                if (opts.external) { node.target = '_blank'; node.rel = 'noopener'; }
            }
            const ico = el('span', { className: 'ico' + (opts.wa ? ' wa' : ''), html: opts.icon });
            const copy = el('span');
            copy.appendChild(el('span', { className: 'k', text: opts.k }));
            copy.appendChild(el('br'));
            copy.appendChild(el('span', { className: 'v', text: opts.v }));
            node.append(ico, copy);
            if (opts.href) node.appendChild(el('span', { className: 'arrow', html: ICONS.arrow }));
            wrap.appendChild(node);
        };

        card({ k: 'Correo', v: email || 'Escríbeme por el formulario', href: email ? 'mailto:' + email : '#contacto', icon: ICONS.mail });
        card({ k: 'WhatsApp', v: phone.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3'), href: 'https://wa.me/' + FALLBACK.whatsapp, icon: ICONS.wa, wa: true, external: true });
        card({ k: 'Ubicación', v: FALLBACK.ubicacion, icon: ICONS.pin });
        card({ k: 'GitHub', v: github.replace(/^https?:\/\//, ''), href: github, icon: ICONS.github, external: true });
        card({ k: 'LinkedIn', v: linkedin ? linkedin.replace(/^https?:\/\//, '') : 'Perfil por agregar', href: linkedin || '#contacto', icon: ICONS.linkedin, external: !!linkedin });

        const waBtn = $('whatsappBtn');
        if (waBtn) waBtn.href = 'https://wa.me/' + FALLBACK.whatsapp;
        window.__perfilContacto = { email, phone };
    }

    function asArray(value) {
        return Array.isArray(value) ? value : null;
    }

    function normalizePortfolioData(raw) {
        if (!raw || typeof raw !== 'object') return null;
        const source = raw.endpoints && typeof raw.endpoints === 'object' ? raw.endpoints : raw;
        const usu = asArray(source[ENDPOINT_KEYS.usu] || source.usu);
        const edu = asArray(source[ENDPOINT_KEYS.edu] || source.edu);
        const exp = asArray(source[ENDPOINT_KEYS.exp] || source.exp);
        const hab = asArray(source[ENDPOINT_KEYS.hab] || source.hab);
        const pruebas = asArray(source[ENDPOINT_KEYS.pruebas] || source.pruebas);
        if (!usu || !edu || !exp || !hab || !pruebas) return null;
        return { usu, edu, exp, hab, pruebas };
    }

    function serializePortfolioData(data) {
        return JSON.stringify({
            usu: data.usu,
            edu: data.edu,
            exp: data.exp,
            hab: data.hab,
            pruebas: data.pruebas
        });
    }

    function renderPortfolioData({ usu, edu, exp, hab, pruebas }) {
        perfil = Array.isArray(usu) ? (usu[0] || {}) : {};
        renderHero(perfil);
        renderAbout(perfil, Array.isArray(edu) ? edu : []);
        renderTimeline($('listaExperiencia'), Array.isArray(exp) ? exp : [], 'exp');
        renderTimeline($('listaEducacion'), Array.isArray(edu) ? edu : [], 'edu');
        renderTech(Array.isArray(hab) ? hab : []);
        renderProjects(Array.isArray(pruebas) ? pruebas : []);
        renderContact(perfil);
        $('statProyectos').textContent = 'Backend & Full-Stack';
        hidePreloader();
        observeReveals();
    }

    function applyPortfolioData(data) {
        const normalized = normalizePortfolioData(data);
        if (!normalized) return false;
        const serialized = serializePortfolioData(normalized);
        if (hasRenderedContent && serialized === renderedSerialized) return false;
        renderPortfolioData(normalized);
        renderedSerialized = serialized;
        hasRenderedContent = true;
        return true;
    }

    function readPortfolioCache() {
        try {
            const raw = localStorage.getItem(CACHE_KEY);
            if (!raw) return null;
            return normalizePortfolioData(JSON.parse(raw));
        } catch (err) {
            return null;
        }
    }

    function writePortfolioCache(data) {
        const normalized = normalizePortfolioData(data);
        if (!normalized) return;
        try {
            localStorage.setItem(CACHE_KEY, JSON.stringify({
                capturedAt: new Date().toISOString(),
                source: 'live',
                usu: normalized.usu,
                edu: normalized.edu,
                exp: normalized.exp,
                hab: normalized.hab,
                pruebas: normalized.pruebas
            }));
        } catch (err) {}
    }

    function renderPortfolioError() {
        renderHero({});
        renderAbout({}, []);
        renderContact({});
        ['listaExperiencia', 'listaEducacion', 'techGrid', 'projects'].forEach((id) => {
            const node = $(id);
            if (node) {
                node.replaceChildren();
                node.appendChild(el('p', { className: 'empty-note', text: 'No se pudo cargar esta sección.' }));
            }
        });
        hidePreloader();
        observeReveals();
    }

    function withTimeout(promise, ms, label) {
        let timer = 0;
        const timeout = new Promise((_, reject) => {
            timer = setTimeout(() => reject(new Error(label + ' timeout')), ms);
        });
        return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
    }

    async function fetchJson(path, signal) {
        const resp = await fetch(apiUrl(path), signal ? { signal } : undefined);
        if (!resp.ok) throw new Error(path + ' ' + resp.status);
        return resp.json();
    }

    async function loadStaticSnapshot() {
        const resp = await fetch(SNAPSHOT_URL);
        if (!resp.ok) throw new Error('snapshot ' + resp.status);
        const data = normalizePortfolioData(await resp.json());
        if (!data) throw new Error('snapshot invalid');
        return data;
    }

    async function loadLivePortfolio() {
        const controller = typeof AbortController === 'function' ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), LIVE_TIMEOUT_MS) : 0;
        try {
            const signal = controller ? controller.signal : undefined;
            const [usu, edu, exp, hab, pruebas] = await Promise.all([
                fetchJson('/api/Usu', signal),
                fetchJson('/api/Educacion', signal),
                fetchJson('/api/Experiencia', signal),
                fetchJson('/api/Habilidades', signal),
                fetchJson('/api/Prueba', signal)
            ]);
            const data = normalizePortfolioData({ usu, edu, exp, hab, pruebas });
            if (!data) throw new Error('live payload invalid');
            return data;
        } finally {
            if (timer) clearTimeout(timer);
        }
    }

    async function loadAll() {
        const cached = readPortfolioCache();
        if (cached) applyPortfolioData(cached);

        const snapshotTask = withTimeout(loadStaticSnapshot(), SNAPSHOT_TIMEOUT_MS, 'snapshot')
            .then((snapshot) => {
                if (!liveApplied && !cached) applyPortfolioData(snapshot);
                return snapshot;
            })
            .catch((err) => {
                console.error(err);
                return null;
            });

        const liveTask = loadLivePortfolio()
            .then((live) => {
                liveApplied = true;
                writePortfolioCache(live);
                applyPortfolioData(live);
                return live;
            })
            .catch((err) => {
                console.error(err);
                return null;
            });

        await snapshotTask;
        if (!hasRenderedContent) await liveTask;
        if (!hasRenderedContent) renderPortfolioError();
        else {
            hidePreloader();
            observeReveals();
        }
    }

    function observeReveals() {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const nodes = document.querySelectorAll('.reveal:not(.visible)');
        if (reduce) {
            nodes.forEach((n) => n.classList.add('visible'));
            return;
        }
        const io = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                if (en.isIntersecting) {
                    en.target.classList.add('visible');
                    io.unobserve(en.target);
                }
            });
        }, { threshold: 0.12 });
        nodes.forEach((n) => io.observe(n));
    }

    function setupChrome() {
        const root = document.documentElement;
        const themeBtn = $('themeToggle');
        const applyTheme = (theme) => {
            root.setAttribute('data-theme', theme);
            themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
            try { localStorage.setItem('ws-theme', theme); } catch (e) {}
        };
        applyTheme(root.getAttribute('data-theme') || 'dark');
        themeBtn.addEventListener('click', () => applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));

        const drawer = $('navDrawer');
        const backdrop = $('navBackdrop');
        const menuBtn = $('menuBtn');
        const setMenu = (open) => {
            drawer.classList.toggle('open', open);
            backdrop.classList.toggle('open', open);
            backdrop.hidden = !open;
            menuBtn.setAttribute('aria-expanded', String(open));
            document.body.classList.toggle('modal-open', open);
        };
        menuBtn.addEventListener('click', () => setMenu(!drawer.classList.contains('open')));
        backdrop.addEventListener('click', () => setMenu(false));
        const navClose = $('navClose');
        if (navClose) navClose.addEventListener('click', () => setMenu(false));
        drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

        const sections = [...document.querySelectorAll('main section[id]')];
        const navLinks = [...document.querySelectorAll('.nav-links a, .nav-drawer a')];
        const setActive = () => {
            const y = window.scrollY + 120;
            let current = sections[0].id;
            for (const s of sections) if (s.offsetTop <= y) current = s.id;
            navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
        };
        window.addEventListener('scroll', setActive, { passive: true });
        setActive();

        document.querySelectorAll('.filter').forEach((btn) => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                applyFilter(btn.dataset.filter);
            });
        });

        $('projectModal').querySelectorAll('[data-close]').forEach((n) => n.addEventListener('click', closeProject));
        $('modalImg').addEventListener('click', () => openLightbox(modalImages, modalImageIndex));
        $('modalLightbox').addEventListener('click', () => openLightbox(modalImages, modalImageIndex));
        $('luzClose').addEventListener('click', closeLightbox);
        $('luzPrev').addEventListener('click', () => moveLightbox(-1));
        $('luzNext').addEventListener('click', () => moveLightbox(1));
        $('lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox') closeLightbox(); });

        document.addEventListener('keydown', (e) => {
            if ($('lightbox').classList.contains('open')) {
                if (e.key === 'Escape') closeLightbox();
                if (e.key === 'ArrowLeft') moveLightbox(-1);
                if (e.key === 'ArrowRight') moveLightbox(1);
            } else if ($('projectModal').classList.contains('open') && e.key === 'Escape') {
                closeProject();
            }
        });

        $('contactForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const nombre = $('nombre').value.trim();
            const correo = $('correo').value.trim();
            const mensaje = $('mensaje').value.trim();
            const note = $('formNote');
            if (!nombre || !correo || !mensaje) {
                note.textContent = 'Completa nombre, correo y mensaje para continuar.';
                note.style.color = '#f59e0b';
                return;
            }
            const dest = (window.__perfilContacto && window.__perfilContacto.email) || '';
            const body = encodeURIComponent('Nombre: ' + nombre + '\nCorreo: ' + correo + '\n\n' + mensaje);
            if (dest) {
                location.href = 'mailto:' + dest + '?subject=' + encodeURIComponent('Contacto desde el portafolio') + '&body=' + body;
                note.textContent = 'Se abrirá tu cliente de correo para enviar el mensaje.';
            } else {
                const wa = 'https://wa.me/' + FALLBACK.whatsapp + '?text=' + body;
                window.open(wa, '_blank', 'noopener');
                note.textContent = 'Te redirigí a WhatsApp para enviar el mensaje.';
            }
            note.style.color = '';
        });

        $('anio').textContent = String(new Date().getFullYear());
        observeReveals();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => { setupChrome(); loadAll(); });
    } else {
        setupChrome();
        loadAll();
    }
})();
