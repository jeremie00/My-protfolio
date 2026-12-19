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
    expEyebrow: "Experience", expTitle: "Where I’ve worked<br><em>and what I’ve built.</em>",
    cvDownload: "Download my CV", eduTitle: "Education", stackTitle: "Tools I use",
    navHome: "Home", navServices: "Services", navPortfolio: "Portfolio", navTestimonials: "Testimonials", navBlog: "Blog", navAudit: "Site audit",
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
    expEyebrow: "Parcours", expTitle: "Où j’ai travaillé<br><em>et ce que j’ai construit.</em>",
    cvDownload: "Télécharger mon CV", eduTitle: "Formation", stackTitle: "Mes outils",
    navHome: "Accueil", navServices: "Services", navPortfolio: "Portfolio", navTestimonials: "Témoignages", navBlog: "Blog", navAudit: "Audit de site",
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
// Fill in your real jobs here, most recent first. Each text has an English
// and a French version. Delete any entry you don't need.
const experience = [
  {
    period: { en: "[2024 – Present]", fr: "[2024 – Aujourd’hui]" },
    role: { en: "[Job title]", fr: "[Intitulé du poste]" },
    company: "[Company]",
    location: "[City, Country]",
    points: {
      en: ["[What you did, with a result if you have one]", "[A second achievement]"],
      fr: ["[Ce que vous avez fait, avec un résultat si possible]", "[Une deuxième réalisation]"]
    },
    tags: ["[Tool]", "[Tool]"]
  },
  {
    period: { en: "[2022 – 2024]", fr: "[2022 – 2024]" },
    role: { en: "[Job title]", fr: "[Intitulé du poste]" },
    company: "[Company]",
    location: "[City, Country]",
    points: {
      en: ["[What you did, with a result if you have one]"],
      fr: ["[Ce que vous avez fait, avec un résultat si possible]"]
    },
    tags: ["[Tool]"]
  },
  {
    period: { en: "[2021 – 2022]", fr: "[2021 – 2022]" },
    role: { en: "[Internship]", fr: "[Stage]" },
    company: "[Company]",
    location: "[City, Country]",
    points: {
      en: ["[What you did, with a result if you have one]"],
      fr: ["[Ce que vous avez fait, avec un résultat si possible]"]
    },
    tags: []
  }
];

const education = [
  {
    period: "[2018 – 2021]",
    degree: { en: "[Degree, field of study]", fr: "[Diplôme, domaine d’études]" },
    school: "[School or university]"
  }
];

// From the tools listed on the GitHub profile README.
const stack = ["Java", "Spring", "Angular", "TypeScript", "JavaScript", "Python", "PHP", "PostgreSQL",
  "MySQL", "Oracle", "Docker", "Linux", "Git", "Grafana", "Postman", "Figma", "Bootstrap", "HTML5"];

// Path to your CV as a PDF, e.g. "assets/cv-jeremie.pdf". The download button stays hidden while empty.
const CV_FILE = "";

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function renderExperience(language) {
  const list = document.getElementById("experienceList");
  if (!list) return;
  list.innerHTML = experience.map((job) => `
    <li class="timeline-item">
      <span class="timeline-period">${escapeHtml(job.period[language])}</span>
      <div class="timeline-body">
        <h3>${escapeHtml(job.role[language])}</h3>
        <p class="timeline-company">${escapeHtml(job.company)} · ${escapeHtml(job.location)}</p>
        <ul>${job.points[language].map((point) => `<li>${escapeHtml(point)}</li>`).join("")}</ul>
        ${job.tags.length ? `<div class="timeline-tags">${job.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>` : ""}
      </div>
    </li>`).join("");

  document.getElementById("educationList").innerHTML = education.map((item) => `
    <li><span>${escapeHtml(item.period)}</span><strong>${escapeHtml(item.degree[language])}</strong><small>${escapeHtml(item.school)}</small></li>`).join("");
  document.getElementById("stackList").innerHTML = stack.map((tool) => `<li>${escapeHtml(tool)}</li>`).join("");

  const cvButton = document.getElementById("cvButton");
  if (CV_FILE) {
    cvButton.href = CV_FILE;
    cvButton.hidden = false;
  }
}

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

applyLanguage(initialLanguage);
