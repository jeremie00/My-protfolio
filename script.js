const body = document.body;
document.getElementById("year").textContent = new Date().getFullYear();
const header = document.querySelector(".header");
const progress = document.querySelector(".scroll-progress");
const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");
const themeButton = document.getElementById("themeButton");
const themeIcon = themeButton.querySelector(".theme-icon");

const translations = {
  en: {
    expEyebrow: "Experience", expTitle: "Full-stack dev<br>for 5 years,<br><span>security in my DNA.</span>",
    expLead: "On-site or remote, for teams in Africa, Europe and the Americas.",
    openTitle: "Open to opportunities", openSub: "Permanent, freelance or contract · 100% remote", cvDownload: "Download my CV",
    navHome: "Home", navServices: "Services", navPortfolio: "Portfolio", navTestimonials: "Testimonials", navBlog: "Blog", navAudit: "Site audit", navTraining: "Training", titleTraining: "Jeremie | Training",
    trainEyebrow: "Training", trainTitle: "Learn by building<br><em>real projects.</em>",
    trainLead: "Hands-on courses for developers and teams, built from what I use every day on client projects.",
    fmtOnlineTitle: "Online", fmtOnlineDesc: "Live video sessions in small groups.",
    fmtTeamTitle: "For your team", fmtTeamDesc: "A program adapted to your stack, on site or remote.",
    fmtSoloTitle: "One-to-one", fmtSoloDesc: "Coaching on your own project, at your pace.",
    prereqLabel: "Prerequisites:", programLabel: "Program", modulesLabel: "modules", courseCta: "I’m interested",
    teamBandTitle: "Training for a whole team?", teamBandDesc: "Tell me your stack, your team’s level and your goal. I’ll send a program and a quote for your group.",
    teamBandCta: "Ask for a team program", teamOption: "Custom program for a team",
    interestEyebrow: "Register your interest", interestTitle: "Which course<br><em>interests you?</em>",
    interestLead: "Leave your details. I’ll send you the full program and the next session dates.",
    interestCourseLabel: "Course", interestFormatLabel: "Preferred format", interestSubmit: "Send my request",
    titleServices: "Jeremie | Services", titlePortfolio: "Jeremie | Portfolio", titleTestimonials: "Jeremie | Testimonials",
    titleBlog: "Jeremie | Blog", titleAudit: "Jeremie | Site audit",
    auditEyebrow: "Site audit", auditTitle: "Get your website<br><em>tested.</em>",
    auditLead: "Send me your site’s address. I check speed, search visibility, accessibility and mobile display, then send you a report with the fixes to make first.",
    auditPerf: "Performance", auditPerfDesc: "Load time, page weight and Core Web Vitals.",
    auditSeo: "SEO", auditSeoDesc: "Titles, meta tags, page structure and indexing.",
    auditA11y: "Accessibility", auditA11yDesc: "Contrast, keyboard navigation and image text alternatives.",
    auditMobile: "Mobile", auditMobileDesc: "Layout and usability on phones and tablets.",
    auditFormEyebrow: "Request an audit", auditFormTitle: "Which site<br><em>should I test?</em>",
    auditFormLead: "Fill in the form. I’ll reply by email to confirm what I’ll check.",
    auditUrlLabel: "Website address", auditChecksLabel: "What should I check?", auditNotesLabel: "Anything specific? (optional)",
    auditSubmit: "Request my audit", auditThanks: "Thanks. This form is not connected to an email service yet, so your request was not sent.",
    testimonialsEyebrow: "Testimonials", testimonialsTitle: "What people say<br><em>about working with me.</em>",
    testimonialPlaceholder: "[Quote from a client or colleague]", testimonialName: "[Name]", testimonialRole: "[Role, company]",
    blogEyebrow: "Blog", blogTitle: "Notes from<br><em>what I build.</em>",
    blogDate: "[Date]", blogPostTitle: "[Article title]", blogPostExcerpt: "[Two-line summary of the article.]", blogRead: "Read article ↗",
    startProject: "Start a project", hello: "Hello, I’m <strong>Jeremie</strong> <span>✦</span>",
    heroTitle: "I turn ideas into useful <br><em>digital products.</em>",
    heroProof: "Full-stack development · Product design · Creative technology",
    heroPrimary: "Let’s work together", heroSecondary: "View my work", skillFullstack: "Full-stack",
    aboutEyebrow: "About me", aboutTitle: "Building with purpose.<br><span>Designed for people.</span>",
    aboutLead: "I’m a full-stack developer focused on creating fast, accessible and memorable digital experiences from first sketch to production.",
    aboutExperience: "My experience", aboutServices: "What I do",
    latestProject: "Latest project: Creative dashboard platform", viewProject: "View project ↗",
    yearsBuilding: "Years building", projectsDelivered: "Projects delivered",
    servicesEyebrow: "What I do", servicesTitle: "Built for the real world,<br><em>crafted with care.</em>",
    servicesLead: "One partner, from idea to launch.",
    serviceWeb: "Web applications", serviceWebDesc: "Fast, scalable products with polished interfaces and dependable backends.",
    serviceMobile: "Mobile experiences", serviceMobileDesc: "Responsive and intuitive experiences that feel natural on every screen.",
    serviceDesign: "Product design", serviceDesignDesc: "Clear user journeys, reusable systems and interfaces made to convert.",
    serviceApi: "API & automation", serviceApiDesc: "Reliable integrations and workflows that remove friction from operations.",
    workEyebrow: "Selected work", workTitle: "Projects with<br><em>measurable impact.</em>", startSomething: "Start something",
    projectWeb: "Web platform", projectWorkspace: "Creative workspace", projectMobile: "Mobile experience", projectTools: "Developer tools",
    processEyebrow: "How I work", processTitle: "A simple process.<br><span>Serious outcomes.</span>",
    stepDiscover: "Discover", stepDiscoverDesc: "Clarify the challenge, audience and success criteria.",
    stepDesign: "Design", stepDesignDesc: "Shape the experience, system and technical direction.",
    stepBuild: "Build", stepBuildDesc: "Develop, test and refine with steady feedback.",
    stepLaunch: "Launch", stepLaunchDesc: "Ship with care, measure impact and keep improving.",
    contactEyebrow: "Let’s talk", contactTitle: "Have an idea?<br><em>Let’s make it real.</em>",
    contactLead: "Tell me what you’re building. I’ll help turn it into a thoughtful, useful product.",
    nameLabel: "Your name", emailLabel: "Email address", messageLabel: "Tell me about the project",
    sendInquiry: "Send inquiry", formThanks: "This form is not connected to an email service yet, so your message was not sent.",
    formSending: "Sending…", formSent: "Thanks, your message was sent. I’ll reply by email.", formError: "Sending failed. Please try again in a moment.",
    footerRole: "Full-stack developer & product builder.", backToTop: "Back to top ↑",
    pageTitle: "Jeremie | Full-stack Developer", menuOpen: "Open menu", menuClose: "Close menu"
  },
  fr: {
    expEyebrow: "Parcours", expTitle: "Dev fullstack<br>depuis 5 ans,<br><span>sécurité dans l’ADN.</span>",
    expLead: "En présentiel comme en remote, pour des équipes en Afrique, en Europe et en Amérique.",
    openTitle: "Ouvert aux opportunités", openSub: "CDI, freelance ou mission · 100 % remote", cvDownload: "Télécharger mon CV",
    navHome: "Accueil", navServices: "Services", navPortfolio: "Portfolio", navTestimonials: "Témoignages", navBlog: "Blog", navAudit: "Audit de site", navTraining: "Formations", titleTraining: "Jeremie | Formations",
    trainEyebrow: "Formations", trainTitle: "Apprendre en construisant<br><em>de vrais projets.</em>",
    trainLead: "Des formations pratiques pour développeurs et équipes, tirées de ce que j’utilise chaque jour sur des projets clients.",
    fmtOnlineTitle: "En ligne", fmtOnlineDesc: "Sessions en direct par visio, en petits groupes.",
    fmtTeamTitle: "Pour votre équipe", fmtTeamDesc: "Un programme adapté à votre stack, sur site ou à distance.",
    fmtSoloTitle: "Individuel", fmtSoloDesc: "Accompagnement sur votre propre projet, à votre rythme.",
    prereqLabel: "Prérequis :", programLabel: "Programme", modulesLabel: "modules", courseCta: "Je suis intéressé",
    teamBandTitle: "Former toute une équipe ?", teamBandDesc: "Dites-moi votre stack, le niveau de l’équipe et votre objectif. Je vous envoie un programme et un devis adaptés à votre groupe.",
    teamBandCta: "Demander un programme équipe", teamOption: "Programme sur mesure pour une équipe",
    interestEyebrow: "Manifester son intérêt", interestTitle: "Quelle formation<br><em>vous intéresse ?</em>",
    interestLead: "Laissez vos coordonnées. Je vous envoie le programme complet et les prochaines dates.",
    interestCourseLabel: "Formation", interestFormatLabel: "Format souhaité", interestSubmit: "Envoyer ma demande",
    titleServices: "Jeremie | Services", titlePortfolio: "Jeremie | Portfolio", titleTestimonials: "Jeremie | Témoignages",
    titleBlog: "Jeremie | Blog", titleAudit: "Jeremie | Audit de site",
    auditEyebrow: "Audit de site", auditTitle: "Faites tester<br><em>votre site.</em>",
    auditLead: "Envoyez-moi l’adresse de votre site. Je vérifie la vitesse, le référencement, l’accessibilité et l’affichage mobile, puis je vous envoie un rapport avec les corrections à faire en priorité.",
    auditPerf: "Performance", auditPerfDesc: "Temps de chargement, poids des pages et Core Web Vitals.",
    auditSeo: "Référencement", auditSeoDesc: "Titres, balises meta, structure des pages et indexation.",
    auditA11y: "Accessibilité", auditA11yDesc: "Contrastes, navigation au clavier et textes alternatifs des images.",
    auditMobile: "Mobile", auditMobileDesc: "Affichage et ergonomie sur téléphone et tablette.",
    auditFormEyebrow: "Demander un audit", auditFormTitle: "Quel site<br><em>dois-je tester ?</em>",
    auditFormLead: "Remplissez le formulaire. Je vous réponds par e-mail pour confirmer ce que je vais vérifier.",
    auditUrlLabel: "Adresse du site", auditChecksLabel: "Que dois-je vérifier ?", auditNotesLabel: "Un point précis ? (facultatif)",
    auditSubmit: "Demander mon audit", auditThanks: "Merci. Ce formulaire n’est pas encore relié à un service e-mail, votre demande n’a donc pas été envoyée.",
    testimonialsEyebrow: "Témoignages", testimonialsTitle: "Ce qu’on dit<br><em>de mon travail.</em>",
    testimonialPlaceholder: "[Citation d’un client ou d’un collègue]", testimonialName: "[Nom]", testimonialRole: "[Poste, entreprise]",
    blogEyebrow: "Blog", blogTitle: "Notes sur<br><em>ce que je construis.</em>",
    blogDate: "[Date]", blogPostTitle: "[Titre de l’article]", blogPostExcerpt: "[Résumé de l’article en deux lignes.]", blogRead: "Lire l’article ↗",
    startProject: "Démarrer un projet", hello: "Bonjour, je suis <strong>Jeremie</strong> <span>✦</span>",
    heroTitle: "Je transforme les idées en <br><em>produits utiles.</em>",
    heroProof: "Développement full-stack · Design produit · Technologie créative",
    heroPrimary: "Travaillons ensemble", heroSecondary: "Voir mes réalisations", skillFullstack: "Full-stack",
    aboutEyebrow: "À propos", aboutTitle: "Construire avec intention.<br><span>Conçu pour les gens.</span>",
    aboutLead: "Je suis développeur full-stack. Je crée des expériences digitales rapides, accessibles et mémorables, du premier croquis à la mise en production.",
    aboutExperience: "Mon expérience", aboutServices: "Ce que je fais",
    latestProject: "Dernier projet : plateforme de tableau de bord créatif", viewProject: "Voir le projet ↗",
    yearsBuilding: "Ans d’expérience", projectsDelivered: "Projets livrés",
    servicesEyebrow: "Ce que je fais", servicesTitle: "Conçu pour le monde réel,<br><em>avec soin.</em>",
    servicesLead: "Un seul partenaire, de l’idée au lancement.",
    serviceWeb: "Applications web", serviceWebDesc: "Des produits rapides et évolutifs, avec des interfaces raffinées et des backends fiables.",
    serviceMobile: "Expériences mobiles", serviceMobileDesc: "Des expériences réactives et intuitives, naturelles sur tous les écrans.",
    serviceDesign: "Design produit", serviceDesignDesc: "Des parcours clairs, des systèmes réutilisables et des interfaces pensées pour convertir.",
    serviceApi: "API & automatisation", serviceApiDesc: "Des intégrations fiables et des workflows qui simplifient vos opérations.",
    workEyebrow: "Réalisations", workTitle: "Des projets à<br><em>impact mesurable.</em>", startSomething: "Commencer un projet",
    projectWeb: "Plateforme web", projectWorkspace: "Espace créatif", projectMobile: "Expérience mobile", projectTools: "Outils développeur",
    processEyebrow: "Ma méthode", processTitle: "Un processus simple.<br><span>Des résultats solides.</span>",
    stepDiscover: "Explorer", stepDiscoverDesc: "Clarifier le défi, l’audience et les critères de réussite.",
    stepDesign: "Concevoir", stepDesignDesc: "Définir l’expérience, le système et la direction technique.",
    stepBuild: "Construire", stepBuildDesc: "Développer, tester et améliorer grâce aux retours.",
    stepLaunch: "Lancer", stepLaunchDesc: "Déployer avec soin, mesurer l’impact et continuer à progresser.",
    contactEyebrow: "Parlons-en", contactTitle: "Une idée ?<br><em>Donnez-lui vie.</em>",
    contactLead: "Parlez-moi de votre projet. Je vous aiderai à créer un produit utile et réfléchi.",
    nameLabel: "Votre nom", emailLabel: "Adresse e-mail", messageLabel: "Parlez-moi du projet",
    sendInquiry: "Envoyer la demande", formThanks: "Ce formulaire n’est pas encore relié à un service e-mail, votre message n’a donc pas été envoyé.",
    formSending: "Envoi en cours…", formSent: "Merci, votre message est bien parti. Je vous réponds par e-mail.", formError: "L’envoi a échoué. Réessayez dans un instant.",
    footerRole: "Développeur full-stack & créateur de produits.", backToTop: "Retour en haut ↑",
    pageTitle: "Jeremie | Développeur Full-stack", menuOpen: "Ouvrir le menu", menuClose: "Fermer le menu"
  }
};

// ---- Experience (home page) ----------------------------------------------
// Most recent first. "points" are the achievements shown when a card opens:
// replace the bracketed text with what you did. Leave a list empty to hide it.
const experience = [
  { company: "Iservices", role: { en: "Full-stack developer", fr: "Développeur Fullstack" }, mode: "remote",
    period: { en: "Jan 2026 · Mar 2026", fr: "Jan 2026 · Mar 2026" },
    points: { en: ["[What you built or improved, with a result]"], fr: ["[Ce que vous avez construit ou amélioré, avec un résultat]"] }, tags: [] },
  { company: "Studena", role: { en: "Full-stack developer", fr: "Développeur Fullstack" }, mode: "remote",
    period: { en: "Sep 2025 · Jan 2026", fr: "Sep 2025 · Jan 2026" },
    points: { en: ["[What you built or improved, with a result]"], fr: ["[Ce que vous avez construit ou amélioré, avec un résultat]"] }, tags: [] },
  { company: "Rapides Services", role: { en: "Full-stack developer", fr: "Développeur Fullstack" }, mode: "onsite",
    period: { en: "Jul 2025 · Sep 2025", fr: "Juil 2025 · Sep 2025" },
    points: { en: ["[What you built or improved, with a result]"], fr: ["[Ce que vous avez construit ou amélioré, avec un résultat]"] }, tags: [] },
  { company: "CyberAfrik", role: { en: "Full-stack developer", fr: "Développeur Fullstack" }, mode: "remote",
    period: { en: "2024 · 2025", fr: "2024 · 2025" },
    points: { en: ["[What you built or improved, with a result]"], fr: ["[Ce que vous avez construit ou amélioré, avec un résultat]"] }, tags: [] },
  { company: "Pal Africa", role: { en: "Full-stack developer", fr: "Développeur Fullstack" }, mode: "multisite",
    period: { en: "2024 · 2025", fr: "2024 · 2025" },
    points: { en: ["[What you built or improved, with a result]"], fr: ["[Ce que vous avez construit ou amélioré, avec un résultat]"] }, tags: [] },
  { company: "ZooCloud · Iwaju Tech", role: { en: "Full-stack developer", fr: "Développeur Fullstack" }, mode: "remote",
    period: { en: "2024", fr: "2024" },
    points: { en: ["[What you built or improved, with a result]"], fr: ["[Ce que vous avez construit ou amélioré, avec un résultat]"] }, tags: [] }
];

const workModes = {
  en: { remote: "Remote", onsite: "On-site", multisite: "Multi-site" },
  fr: { remote: "Télétravail", onsite: "Présentiel", multisite: "Multi-sites" }
};

const education = [
  { icon: "🎓", label: { en: "Bachelor’s degree · Computer Systems & Software", fr: "Licence · Système Informatique & Logiciel" } },
  { icon: "◉", label: { en: "Scientific baccalaureate · Series D", fr: "Baccalauréat Scientifique · Série D" } }
];

// Path to your CV as a PDF, e.g. "assets/cv-jeremie.pdf", and your LinkedIn profile URL.
// Each button stays hidden while its value is empty.
const CV_FILE = "";
const LINKEDIN_URL = "";

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function renderExperience(language) {
  const list = document.getElementById("experienceList");
  if (!list) return;
  const openLabel = language === "fr" ? "Voir le détail" : "Show details";
  list.innerHTML = experience.map((job, index) => {
    const points = job.points[language];
    return `
    <li class="job-card">
      <button class="job-head" type="button" aria-expanded="false" aria-controls="job-${index}">
        <span class="job-initial" aria-hidden="true">${escapeHtml(job.company.charAt(0))}</span>
        <span class="job-main">
          <strong>${escapeHtml(job.company)}</strong>
          <small>${escapeHtml(job.role[language])} · ${escapeHtml(workModes[language][job.mode])}</small>
          <small class="job-period-mobile">${escapeHtml(job.period[language])}</small>
        </span>
        <span class="job-period">${escapeHtml(job.period[language])}</span>
        <span class="job-toggle" aria-hidden="true">+</span>
        <span class="visually-hidden">${openLabel}</span>
      </button>
      <div class="job-details" id="job-${index}" hidden>
        ${points.length ? `<ul>${points.map((point) => `<li>${escapeHtml(point)}</li>`).join("")}</ul>` : ""}
        ${job.tags.length ? `<div class="job-tags">${job.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>` : ""}
      </div>
    </li>`;
  }).join("");

  list.querySelectorAll(".job-head").forEach((button) => {
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(open));
      button.closest(".job-card").classList.toggle("open", open);
      document.getElementById(button.getAttribute("aria-controls")).hidden = !open;
    });
  });

  document.getElementById("educationList").innerHTML = education.map((item) =>
    `<li><span aria-hidden="true">${escapeHtml(item.icon)}</span> ${escapeHtml(item.label[language])}</li>`).join("");

  const cvButton = document.getElementById("cvButton");
  if (CV_FILE) { cvButton.href = CV_FILE; cvButton.hidden = false; }
  const linkedinButton = document.getElementById("linkedinButton");
  if (LINKEDIN_URL) { linkedinButton.href = LINKEDIN_URL; linkedinButton.hidden = false; }
}

// ---- Training catalogue (formations.html) ---------------------------------
// Suggested courses based on your stack. Change titles and modules freely,
// and replace the bracketed duration and price with your own.
const courseCategories = {
  en: { all: "All", dev: "Development", security: "Security", tools: "Tools" },
  fr: { all: "Toutes", dev: "Développement", security: "Sécurité", tools: "Outils" }
};
const courseLevels = {
  en: { beginner: "Beginner", intermediate: "Intermediate" },
  fr: { beginner: "Débutant", intermediate: "Intermédiaire" }
};
const courses = [
  {
    id: "fullstack", category: "dev", level: "intermediate",
    duration: { en: "[Duration]", fr: "[Durée]" }, price: { en: "[Price]", fr: "[Prix]" },
    title: { en: "Full-stack web app with Spring Boot and Angular", fr: "Application web full-stack avec Spring Boot et Angular" },
    outcome: { en: "You leave with a working app: REST API, database, Angular front end and login.",
               fr: "Vous repartez avec une application qui fonctionne : API REST, base de données, front Angular et connexion." },
    prereq: { en: "Basics of Java and JavaScript.", fr: "Bases de Java et de JavaScript." },
    modules: {
      en: ["REST API with Spring Boot", "PostgreSQL with JPA", "Angular and TypeScript front end", "JWT authentication", "Deploy with Docker"],
      fr: ["API REST avec Spring Boot", "PostgreSQL avec JPA", "Front-end Angular et TypeScript", "Authentification JWT", "Déploiement avec Docker"]
    }
  },
  {
    id: "security", category: "security", level: "intermediate",
    duration: { en: "[Duration]", fr: "[Durée]" }, price: { en: "[Price]", fr: "[Prix]" },
    title: { en: "Secure your web application (OWASP Top 10)", fr: "Sécuriser son application web (OWASP Top 10)" },
    outcome: { en: "You find and fix the most common flaws in your own code.",
               fr: "Vous trouvez et corrigez les failles les plus courantes dans votre propre code." },
    prereq: { en: "You already build web apps.", fr: "Vous développez déjà des applications web." },
    modules: {
      en: ["SQL injection and XSS", "Authentication and sessions", "Managing secrets", "Security-focused code review", "Testing your API with Postman"],
      fr: ["Injections SQL et XSS", "Authentification et sessions", "Gestion des secrets", "Revue de code orientée sécurité", "Tester son API avec Postman"]
    }
  },
  {
    id: "git", category: "tools", level: "beginner",
    duration: { en: "[Duration]", fr: "[Durée]" }, price: { en: "[Price]", fr: "[Prix]" },
    title: { en: "Git and GitHub for teams", fr: "Git et GitHub en équipe" },
    outcome: { en: "You work on a shared codebase without losing work or fearing conflicts.",
               fr: "Vous travaillez à plusieurs sur le même code sans perdre de travail ni craindre les conflits." },
    prereq: { en: "None.", fr: "Aucun." },
    modules: {
      en: ["Commits and branches", "Pull requests and code review", "Resolving conflicts", "First GitHub Actions workflow"],
      fr: ["Commits et branches", "Pull requests et revue de code", "Résoudre les conflits", "Premier workflow GitHub Actions"]
    }
  },
  {
    id: "docker", category: "tools", level: "beginner",
    duration: { en: "[Duration]", fr: "[Durée]" }, price: { en: "[Price]", fr: "[Prix]" },
    title: { en: "Docker for developers", fr: "Docker pour les développeurs" },
    outcome: { en: "Your project runs the same way on every machine, with one command.",
               fr: "Votre projet tourne de la même façon sur toutes les machines, en une commande." },
    prereq: { en: "Comfortable with the command line.", fr: "À l’aise avec la ligne de commande." },
    modules: {
      en: ["Images and containers", "Writing a Dockerfile", "Docker Compose for app + database", "Good practices"],
      fr: ["Images et conteneurs", "Écrire un Dockerfile", "Docker Compose pour l’app et la base", "Bonnes pratiques"]
    }
  }
];

let activeCategory = "all";

function renderCourses(language) {
  const grid = document.getElementById("courseGrid");
  if (!grid) return;
  const t = translations[language];
  const visible = courses.filter((course) => activeCategory === "all" || course.category === activeCategory);
  grid.innerHTML = visible.map((course) => `
    <article class="course-card">
      <div class="course-meta">
        <span class="course-tag">${escapeHtml(courseCategories[language][course.category])}</span>
        <span>${escapeHtml(courseLevels[language][course.level])}</span>
        <span>${escapeHtml(course.duration[language])}</span>
      </div>
      <h3>${escapeHtml(course.title[language])}</h3>
      <p class="course-outcome">${escapeHtml(course.outcome[language])}</p>
      <p class="course-prereq"><strong>${escapeHtml(t.prereqLabel)}</strong> ${escapeHtml(course.prereq[language])}</p>
      <details class="course-program">
        <summary>${escapeHtml(t.programLabel)} · ${course.modules[language].length} ${escapeHtml(t.modulesLabel)}</summary>
        <ol>${course.modules[language].map((module) => `<li>${escapeHtml(module)}</li>`).join("")}</ol>
      </details>
      <div class="course-footer">
        <span class="course-price">${escapeHtml(course.price[language])}</span>
        <a class="exp-button primary" href="#interest" data-course="${escapeHtml(course.id)}">${escapeHtml(t.courseCta)} <span aria-hidden="true">↳</span></a>
      </div>
    </article>`).join("");

  const filters = document.getElementById("courseFilters");
  filters.innerHTML = Object.entries(courseCategories[language]).map(([key, label]) =>
    `<button type="button" class="filter-chip${key === activeCategory ? " active" : ""}" data-category="${key}" aria-pressed="${key === activeCategory}">${escapeHtml(label)}</button>`).join("");

  const select = document.getElementById("interestCourse");
  const current = select.value;
  select.innerHTML = courses.map((course) => `<option value="${escapeHtml(course.id)}">${escapeHtml(course.title[language])}</option>`).join("")
    + `<option value="team">${escapeHtml(t.teamOption)}</option>`;
  if (current) select.value = current;
}

document.addEventListener("click", (event) => {
  const chip = event.target.closest(".filter-chip");
  if (chip) {
    activeCategory = chip.dataset.category;
    renderCourses(document.documentElement.lang === "fr" ? "fr" : "en");
    return;
  }
  const cta = event.target.closest("[data-course]");
  const select = document.getElementById("interestCourse");
  if (cta && select) {
    select.value = cta.dataset.course;
    if (cta.dataset.course === "team") document.getElementById("interestFormat").value = "team";
  }
});

const savedLanguage = localStorage.getItem("language");
const initialLanguage = savedLanguage === "fr" ? "fr" : "en";

function applyLanguage(language) {
  const dictionary = translations[language];
  document.documentElement.lang = language;
  document.title = dictionary[body.dataset.title] || dictionary.pageTitle;

  const menuIsOpen = mobileMenu.classList.contains("open");
  menuButton.setAttribute("aria-label", menuIsOpen ? dictionary.menuClose : dictionary.menuOpen);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.textContent = dictionary[key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const key = element.dataset.i18nHtml;
    if (dictionary[key]) element.innerHTML = dictionary[key];
  });

  const nameInput = document.querySelector('input[name="name"]');
  const emailInput = document.querySelector('input[name="email"]');
  const messageInput = document.querySelector('textarea[name="message"]');
  if (nameInput) nameInput.placeholder = language === "fr" ? "Jean Dupont" : "Jane Smith";
  if (emailInput) emailInput.placeholder = language === "fr" ? "jean@entreprise.com" : "jane@company.com";
  if (messageInput) messageInput.placeholder = language === "fr" ? "Quelques détails…" : "A few details...";

  document.querySelectorAll(".language-option").forEach((button) => {
    button.classList.toggle("active", button.dataset.language === language);
  });

  const trustValues = language === "fr"
    ? ["Applications web", "Mobile", "UI/UX", "Conception API", "Automatisation"]
    : ["Web apps", "Mobile", "UI/UX", "API design", "Automation"];
  document.querySelectorAll(".trust-track span").forEach((span, index) => {
    span.textContent = trustValues[index % trustValues.length];
  });
  renderExperience(language);
  renderCourses(language);
  localStorage.setItem("language", language);
}

document.querySelectorAll(".language-option").forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.language));
});

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  body.classList.add("dark");
  themeIcon.textContent = "☀";
  themeButton.setAttribute("aria-label", "Switch to light theme");
}

themeButton.addEventListener("click", () => {
  const isDark = body.classList.toggle("dark");
  themeIcon.textContent = isDark ? "☀" : "◐";
  themeButton.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

menuButton.addEventListener("click", () => {
  const open = mobileMenu.classList.toggle("open");
  const language = document.documentElement.lang === "fr" ? "fr" : "en";
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? translations[language].menuClose : translations[language].menuOpen);
  mobileMenu.setAttribute("aria-hidden", String(!open));
  body.style.overflow = open ? "hidden" : "";
  menuButton.classList.toggle("open", open);
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-hidden", "true");
    body.style.overflow = "";
  });
});

const updateScroll = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
  progress.style.transform = `scaleX(${ratio})`;
};
window.addEventListener("scroll", updateScroll, { passive: true });
updateScroll();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));


// Web3Forms access key (https://web3forms.com). It is meant to sit in front-end code:
// it only lets the form send messages to the address it was created for.
// Leave it empty and the forms say plainly that nothing was sent.
const FORM_ACCESS_KEY = "";
const FORM_ENDPOINT = "https://api.web3forms.com/submit";

function handleForm(formId, statusId, notConfiguredKey, subject) {
  const form = document.getElementById(formId);
  if (!form) return;
  const status = document.getElementById(statusId);
  const button = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const dictionary = translations[document.documentElement.lang === "fr" ? "fr" : "en"];
    if (!FORM_ACCESS_KEY) {
      status.textContent = dictionary[notConfiguredKey];
      return;
    }

    const data = new FormData(form);
    const payload = { access_key: FORM_ACCESS_KEY, subject, from_name: data.get("name") || "Portfolio" };
    for (const [key, value] of data) {
      payload[key] = key in payload && key !== "subject" ? `${payload[key]}, ${value}` : value;
    }

    button.disabled = true;
    status.textContent = dictionary.formSending;
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false) throw new Error(result.message || response.status);
      status.textContent = dictionary.formSent;
      form.reset();
    } catch (error) {
      status.textContent = dictionary.formError;
    } finally {
      button.disabled = false;
    }
  });
}
handleForm("contactForm", "formStatus", "formThanks", "New message from your portfolio");
handleForm("auditForm", "auditStatus", "auditThanks", "New site audit request");
handleForm("interestForm", "interestStatus", "formThanks", "New training request");

applyLanguage(initialLanguage);
