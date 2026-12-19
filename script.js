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
    navHome: "Home", navServices: "Services", navPortfolio: "Portfolio", navTestimonials: "Testimonials", navBlog: "Blog",
    testimonialsEyebrow: "Testimonials", testimonialsTitle: "What people say<br><em>about working with me.</em>",
    testimonialPlaceholder: "[Quote from a client or colleague]", testimonialName: "[Name]", testimonialRole: "[Role, company]",
    blogEyebrow: "Blog", blogTitle: "Notes from<br><em>what I build.</em>",
    blogDate: "[Date]", blogPostTitle: "[Article title]", blogPostExcerpt: "[Two-line summary of the article.]", blogRead: "Read article ↗",
    startProject: "Start a project", hello: "Hello, I’m <strong>Jeremie</strong> <span>✦</span>",
    heroTitle: "I turn ideas into useful<br><em>digital products.</em>",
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
    sendInquiry: "Send inquiry", formThanks: "Thanks — this demo form is ready to connect to your email service.",
    footerRole: "Full-stack developer & product builder.", backToTop: "Back to top ↑",
    pageTitle: "Jeremie | Full-stack Developer", menuOpen: "Open menu", menuClose: "Close menu"
  },
  fr: {
    navHome: "Accueil", navServices: "Services", navPortfolio: "Portfolio", navTestimonials: "Témoignages", navBlog: "Blog",
    testimonialsEyebrow: "Témoignages", testimonialsTitle: "Ce qu’on dit<br><em>de mon travail.</em>",
    testimonialPlaceholder: "[Citation d’un client ou d’un collègue]", testimonialName: "[Nom]", testimonialRole: "[Poste, entreprise]",
    blogEyebrow: "Blog", blogTitle: "Notes sur<br><em>ce que je construis.</em>",
    blogDate: "[Date]", blogPostTitle: "[Titre de l’article]", blogPostExcerpt: "[Résumé de l’article en deux lignes.]", blogRead: "Lire l’article ↗",
    startProject: "Démarrer un projet", hello: "Bonjour, je suis <strong>Jeremie</strong> <span>✦</span>",
    heroTitle: "Je transforme les idées en<br><em>produits utiles.</em>",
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
    sendInquiry: "Envoyer la demande", formThanks: "Merci — ce formulaire de démonstration est prêt à être connecté à votre service e-mail.",
    footerRole: "Développeur full-stack & créateur de produits.", backToTop: "Retour en haut ↑",
    pageTitle: "Jeremie | Développeur Full-stack", menuOpen: "Ouvrir le menu", menuClose: "Fermer le menu"
  }
};

const savedLanguage = localStorage.getItem("language");
const initialLanguage = savedLanguage === "fr" ? "fr" : "en";

function applyLanguage(language) {
  const dictionary = translations[language];
  document.documentElement.lang = language;
  document.title = dictionary.pageTitle;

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

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".desktop-nav a");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });
sections.forEach((section) => sectionObserver.observe(section));

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const status = document.getElementById("formStatus");
  const language = document.documentElement.lang === "fr" ? "fr" : "en";
  status.textContent = translations[language].formThanks;
  event.currentTarget.reset();
});

applyLanguage(initialLanguage);
