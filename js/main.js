/* =========================================================
   ESHMAL ZAHID — SIMPLE BEGINNER-FRIENDLY JAVASCRIPT
   Uses: getElementById, querySelectorAll, addEventListener,
   if/else checks, simple for loops, style.display & classList.
   ========================================================= */

/* ---------------------------------------------------------
   1. MOBILE MENU TOGGLE
   Opens and closes the navigation menu on small screens
   --------------------------------------------------------- */
var menuToggle = document.getElementById("menuToggle");
var primaryNav = document.getElementById("primaryNav");
var navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", function () {
  primaryNav.classList.toggle("open");
  var isOpen = primaryNav.classList.contains("open");
  menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
});

// Close mobile menu after clicking any navigation link
for (var i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    primaryNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
}

/* ---------------------------------------------------------
   2. ACTIVE SECTION HIGHLIGHT ON SCROLL
   Highlights the current section link inside the top navbar
   --------------------------------------------------------- */
var pageSections = document.querySelectorAll("main section");

function updateActiveNav() {
  var currentId = "home";
  var scrollPosition = window.scrollY + 130;

  for (var i = 0; i < pageSections.length; i++) {
    if (pageSections[i].offsetTop <= scrollPosition) {
      currentId = pageSections[i].getAttribute("id");
    }
  }

  for (var j = 0; j < navLinks.length; j++) {
    var linkHref = navLinks[j].getAttribute("href");
    if (linkHref === "#" + currentId) {
      navLinks[j].classList.add("active");
    } else {
      navLinks[j].classList.remove("active");
    }
  }
}

window.addEventListener("scroll", updateActiveNav);

/* ---------------------------------------------------------
   3. BACK TO TOP BUTTON
   Smoothly scrolls back to the top of the page
   --------------------------------------------------------- */
var backToTopBtn = document.getElementById("backToTop");

backToTopBtn.addEventListener("click", function (event) {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ---------------------------------------------------------
   4. IMAGE ERROR HANDLING
   Shows a clean placeholder box if any image fails to load
   --------------------------------------------------------- */
var allImages = document.querySelectorAll("img");

function handleImageError() {
  var altLabel = this.getAttribute("alt") || "Image preview unavailable";
  var fallback = document.createElement("div");
  fallback.className = "img-fallback-box";
  fallback.textContent = altLabel;

  if (this.parentNode) {
    this.style.display = "none";
    this.parentNode.appendChild(fallback);
  }
}

for (var imgIndex = 0; imgIndex < allImages.length; imgIndex++) {
  allImages[imgIndex].addEventListener("error", handleImageError);
}

/* ---------------------------------------------------------
   5. PROJECT CATEGORY FILTER & RESET
   Shows matching project cards and updates the count message
   --------------------------------------------------------- */
var filterButtons = document.querySelectorAll(".filter-btn");
var projectCards = document.querySelectorAll(".project-card");
var resetFilterBtn = document.getElementById("resetFilterBtn");
var filterStatus = document.getElementById("filterStatus");
var emptyState = document.getElementById("emptyState");

function applyProjectFilter(selectedCategory) {
  var visibleCount = 0;

  for (var i = 0; i < projectCards.length; i++) {
    var cardCategory = projectCards[i].getAttribute("data-category");

    if (selectedCategory === "all" || cardCategory === selectedCategory) {
      projectCards[i].style.display = "flex";
      visibleCount = visibleCount + 1;
    } else {
      projectCards[i].style.display = "none";
    }
  }

  for (var j = 0; j < filterButtons.length; j++) {
    if (filterButtons[j].getAttribute("data-filter") === selectedCategory) {
      filterButtons[j].classList.add("active");
    } else {
      filterButtons[j].classList.remove("active");
    }
  }

  filterStatus.textContent = "Showing " + visibleCount + " of " + projectCards.length + " projects";

  if (visibleCount === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
  }
}

for (var f = 0; f < filterButtons.length; f++) {
  filterButtons[f].addEventListener("click", function () {
    applyProjectFilter(this.getAttribute("data-filter"));
  });
}

resetFilterBtn.addEventListener("click", function () {
  applyProjectFilter("all");
});

/* ---------------------------------------------------------
   5B. HERO SHOWCASE CLICKABLE PROJECT CARDS
   Scrolls smoothly to #projects and highlights the clicked project
   --------------------------------------------------------- */
var miniProjectCards = document.querySelectorAll(".mini-project-card");
var miniRepoLinks = document.querySelectorAll(".mini-repo-link");

function focusProjectCard(cardId) {
  // Show all cards first so the target card is always visible
  applyProjectFilter("all");

  var projectsSection = document.getElementById("projects");
  var targetCard = document.getElementById(cardId);

  if (targetCard) {
    // Remove highlight from all project cards first
    for (var i = 0; i < projectCards.length; i++) {
      projectCards[i].classList.remove("highlight-card");
    }

    targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
    targetCard.classList.add("highlight-card");

    // Remove the highlight ring gently after 3 seconds
    setTimeout(function () {
      targetCard.classList.remove("highlight-card");
    }, 3000);
  } else if (projectsSection) {
    projectsSection.scrollIntoView({ behavior: "smooth" });
  }
}

for (var h = 0; h < miniProjectCards.length; h++) {
  miniProjectCards[h].addEventListener("click", function () {
    focusProjectCard(this.getAttribute("data-target"));
  });

  miniProjectCards[h].addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      focusProjectCard(this.getAttribute("data-target"));
    }
  });
}

// Stop card scroll click when user clicks the small GitHub button directly
for (var g = 0; g < miniRepoLinks.length; g++) {
  miniRepoLinks[g].addEventListener("click", function (event) {
    event.stopPropagation();
  });
}

/* ---------------------------------------------------------
   6. PROJECT CASE STUDY DATA
   Exact verified local screenshot paths and GitHub links
   --------------------------------------------------------- */
var projectData = {
  glamhub: {
    title: "Glam Hub",
    category: "UI Prototype",
    repo: "https://github.com/CodeByEZ/beauty-web-structure",
    problem: "Design a welcoming multi-page beauty studio website where visitors can quickly browse services, read about the studio, and reach the contact form.",
    tools: "HTML5, CSS3, Bootstrap 5",
    features: [
      "Consistent pill navigation across Home, About Us, and Contact pages.",
      "Soft pink–purple hero banner with a left-hand service category sidebar.",
      "Responsive service cards for Aesthetic Makeup, Hydra Skincare, and Hair Styling.",
      "Clean About studio story and centered Get In Touch form layout."
    ],
    challenges: "Maintaining matching spacing, balanced card heights, and consistent button alignment across three separate HTML pages.",
    limitations: "Front-end UI structure only — appointment booking and form submissions are not connected to a backend database.",
    images: [
      "./screenshots/project-1-home-top.jpg",
      "./screenshots/project-1-home-cards.jpg",
      "./screenshots/project-1-about.jpg",
      "./screenshots/project-1-contact.png"
    ],
    captions: [
      "Home Page (Top): Glow & Glam Studio banner, navigation, and category sidebar.",
      "Home Page (Cards): Responsive service cards with Details buttons.",
      "About Us Page: Studio introduction, salon photo, and Book Appointment button.",
      "Contact Page: Centered Get In Touch form with labeled fields."
    ]
  },

  antigravity: {
    title: "The Chronicles of Antigravity",
    category: "3D Reader",
    repo: "https://github.com/CodeByEZ/antigravity-3d-book-showcase",
    problem: "Build an editorial e-book showcase that feels tactile and engaging instead of a plain file download list.",
    tools: "HTML5, Tailwind CSS, PDF.js, IndexedDB",
    features: [
      "3D angled hardcover mockup with Read 3D Flipbook and Download PDF actions.",
      "About the Book section highlighting design and storage concepts with a quote card.",
      "Card-based Reviews section and clean Inquire & Contact form.",
      "Modal Admin Authentication popup for exploring dashboard entry flow."
    ],
    challenges: "Pairing CSS 3D perspective styling cleanly with browser-based IndexedDB storage for book files.",
    limitations: "Download counts and review cards represent sample starter content, and the admin popup is a client-side demo flow (admin / admin123) rather than server-side authentication.",
    images: [
      "./screenshots/project-2-antigravity-hero.jpg",
      "./screenshots/project-2-antigravity-about.jpg",
      "./screenshots/project-2-antigravity-reviews.png",
      "./screenshots/project-2-antigravity-contact.png",
      "./screenshots/project-2-antigravity-admin.png"
    ],
    captions: [
      "Hero Stage: Antigravity Press header, book details, CTAs, and 3D cover.",
      "About the Book: Key concept highlights alongside a dark editorial quote card.",
      "Reviews Section: Sample reader review cards showing typography hierarchy.",
      "Contact Section: Clean inquiry form with uppercase field labels.",
      "Admin Modal: Client-side demo login dialog."
    ]
  },

  unipulse: {
    title: "UniPulse OS",
    category: "Academic Hub",
    repo: "https://github.com/CodeByEZ/UNIPULSE-OS-PROJECT-REPO",
    problem: "Organize Computer Science assignments, weekly plans, and exam readiness across Quizzes, Midterms, and Finals in one focused interface.",
    tools: "HTML5, CSS3, Vanilla JavaScript, localStorage",
    features: [
      "Command Center header showing urgent deadlines, open tasks, and exam readiness.",
      "Light/Dark mode toggle and Add New Coursework or Exam input form.",
      "Dedicated filter tabs for All Exams, Quizzes, Mids, and Finals.",
      "Interactive syllabus checkpoint pills that update progress percentages and persist in localStorage."
    ],
    challenges: "Updating readiness progress bars accurately each time a student toggles a syllabus topic pill.",
    limitations: "All task data is stored locally inside browser localStorage on the current device with seeded starter courses and no cloud sync.",
    images: [
      "./screenshots/project-3-unipulse-hero.jpg",
      "./screenshots/project-3-unipulse-exams.png",
      "./screenshots/project-3-unipulse-quizzes.png",
      "./screenshots/project-3-unipulse-mids.png",
      "./screenshots/project-3-unipulse-finals.png"
    ],
    captions: [
      "Command Center Hero: KPI summary chips, theme toggle, tabs, and add-task form.",
      "All Exams View: Unified checklist of Quiz, Midterm, and Final cards.",
      "Quizzes View: Threat Modeling & Crypto Quiz progress at 50% Ready.",
      "Mids View: CPU Scheduling & Deadlocks Midterm checklist progress.",
      "Finals View: Recurrence & Graph Algorithms Final checklist at 25% Ready."
    ]
  }
};

/* ---------------------------------------------------------
   7. CASE STUDY MODAL & SCREENSHOT GALLERY
   Opens the selected project popup and switches screenshots
   --------------------------------------------------------- */
var studyModal = document.getElementById("studyModal");
var closeStudyBtn = document.getElementById("closeStudyBtn");
var closeStudyFooterBtn = document.getElementById("closeStudyFooterBtn");
var openModalButtons = document.querySelectorAll(".open-modal-btn");

var modalCategory = document.getElementById("modalCategory");
var modalTitle = document.getElementById("modalTitle");
var modalImage = document.getElementById("modalImage");
var modalCaption = document.getElementById("modalCaption");
var imgCounter = document.getElementById("imgCounter");
var modalThumbs = document.getElementById("modalThumbs");
var prevImgBtn = document.getElementById("prevImgBtn");
var nextImgBtn = document.getElementById("nextImgBtn");

var modalProblem = document.getElementById("modalProblem");
var modalTools = document.getElementById("modalTools");
var modalFeatures = document.getElementById("modalFeatures");
var modalChallenges = document.getElementById("modalChallenges");
var modalLimitations = document.getElementById("modalLimitations");
var modalRepoLink = document.getElementById("modalRepoLink");

var activeProject = null;
var slideIndex = 0;

function renderSlide(index) {
  if (activeProject === null) return;

  var total = activeProject.images.length;
  if (index < 0) {
    slideIndex = total - 1;
  } else if (index >= total) {
    slideIndex = 0;
  } else {
    slideIndex = index;
  }

  modalImage.style.display = "block";
  modalImage.src = activeProject.images[slideIndex];
  modalImage.alt = activeProject.title + " — " + activeProject.captions[slideIndex];
  modalCaption.textContent = activeProject.captions[slideIndex];
  imgCounter.textContent = (slideIndex + 1) + " / " + total;

  var thumbBtns = modalThumbs.querySelectorAll(".thumb-item");
  for (var t = 0; t < thumbBtns.length; t++) {
    if (t === slideIndex) {
      thumbBtns[t].classList.add("active");
    } else {
      thumbBtns[t].classList.remove("active");
    }
  }
}

function openCaseStudy(projectKey) {
  activeProject = projectData[projectKey];
  if (!activeProject) return;

  modalCategory.textContent = activeProject.category;
  modalTitle.textContent = activeProject.title;
  modalProblem.textContent = activeProject.problem;
  modalTools.textContent = activeProject.tools;
  modalChallenges.textContent = activeProject.challenges;
  modalLimitations.textContent = activeProject.limitations;
  modalRepoLink.href = activeProject.repo;

  // Populate key features list
  modalFeatures.innerHTML = "";
  for (var i = 0; i < activeProject.features.length; i++) {
    var li = document.createElement("li");
    li.textContent = activeProject.features[i];
    modalFeatures.appendChild(li);
  }

  // Build clickable thumbnail strip
  modalThumbs.innerHTML = "";
  for (var k = 0; k < activeProject.images.length; k++) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "thumb-item";
    btn.setAttribute("data-slide", k);

    var thumbImg = document.createElement("img");
    thumbImg.src = activeProject.images[k];
    thumbImg.alt = activeProject.title + " thumbnail " + (k + 1);
    thumbImg.addEventListener("error", handleImageError);

    btn.appendChild(thumbImg);
    btn.addEventListener("click", function () {
      var targetSlide = Number(this.getAttribute("data-slide"));
      renderSlide(targetSlide);
    });
    modalThumbs.appendChild(btn);
  }

  renderSlide(0);
  studyModal.style.display = "block";
  document.body.classList.add("modal-open");
}

function closeCaseStudy() {
  studyModal.style.display = "none";
  document.body.classList.remove("modal-open");
}

for (var m = 0; m < openModalButtons.length; m++) {
  openModalButtons[m].addEventListener("click", function () {
    openCaseStudy(this.getAttribute("data-project"));
  });
}

prevImgBtn.addEventListener("click", function () {
  renderSlide(slideIndex - 1);
});

nextImgBtn.addEventListener("click", function () {
  renderSlide(slideIndex + 1);
});

closeStudyBtn.addEventListener("click", closeCaseStudy);
closeStudyFooterBtn.addEventListener("click", closeCaseStudy);

studyModal.addEventListener("click", function (event) {
  if (event.target === studyModal) {
    closeCaseStudy();
  }
});

/* ---------------------------------------------------------
   8. CV ZOOM LIGHTBOX MODAL
   Allows zooming in, zooming out, and resetting the CV image
   --------------------------------------------------------- */
var cvModal = document.getElementById("cvModal");
var cvPreviewCard = document.getElementById("cvPreviewCard");
var openCvBtn = document.getElementById("openCvBtn");
var closeCvBtn = document.getElementById("closeCvBtn");
var zoomCvImg = document.getElementById("zoomCvImg");
var zoomInBtn = document.getElementById("zoomInBtn");
var zoomOutBtn = document.getElementById("zoomOutBtn");
var zoomResetBtn = document.getElementById("zoomResetBtn");

var zoomPercent = 100;

function applyCvZoom() {
  zoomCvImg.style.width = zoomPercent + "%";
  zoomResetBtn.textContent = zoomPercent + "%";
}

function openCvModal() {
  zoomPercent = 100;
  applyCvZoom();
  cvModal.style.display = "block";
  document.body.classList.add("modal-open");
}

function closeCvModal() {
  cvModal.style.display = "none";
  document.body.classList.remove("modal-open");
}

cvPreviewCard.addEventListener("click", openCvModal);
cvPreviewCard.addEventListener("keydown", function (event) {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openCvModal();
  }
});
openCvBtn.addEventListener("click", openCvModal);
closeCvBtn.addEventListener("click", closeCvModal);

zoomInBtn.addEventListener("click", function () {
  if (zoomPercent < 225) {
    zoomPercent = zoomPercent + 25;
    applyCvZoom();
  }
});

zoomOutBtn.addEventListener("click", function () {
  if (zoomPercent > 75) {
    zoomPercent = zoomPercent - 25;
    applyCvZoom();
  }
});

zoomResetBtn.addEventListener("click", function () {
  zoomPercent = 100;
  applyCvZoom();
});

cvModal.addEventListener("click", function (event) {
  if (event.target === cvModal) {
    closeCvModal();
  }
});

// Close open modals with Escape key and switch slides with arrow keys
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    if (studyModal.style.display === "block") {
      closeCaseStudy();
    } else if (cvModal.style.display === "block") {
      closeCvModal();
    }
  } else if (studyModal.style.display === "block") {
    if (event.key === "ArrowLeft") {
      renderSlide(slideIndex - 1);
    } else if (event.key === "ArrowRight") {
      renderSlide(slideIndex + 1);
    }
  }
});

/* ---------------------------------------------------------
   9. CONTACT FORM VALIDATION (WITH FORMSUBMIT)
   Checks fields with basic if/else before submitting
   --------------------------------------------------------- */
var contactForm = document.getElementById("contactForm");
var userName = document.getElementById("userName");
var userEmail = document.getElementById("userEmail");
var userSubject = document.getElementById("userSubject");
var userMessage = document.getElementById("userMessage");

var nameError = document.getElementById("nameError");
var emailError = document.getElementById("emailError");
var subjectError = document.getElementById("subjectError");
var messageError = document.getElementById("messageError");
var formNotice = document.getElementById("formNotice");

contactForm.addEventListener("submit", function (event) {
  nameError.textContent = "";
  emailError.textContent = "";
  subjectError.textContent = "";
  messageError.textContent = "";
  formNotice.style.display = "none";

  var isValid = true;
  var nameVal = userName.value.trim();
  var emailVal = userEmail.value.trim();
  var subjectVal = userSubject.value.trim();
  var messageVal = userMessage.value.trim();

  if (nameVal === "") {
    nameError.textContent = "Please enter your name.";
    isValid = false;
  }

  if (emailVal === "" || emailVal.indexOf("@") === -1 || emailVal.indexOf(".") === -1) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  }

  if (subjectVal === "") {
    subjectError.textContent = "Please enter a subject.";
    isValid = false;
  }

  if (messageVal.length < 10) {
    messageError.textContent = "Please write at least 10 characters.";
    isValid = false;
  }

  if (!isValid) {
    event.preventDefault();
    formNotice.style.display = "block";
    formNotice.textContent = "Please fix the highlighted fields before sending your message.";
  } else {
    formNotice.style.display = "block";
    formNotice.textContent = "Sending your message via FormSubmit...";
  }
});
