/* Replace the empty WhatsApp number before publishing. Use country code + area code + number, digits only. */
const SITE_CONFIG = Object.freeze({
  company: "Conceito Marcenaria",
  city: "São Luís - MA",
  instagramUrl: "https://www.instagram.com/conceitomarcenaria.slz/",
  whatsappNumber: "",
  whatsappMessage: "Olá! Gostaria de conversar sobre um projeto de móveis sob medida."
});

const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];
const header = $(".site-header");
const menuToggle = $(".menu-toggle");
const nav = $(".main-nav");
const whatsappReady = /^\d{10,15}$/.test(SITE_CONFIG.whatsappNumber);
if (window.lucide) window.lucide.createIcons();

$$('img[src^="https://images.unsplash.com"]').forEach((image) => {
  const applyFallback = () => {
    if (image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = "true";
    image.src = "assets/images/placeholder-ambiente.svg";
    image.alt = "Composição arquitetônica provisória; fotografia ilustrativa indisponível";
  };
  image.addEventListener("error", applyFallback, { once: true });
  if (image.complete && image.naturalWidth === 0) applyFallback();
});

function whatsappUrl(message) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

$$('[data-config="company"]').forEach((node) => { node.textContent = SITE_CONFIG.company; });
$$('[data-config="city"]').forEach((node) => { node.textContent = SITE_CONFIG.city; });
$$('[data-config="instagram"]').forEach((node) => { node.href = SITE_CONFIG.instagramUrl; });
$$('[data-whatsapp]').forEach((link) => {
  if (whatsappReady) {
    link.href = whatsappUrl(SITE_CONFIG.whatsappMessage);
    link.removeAttribute("aria-disabled");
    link.removeAttribute("title");
  } else {
    link.href = "#contato";
    link.setAttribute("aria-disabled", "true");
    link.title = "Adicione o telefone da empresa à configuração para ativar o WhatsApp.";
    link.addEventListener("click", (event) => {
      event.preventDefault();
      $("#form-feedback").textContent = "O WhatsApp será ativado assim que o telefone da empresa for configurado.";
      $("#contato").scrollIntoView({ behavior: "smooth" });
    });
  }
});

function updateScrollState() {
  header.classList.toggle("is-scrolled", window.scrollY > 28);
  $(".back-top").classList.toggle("is-visible", window.scrollY > 520);
}
window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

function closeMenu() {
  nav.classList.remove("is-open");
  header.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
  document.body.classList.remove("no-scroll");
}
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  nav.classList.toggle("is-open", isOpen);
  header.classList.toggle("menu-open", isOpen);
  document.body.classList.toggle("no-scroll", isOpen);
});
$$('a[href^="#"]', nav).forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });

$(".back-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const filterButtons = $$(".filter-button");
const projects = $$(".project");
filterButtons.forEach((button) => button.addEventListener("click", () => {
  const category = button.dataset.filter;
  filterButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
  projects.forEach((project) => {
    project.hidden = category !== "todos" && project.dataset.category !== category;
  });
  $("#portfolio-empty").hidden = projects.some((project) => !project.hidden);
}));

const lightbox = $(".lightbox");
const lightboxImage = $(".lightbox-image");
const lightboxCaption = $(".lightbox-caption");
let activeProject = 0;
let lightboxReturnFocus = null;
const visibleProjects = () => projects.filter((project) => !project.hidden);
function showProject(index) {
  const items = visibleProjects();
  if (!items.length) return;
  activeProject = (index + items.length) % items.length;
  const project = items[activeProject];
  const image = $("img", project);
  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = $("strong", project).textContent;
}
function openLightbox(project) {
  lightboxReturnFocus = document.activeElement;
  activeProject = visibleProjects().indexOf(project);
  showProject(activeProject);
  lightbox.hidden = false;
  document.body.classList.add("no-scroll");
  $(".lightbox-close").focus();
}
function closeLightbox() {
  lightbox.hidden = true;
  document.body.classList.remove("no-scroll");
  if (lightboxReturnFocus instanceof HTMLElement) lightboxReturnFocus.focus();
}
projects.forEach((project) => project.addEventListener("click", () => openLightbox(project)));
$(".lightbox-close").addEventListener("click", closeLightbox);
$(".lightbox-prev").addEventListener("click", () => showProject(activeProject - 1));
$(".lightbox-next").addEventListener("click", () => showProject(activeProject + 1));
lightbox.addEventListener("click", (event) => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showProject(activeProject - 1);
  if (event.key === "ArrowRight") showProject(activeProject + 1);
  if (event.key === "Tab") {
    const focusable = $$('button:not([disabled])', lightbox);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});

const contactForm = $("#contact-form");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const feedback = $("#form-feedback");
  if (!contactForm.reportValidity()) return;
  if (!whatsappReady) {
    feedback.textContent = "Seus dados não foram enviados. Configure o telefone da empresa para encaminhar a solicitação pelo WhatsApp.";
    return;
  }
  const fields = new FormData(contactForm);
  const message = [
    "Olá! Gostaria de solicitar um orçamento.",
    `Nome: ${fields.get("name")}`,
    `Telefone: ${fields.get("phone")}`,
    `Tipo de projeto: ${fields.get("projectType")}`,
    `Mensagem: ${fields.get("message")}`
  ].join("\n");
  feedback.textContent = "Abrindo o WhatsApp com os dados preenchidos…";
  window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
});

const revealElements = $$(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

$("#current-year").textContent = new Date().getFullYear();
