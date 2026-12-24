// ==========================================================================
// Artur Nunes — Portfolio Interactions (Theme, Language PT/EN, GitHub API)
// ==========================================================================
 
// ==========================================================================
// PRINTS DO SAMESG
// Para adicionar imagens, cole o link de cada uma em "src" (URL https://... ou
// um arquivo do repositório, ex.: "img/samesg-1.png"). Uma linha por imagem.
// "alt" é a descrição curta da imagem. Com a lista vazia, aparece uma
// ilustração no lugar.
// ==========================================================================
const SAMESG_IMAGES = [
    { src: "imagens/samesg-1-instrucoes.webp", alt: "Instruções de avaliação da maturidade ESG" },
    { src: "imagens/samesg-2-painel.webp", alt: "Painel de maturidade ESG" },
    { src: "imagens/samesg-3-autoavaliacao.webp", alt: "Autoavaliação por critério" },
    { src: "imagens/samesg-4-plano.webp", alt: "Plano de Sustentabilidade" },
];

const translations = {
    pt: {
        nav_about: "Sobre",
        nav_projects: "Projetos",
        samesg_kicker: "PROJETO DESENVOLVIDO NO BRB",
        samesg_lead: "Aplicação web que desenvolvi do zero durante o estágio no Banco de Brasília (BRB) para acompanhar a maturidade ESG do banco.",
        samesg_desc: "Cada área do banco avalia seus critérios ESG por níveis de maturidade, e o SAMESG consolida os resultados em um painel que apoia o planejamento das ações de melhoria. Foi construído com HTML, CSS e JavaScript no front-end e Python no tratamento dos dados.",
        samesg_note: "O acesso aos dados exige login. Sem login, é possível ver apenas a interface da aplicação, sem nenhum dado.",
        samesg_cta: "Acessar o SAMESG",
        intern_status: "Estagiando atualmente",
        intern_kicker: "EXPERIÊNCIA PROFISSIONAL",
        intern_title: "Estágio no BRB",
        intern_intro: "Atuo na área de tecnologia do banco, com foco em automação de processos e análise de dados.",
        intern_auto_title: "Automação de processos",
        intern_auto_desc: "Automatizo processos com Python, usando bibliotecas como Pandas e NumPy para tratar e processar dados.",
        intern_data_title: "Análise de dados",
        intern_data_desc: "Faço análise de dados com Power BI, transformando informações em painéis que apoiam o acompanhamento e a tomada de decisão.",
        nav_repos: "GitHub",
        nav_contact: "Contato",
        hero_eyebrow: "CIÊNCIA DA COMPUTAÇÃO • UNB",
        hero_greeting: "Olá, eu sou",
        hero_subtitle: "Graduando em Ciência da Computação na Universidade de Brasília. Focado em engenharia de sistemas, bancos de dados em memória, desenvolvimento backend e modelos de aprendizado de máquina.",
        hero_cta: "Ver Projetos",
        hero_contact: "Contato",
        hero_resume: "Baixar Currículo",
        footer_resume: "Currículo",
        about_kicker: "PERFIL & STACK",
        about_title: "Sobre Mim",
        about_p1: "Sou estudante do 7º semestre de Ciência da Computação na Universidade de Brasília (UnB) e estagiário na área de Dados e Desenvolvimento de Soluções do Banco de Brasília (BRB), onde trabalho com automação de processos e análise de dados.",
        about_p2: "No dia a dia, automatizo rotinas com Python, usando Pandas e NumPy para tratar e processar dados, e construo painéis em Power BI que apoiam o acompanhamento e a tomada de decisão. Meu foco é transformar dados brutos em informação confiável, com processos eficientes e reproduzíveis.",
        about_p3: "Gosto de entender como as coisas funcionam por baixo dos panos, e essa curiosidade aparece nos projetos pessoais, de um banco de dados em memória escrito em Go a modelos de machine learning em PyTorch. É essa base em sistemas e bancos de dados que levo para o trabalho com dados.",
        edu_label: "FORMAÇÃO & TRAJETÓRIA",
        traj_brb_title: "Banco de Brasília (BRB)",
        traj_brb_desc: "Estágio em Dados e Desenvolvimento de Soluções",
        traj_brb_date: "2026 – Atual",
        traj_unb_title: "Universidade de Brasília (UnB)",
        traj_unb_desc: "Graduação em Ciência da Computação (CIC)",
        traj_unb_date: "2024 – Atual",
        traj_cmt_title: "Colégio Militar Tiradentes",
        traj_cmt_desc: "Ensino Médio Completo",
        traj_eng_title: "Curso de Inglês",
        traj_eng_desc: "Formação completa em língua inglesa",
        skill_data_title: "Dados & Análise",
        skill_auto_title: "Automação & Backend",
        skill_other_title: "Outras Linguagens & Ferramentas",
        projects_kicker: "TRABALHOS SELECIONADOS",
        projects_title: "Projetos em Destaque",
        proj_ramdb_cat: "SISTEMAS & BANCO DE DADOS",
        proj_ramdb_desc: "Sistema de armazenamento de dados em memória primária com servidor TCP próprio e protocolo binário customizado (header com padding, tamanho little-endian e ID de requisição). Suporta múltiplos motores de persistência (LSM-Tree, Pure in-memory e SQLite), CLI interativa, monitor em tempo real (ramdb-top) e gerador de carga para benchmarks.",
        proj_ru_cat: "FULL-STACK & BANCOS DE DADOS",
        proj_ru_desc: "Sistema integrado de gestão e acesso ao Restaurante Universitário da UnB. Inclui controle de saldos, cliente standalone de catraca, inteligência de horários de pico e um algoritmo de 'Fast Pass' baseado em roleta de probabilidade ponderada pelo tempo de espera, implementado com Procedures e Triggers no MySQL.",
        proj_ml_cat: "MACHINE LEARNING & DEEP LEARNING",
        proj_ml_desc: "Estudo comparativo entre algoritmos clássicos (KNN e Regressão Logística com GridSearchCV) e arquiteturas Multi-Layer Perceptron (MLP) em PyTorch (ReLU, Tanh e Sigmoid com Early Stopping) para classificação binária no Pima Indians Diabetes Dataset.",
        proj_tag_cat: "ALGORITMOS & TEORIA DOS GRAFOS",
        proj_tag_desc: "Implementação de algoritmos de modelagem e análise em Teoria e Aplicação de Grafos (TAG) na UnB, explorando emparelhamento, percursos, conectividade e otimização combinatória sobre estruturas de dados eficientes.",
        proj_isc_cat: "ARQUITETURA & SISTEMAS COMPUTACIONAIS",
        proj_isc_desc: "Desenvolvimento prático para Introdução aos Sistemas Computacionais (ISC — UnB), abordando organização de computadores, representação de dados em baixo nível, lógica digital e programação próxima ao hardware.",
        view_repo: "Ver Repositório",
        repos_kicker: "CÓDIGO ABERTO",
        repos_title: "Repositórios no GitHub",
        repos_view_all: "Ver todos →",
        repos_loading: "Carregando repositórios...",
        contact_kicker: "CONEXÃO",
        contact_title: "Vamos Conversar?",
        contact_desc: "Aberto a oportunidades em dados, análise e automação de processos, além de projetos e trocas sobre Python, Power BI e engenharia de dados."
    },
    en: {
        nav_about: "About",
        nav_projects: "Projects",
        samesg_kicker: "PROJECT BUILT AT BRB",
        samesg_lead: "A web application I built from scratch during my internship at Banco de Brasília (BRB) to track the bank's ESG maturity.",
        samesg_desc: "Each area of the bank assesses its ESG criteria by maturity level, and SAMESG consolidates the results in a dashboard that supports planning improvement actions. It was built with HTML, CSS and JavaScript on the front end and Python for data processing.",
        samesg_note: "Data access requires a login. Without logging in, you can only see the application interface, with no data at all.",
        samesg_cta: "Open SAMESG",
        intern_status: "Currently interning",
        intern_kicker: "PROFESSIONAL EXPERIENCE",
        intern_title: "Internship at BRB",
        intern_intro: "I work in the bank's technology area, focused on process automation and data analysis.",
        intern_auto_title: "Process automation",
        intern_auto_desc: "I automate processes with Python, using libraries such as Pandas and NumPy to clean and process data.",
        intern_data_title: "Data analysis",
        intern_data_desc: "I analyze data with Power BI, turning information into dashboards that support monitoring and decision-making.",
        nav_repos: "GitHub",
        nav_contact: "Contact",
        hero_eyebrow: "COMPUTER SCIENCE • UNB",
        hero_greeting: "Hi, I am",
        hero_subtitle: "Computer Science undergraduate at the University of Brasília (UnB). Focused on systems engineering, in-memory databases, backend development, and machine learning models.",
        hero_cta: "View Projects",
        hero_contact: "Contact",
        hero_resume: "Download Resume",
        footer_resume: "Resume",
        about_kicker: "PROFILE & STACK",
        about_title: "About Me",
        about_p1: "I am a 7th-semester Computer Science student at the University of Brasília (UnB) and an intern in the Data and Solutions Development team at Banco de Brasília (BRB), where I work on process automation and data analysis.",
        about_p2: "Day to day, I automate routines with Python, using Pandas and NumPy to clean and process data, and I build Power BI dashboards that support monitoring and decision-making. My focus is turning raw data into reliable information through efficient, reproducible processes.",
        about_p3: "I enjoy understanding how things work under the hood, and that curiosity shows in my personal projects, from an in-memory database written in Go to machine learning models in PyTorch. That foundation in systems and databases is what I bring to working with data.",
       edu_label: "EDUCATION & BACKGROUND",
        traj_brb_title: "Banco de Brasília (BRB)",
        traj_brb_desc: "Data & Solutions Development Internship",
        traj_brb_date: "2026 – Present",
        traj_unb_title: "University of Brasília (UnB)",
        traj_unb_desc: "B.Sc. in Computer Science (CIC)",
        traj_unb_date: "2024 – Present",
        traj_cmt_title: "Colégio Militar Tiradentes",
        traj_cmt_desc: "High School Diploma",
        traj_eng_title: "English Language Course",
        traj_eng_desc: "Complete English proficiency program",
        skill_data_title: "Data & Analytics",
        skill_auto_title: "Automation & Backend",
        skill_other_title: "Other Languages & Tools",
        projects_kicker: "SELECTED WORKS",
        projects_title: "Featured Projects",
        proj_ramdb_cat: "SYSTEMS & DATABASES",
        proj_ramdb_desc: "In-memory key-value storage system featuring a custom TCP server and binary wire protocol (padding header, little-endian payload size, and request ID). Supports multiple storage engines (LSM-Tree, Pure in-memory, and SQLite), interactive CLI, real-time monitor (ramdb-top), and load benchmarking tool.",
        proj_ru_cat: "FULL-STACK & DATABASES",
        proj_ru_desc: "Integrated management and access control system for UnB's University Restaurant. Features balance management, standalone turnstile client, peak-hour analytics, and an equitable weighted-probability 'Fast Pass' raffle built with MySQL Procedures and Triggers.",
        proj_ml_cat: "MACHINE LEARNING & DEEP LEARNING",
        proj_ml_desc: "Comparative study between classical ML algorithms (KNN and Logistic Regression tuned via GridSearchCV) and Multi-Layer Perceptron (MLP) neural networks in PyTorch (ReLU, Tanh, and Sigmoid with Early Stopping) for binary diabetes classification.",
        proj_tag_cat: "ALGORITHMS & GRAPH THEORY",
        proj_tag_desc: "Implementation of graph modeling and analysis algorithms for Graph Theory and Applications (TAG) at UnB, exploring matching, traversals, connectivity, and combinatorial optimization.",
        proj_isc_cat: "COMPUTER ARCHITECTURE & SYSTEMS",
        proj_isc_desc: "Practical systems coursework for Introduction to Computer Systems (ISC — UnB), covering computer organization, low-level data representation, digital logic, and hardware-close programming.",
        view_repo: "View Repository",
        repos_kicker: "OPEN SOURCE",
        repos_title: "GitHub Repositories",
        repos_view_all: "View all →",
        repos_loading: "Loading repositories...",
        contact_kicker: "GET IN TOUCH",
        contact_title: "Let's Talk?",
        contact_desc: "Open to opportunities in data, analytics, and process automation, as well as projects and conversations about Python, Power BI, and data engineering."
    }
};
 
document.addEventListener("DOMContentLoaded", () => {
    // 1. Theme Toggle (Default: Dark)
    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = themeToggle.querySelector("i");
    const savedTheme = localStorage.getItem("portfolio-theme");
 
    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
        themeIcon.classList.replace("fa-sun", "fa-moon");
    }
 
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
        const isLight = document.body.classList.contains("light-mode");
        localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
        themeIcon.classList.replace(isLight ? "fa-sun" : "fa-moon", isLight ? "fa-moon" : "fa-sun");
    });
 
    // 2. Language Toggle (PT / EN)
    const langToggle = document.getElementById("lang-toggle");
    let currentLang = localStorage.getItem("portfolio-lang") || "pt";
 
    function applyLanguage(lang) {
        document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
        langToggle.textContent = lang === "pt" ? "EN" : "PT";
        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });
    }
 
    applyLanguage(currentLang);
 
    langToggle.addEventListener("click", () => {
        currentLang = currentLang === "pt" ? "en" : "pt";
        localStorage.setItem("portfolio-lang", currentLang);
        applyLanguage(currentLang);
    });
 
    // 3. Scroll Reveal Observer
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
 
    document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));
 
    // 4. Go Top Button
    const goTopBtn = document.getElementById("goTop");
    window.addEventListener("scroll", () => {
        goTopBtn.style.display = window.scrollY > 280 ? "block" : "none";
    });
    goTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
 
    // 5. Fetch GitHub Repositories (with static fallback)
    loadGitHubRepos();

    // 6. SAMESG gallery + fullscreen viewer
    initSamesgGallery();
});
 
async function loadGitHubRepos() {
    const username = "NunesArtur06";
    const container = document.getElementById("githubReposContainer");
    const statusEl = document.getElementById("repoStatus");
 
    const fallbackRepos = [
        {
            name: "ramdb",
            html_url: "https://github.com/NunesArtur06/ramdb",
            description: "In-memory storage engine with custom TCP binary protocol, LSM-Tree, CLI, and benchmarking tools.",
            language: "Go",
            stargazers_count: 1
        },
        {
            name: "RU-Express",
            html_url: "https://github.com/NunesArtur06/RU-Express",
            description: "University Restaurant access management system with FastAPI, MySQL Procedures/Triggers, and weighted Fast Pass.",
            language: "Python",
            stargazers_count: 1
        },
        {
            name: "diabetes-prediction-Machine-Learning",
            html_url: "https://github.com/NunesArtur06/diabetes-prediction-Machine-Learning",
            description: "Diabetes binary classification comparing KNN, Logistic Regression, and PyTorch MLP architectures.",
            language: "Jupyter Notebook",
            stargazers_count: 1
        },
        {
            name: "Projeto-2---TAG",
            html_url: "https://github.com/NunesArtur06/Projeto-2---TAG",
            description: "Graph Theory and Applications algorithms and combinatorial modeling project (UnB).",
            language: "C++",
            stargazers_count: 1
        },
        {
            name: "Projeto-ISC",
            html_url: "https://github.com/NunesArtur06/Projeto-ISC",
            description: "Introduction to Computer Systems coursework — low-level architecture and programming (UnB).",
            language: "C",
            stargazers_count: 1
        }
    ];
 
    try {
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);
        if (!response.ok) throw new Error("GitHub API rate limit");
        const repos = await response.json();
        const filtered = repos.filter(r => !r.fork).slice(0, 6);
        renderRepos(filtered.length ? filtered : fallbackRepos);
    } catch (err) {
        renderRepos(fallbackRepos);
    }
 
    function renderRepos(list) {
        if (statusEl) statusEl.remove();
        container.innerHTML = "";
        list.forEach(repo => {
            const card = document.createElement("a");
            card.href = repo.html_url;
            card.target = "_blank";
            card.rel = "noopener noreferrer";
            card.className = "repo-mini-card";
            card.innerHTML = `
                <div class="repo-mini-top">
                    <span class="repo-mini-title">${repo.name}</span>
                    <span class="repo-mini-meta">
                        ${repo.language ? `<span>${repo.language}</span> &bull; ` : ""}
                        <i class="fa-regular fa-star"></i> ${repo.stargazers_count}
                    </span>
                </div>
                <p class="repo-mini-desc">${repo.description || "Repositório público no GitHub."}</p>
            `;
            container.appendChild(card);
        });
    }
}
 

function initSamesgGallery() {
    const media = document.getElementById("samesgMedia");
    if (!media || !SAMESG_IMAGES.length) return;

    const labels = {
        pt: { open: "Abrir imagem em tela cheia", close: "Fechar", prev: "Imagem anterior", next: "Próxima imagem", view: "Ver imagem", region: "Galeria de imagens do SAMESG" },
        en: { open: "Open image fullscreen", close: "Close", prev: "Previous image", next: "Next image", view: "View image", region: "SAMESG image gallery" }
    };
    const t = () => labels[document.documentElement.lang === "en" ? "en" : "pt"];

    // mantém só as imagens que carregam de verdade
    const loads = SAMESG_IMAGES.map(item => new Promise(resolve => {
        const probe = new Image();
        probe.onload = () => resolve(item);
        probe.onerror = () => resolve(null);
        probe.src = item.src;
    }));

    Promise.all(loads).then(results => {
        const shots = results.filter(Boolean);
        if (!shots.length) return;
        const n = shots.length;
        let current = 0;

        // esconde a ilustração e monta o carrossel
        const fallback = media.querySelector(".samesg-preview");
        if (fallback) fallback.hidden = true;

        const stage = document.createElement("div");
        stage.className = "samesg-stage";
        stage.tabIndex = 0;
        stage.setAttribute("role", "group");
        stage.setAttribute("aria-roledescription", "carousel");
        stage.setAttribute("aria-label", t().region);

        const slides = shots.map((shot, i) => {
            const el = document.createElement("button");
            el.type = "button";
            el.className = "samesg-slide";
            el.innerHTML = '<img alt="" draggable="false"><span class="samesg-zoom"><i class="fa-solid fa-expand"></i></span>';
            const img = el.querySelector("img");
            img.src = shot.src;
            img.alt = shot.alt || "";
            el.addEventListener("click", () => {
                if (dragged) return;
                if (i === current) openLightbox();
                else go(i);
            });
            stage.appendChild(el);
            return el;
        });

        let prevBtn, nextBtn, dots = [];
        let caption;
        if (n > 1) {
            prevBtn = document.createElement("button");
            prevBtn.type = "button";
            prevBtn.className = "samesg-nav prev";
            prevBtn.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
            nextBtn = document.createElement("button");
            nextBtn.type = "button";
            nextBtn.className = "samesg-nav next";
            nextBtn.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
            prevBtn.addEventListener("click", () => go(current - 1));
            nextBtn.addEventListener("click", () => go(current + 1));
            stage.append(prevBtn, nextBtn);
        }
        media.appendChild(stage);

        if (n > 1) {
            const dotsWrap = document.createElement("div");
            dotsWrap.className = "samesg-dots";
            shots.forEach((_, i) => {
                const d = document.createElement("button");
                d.type = "button";
                d.className = "samesg-dot";
                d.addEventListener("click", () => go(i));
                dotsWrap.appendChild(d);
                dots.push(d);
            });
            media.appendChild(dotsWrap);
        }
        caption = document.createElement("p");
        caption.className = "samesg-caption";
        caption.setAttribute("aria-live", "polite");
        media.appendChild(caption);

        function layout() {
            slides.forEach((el, i) => {
                let d = (((i - current) % n) + n) % n;
                if (d > n / 2) d -= n;
                el.style.setProperty("--d", d);
                const pos = d === 0 ? "center" : d === -1 ? "left" : d === 1 ? "right" : "hidden";
                el.dataset.pos = pos;
                el.tabIndex = pos === "center" ? 0 : -1;
                el.setAttribute("aria-hidden", pos === "hidden" ? "true" : "false");
                el.setAttribute("aria-label", pos === "center" ? t().open : `${t().view} ${i + 1}`);
            });
            dots.forEach((d, i) => {
                d.classList.toggle("active", i === current);
                d.setAttribute("aria-label", `${t().view} ${i + 1}`);
                d.setAttribute("aria-current", i === current ? "true" : "false");
            });
            if (prevBtn) { prevBtn.setAttribute("aria-label", t().prev); nextBtn.setAttribute("aria-label", t().next); }
            caption.textContent = (shots[current].alt ? shots[current].alt + "  ·  " : "") + `${current + 1}/${n}`;
        }

        function go(i) {
            current = ((i % n) + n) % n;
            layout();
            if (dialog.open) renderLightbox();
        }

        // arrastar / deslizar
        let startX = null, dragged = false;
        stage.addEventListener("pointerdown", e => { startX = e.clientX; dragged = false; });
        stage.addEventListener("pointermove", e => {
            if (startX !== null && Math.abs(e.clientX - startX) > 8) dragged = true;
        });
        const endDrag = e => {
            if (startX === null) return;
            const dx = e.clientX - startX;
            startX = null;
            if (Math.abs(dx) > 45 && n > 1) go(current + (dx < 0 ? 1 : -1));
            setTimeout(() => { dragged = false; }, 0);
        };
        stage.addEventListener("pointerup", endDrag);
        stage.addEventListener("pointercancel", endDrag);
        stage.addEventListener("pointerleave", () => { startX = null; });
        stage.addEventListener("keydown", e => {
            if (e.key === "ArrowLeft") { go(current - 1); e.preventDefault(); }
            if (e.key === "ArrowRight") { go(current + 1); e.preventDefault(); }
        });

        // visualizador em tela cheia
        const dialog = document.createElement("dialog");
        dialog.className = "lightbox";
        dialog.innerHTML = `
            <button type="button" class="lightbox-btn lightbox-close"><i class="fa-solid fa-xmark"></i></button>
            <button type="button" class="lightbox-btn lightbox-prev"><i class="fa-solid fa-chevron-left"></i></button>
            <figure class="lightbox-figure">
                <img alt="">
                <figcaption></figcaption>
            </figure>
            <button type="button" class="lightbox-btn lightbox-next"><i class="fa-solid fa-chevron-right"></i></button>`;
        document.body.appendChild(dialog);

        const lbImg = dialog.querySelector("img");
        const lbCap = dialog.querySelector("figcaption");
        const btnClose = dialog.querySelector(".lightbox-close");
        const btnPrev = dialog.querySelector(".lightbox-prev");
        const btnNext = dialog.querySelector(".lightbox-next");

        function renderLightbox() {
            lbImg.src = shots[current].src;
            lbImg.alt = shots[current].alt || "";
            lbCap.textContent = (shots[current].alt ? shots[current].alt + " — " : "") + `${current + 1}/${n}`;
            btnClose.setAttribute("aria-label", t().close);
            btnPrev.setAttribute("aria-label", t().prev);
            btnNext.setAttribute("aria-label", t().next);
            btnPrev.hidden = n < 2;
            btnNext.hidden = n < 2;
        }

        function openLightbox() {
            renderLightbox();
            document.body.style.overflow = "hidden";
            dialog.showModal();
        }

        btnClose.addEventListener("click", () => dialog.close());
        btnPrev.addEventListener("click", () => go(current - 1));
        btnNext.addEventListener("click", () => go(current + 1));
        dialog.addEventListener("click", e => {
            if (e.target === dialog || e.target.classList.contains("lightbox-figure")) dialog.close();
        });
        dialog.addEventListener("keydown", e => {
            if (e.key === "ArrowLeft") go(current - 1);
            if (e.key === "ArrowRight") go(current + 1);
        });
        dialog.addEventListener("close", () => { document.body.style.overflow = ""; });

        layout();
    });
}
