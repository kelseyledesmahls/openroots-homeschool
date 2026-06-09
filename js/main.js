// OpenRoots Homeschool Website - Main JS Logic
// Dynamic Resource Catalog, Client-Side Search, Filter Functions, and Interactive Features

// 1. Resource Database Catalog
const resourceCatalog = [
  {
    id: "mi-declaration",
    title: "Michigan Declaration of Intent Form",
    description: "Official declaration form to submit to the school district, fully compliant with Michigan homeschool law.",
    grade: "All Grades",
    subject: "Michigan-Compliant Homeschool Forms",
    format: "Editable Template",
    downloadUrl: "assets/sample.docx",
    tags: ["Michigan", "Forms", "Legal"]
  },
  {
    id: "mi-progress-tracker",
    title: "Michigan Progress Tracking Sheet",
    description: "Keep records of instruction subjects, dates, and progress to satisfy Michigan record-keeping recommendations legally.",
    grade: "All Grades",
    subject: "Michigan-Compliant Homeschool Forms",
    format: "PDF",
    downloadUrl: "assets/sample.pdf",
    tags: ["Michigan", "Forms", "Legal", "Weekly Planners"]
  },
  {
    id: "alphabet-handwriting",
    title: "Alphabet Handwriting Tracing Sheet",
    description: "Learn stroke order and practice tracing letters from A to Z with guides and friendly illustrations.",
    grade: "Kindergarten",
    subject: "Reading & Writing",
    format: "PDF",
    downloadUrl: "assets/sample.pdf",
    tags: ["Handwriting", "Alphabet", "Sight Words"]
  },
  {
    id: "sight-words",
    title: "Primary Sight Words Trace & Write",
    description: "Activity sheets for high-frequency vocabulary words. Perfect for early spelling and vocabulary acquisition.",
    grade: "Kindergarten",
    subject: "Reading & Writing",
    format: "PDF",
    downloadUrl: "assets/sample.pdf",
    tags: ["Handwriting", "Sight Words", "Copywork"]
  },
  {
    id: "primary-copywork",
    title: "Classic Literature Copywork Passages",
    description: "Short copywork passages from children's classics, structured for clean handwriting practice.",
    grade: "Elementary",
    subject: "Reading & Writing",
    format: "Google Doc",
    downloadUrl: "https://docs.google.com/document/d/1BXI2PexS958-3jZtXWf3pP5W4X_mock/copy",
    tags: ["Copywork", "Handwriting"]
  },
  {
    id: "math-addition-drills",
    title: "Addition & Subtraction Practice Sheets",
    description: "Timed or untimed practice sheets for basic single and double digit addition and subtraction.",
    grade: "Kindergarten",
    subject: "Math",
    format: "PDF",
    downloadUrl: "assets/sample.pdf",
    tags: ["Math Drills"]
  },
  {
    id: "math-multiplication",
    title: "Multiplication Table & Drills",
    description: "Visual grid for multiplication tables (1-12) and daily math drill sheets for speedy calculation.",
    grade: "Elementary",
    subject: "Math",
    format: "PDF",
    downloadUrl: "assets/sample.pdf",
    tags: ["Math Drills"]
  },
  {
    id: "nature-journal",
    title: "Science Nature Observation Sheet",
    description: "Guided worksheets for outdoor science observation: draw findings, record weather, temperature, and notes.",
    grade: "All Grades",
    subject: "Science",
    format: "PDF",
    downloadUrl: "assets/sample.pdf",
    tags: ["Science Observation Sheets"]
  },
  {
    id: "argentina-history",
    title: "Argentine History Mini-Unit (Bilingual)",
    description: "An introduction to Argentine history, including key revolutions and natural geography. Available in Spanish & English.",
    grade: "Middle School",
    subject: "Spanish / Bilingual",
    format: "PDF",
    downloadUrl: "assets/sample.pdf",
    tags: ["Argentine history mini-units", "Bilingual"]
  },
  {
    id: "bilingual-vocab",
    title: "Bilingual Vocabulary Flash Cards",
    description: "Printable cards with common household items, animals, and feelings labeled in English and Spanish.",
    grade: "Elementary",
    subject: "Spanish / Bilingual",
    format: "Editable Template",
    downloadUrl: "assets/sample.docx",
    tags: ["Bilingual vocabulary cards", "Spanish"]
  },
  {
    id: "spanish-reading",
    title: "Spanish Reading Passages & Exercises",
    description: "Short, engaging Spanish reading passages followed by simple comprehension questions for beginner learners.",
    grade: "Elementary",
    subject: "Spanish / Bilingual",
    format: "Google Doc",
    downloadUrl: "https://docs.google.com/document/d/1BXI2PexS958-3jZtXWf3pP5W4X_mock2/copy",
    tags: ["Spanish reading passages", "Bilingual"]
  },
  {
    id: "weekly-planner",
    title: "Weekly Homeschool Planner Checklist",
    description: "Track subjects, reading logs, and chore checklists. Keep your student organized and self-motivated.",
    grade: "All Grades",
    subject: "Life Skills",
    format: "Google Doc",
    downloadUrl: "https://docs.google.com/document/d/1BXI2PexS958-3jZtXWf3pP5W4X_mock3/copy",
    tags: ["Weekly Planners", "Chore Charts"]
  },
  {
    id: "chore-chart",
    title: "Daily Routine & Chore Tracker",
    description: "An editable chart to map out student morning and evening routines, hygiene tasks, and household responsibilities.",
    grade: "Kindergarten",
    subject: "Life Skills",
    format: "Editable Template",
    downloadUrl: "assets/sample.docx",
    tags: ["Chore Charts", "Weekly Planners"]
  },
  {
    id: "color-theory",
    title: "Color Theory & Drawing Exercises",
    description: "Learn primary/secondary colors, warm and cool tones, with basic sketching space for creative art study.",
    grade: "Elementary",
    subject: "Art & Music",
    format: "PDF",
    downloadUrl: "assets/sample.pdf",
    tags: ["Worksheets"]
  }
];

// 2. Mobile Navigation Toggle Logic
document.addEventListener("DOMContentLoaded", () => {
  setupMobileNav();
  setupFAQAccordion();
  setupDynamicCatalog();
  setupFormsValidation();
});

function setupMobileNav() {
  const toggleBtn = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  
  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener("click", () => {
      const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
      toggleBtn.setAttribute("aria-expanded", !isExpanded);
      navMenu.classList.toggle("open");
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (navMenu.classList.contains("open") && !navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
        toggleBtn.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("open");
      }
    });

    // Close menu when resizing screen above mobile breakpoint
    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024 && navMenu.classList.contains("open")) {
        toggleBtn.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("open");
      }
    });
  }
}

// 3. FAQ Accordion Logic
function setupFAQAccordion() {
  const triggers = document.querySelectorAll(".accordion-trigger");
  
  triggers.forEach(trigger => {
    trigger.addEventListener("click", () => {
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      const targetPanelId = trigger.getAttribute("aria-controls");
      const panel = document.getElementById(targetPanelId);
      
      // Close other accordion panels
      const parent = trigger.closest(".accordion");
      if (parent) {
        const siblingTriggers = parent.querySelectorAll(".accordion-trigger");
        siblingTriggers.forEach(sib => {
          if (sib !== trigger) {
            sib.setAttribute("aria-expanded", "false");
            const sibPanel = document.getElementById(sib.getAttribute("aria-controls"));
            if (sibPanel) sibPanel.style.display = "none";
          }
        });
      }
      
      // Toggle current panel
      trigger.setAttribute("aria-expanded", !isExpanded);
      if (panel) {
        panel.style.display = isExpanded ? "none" : "block";
      }
    });
  });
}

// 4. Dynamic Catalog Search & Filter
let activeGrade = "All";
let activeSubject = "All";
let searchQuery = "";

function setupDynamicCatalog() {
  const catalogGrid = document.getElementById("catalog-grid");
  if (!catalogGrid) return; // Not on a catalog page

  const searchInput = document.getElementById("search-input");
  const gradeBtns = document.querySelectorAll("[data-filter='grade']");
  const subjectBtns = document.querySelectorAll("[data-filter='subject']");
  
  // Detect special pages through page body tags/data attributes
  const pageType = document.body.dataset.pageType; // 'printables', 'spanish', 'library'
  
  // Set initial filters depending on which page we are on
  if (pageType === "printables") {
    // Only display printable worksheets
    activeGrade = "All";
    activeSubject = "All";
  } else if (pageType === "spanish") {
    activeSubject = "Spanish / Bilingual";
  } else if (pageType === "library") {
    const storedGrade = localStorage.getItem("filter_grade");
    if (storedGrade) {
      activeGrade = storedGrade;
      localStorage.removeItem("filter_grade");
      // Update active classes on buttons
      gradeBtns.forEach(btn => {
        if (btn.dataset.value === activeGrade) {
          btn.classList.add("active");
        } else {
          btn.classList.remove("active");
        }
      });
    }
  }

  // Bind Search Listeners
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderCatalog();
    });
  }

  // Bind Grade Filter Buttons
  gradeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      gradeBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeGrade = btn.dataset.value;
      renderCatalog();
    });
  });

  // Bind Subject Filter Buttons
  subjectBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      subjectBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeSubject = btn.dataset.value;
      renderCatalog();
    });
  });

  // Initial Render
  renderCatalog();
}

function renderCatalog() {
  const catalogGrid = document.getElementById("catalog-grid");
  const announcer = document.getElementById("catalog-announcer");
  const pageType = document.body.dataset.pageType;
  
  if (!catalogGrid) return;
  
  // Filter resources
  let filtered = resourceCatalog.filter(res => {
    // 1. Filter by Page Type constraints
    if (pageType === "printables") {
      // Exclude Michigan legal forms, focus on worksheets/drills
      if (res.subject === "Michigan-Compliant Homeschool Forms") return false;
      // Exclude purely digital guides if any (make sure printable tags match)
      const isPrintable = res.format === "PDF" || res.tags.includes("Handwriting") || res.tags.includes("Worksheets") || res.tags.includes("Weekly Planners") || res.tags.includes("Chore Charts") || res.tags.includes("Math Drills") || res.tags.includes("Science Observation Sheets");
      if (!isPrintable) return false;
    } else if (pageType === "spanish") {
      // Must have Spanish / Bilingual subject or Spanish tags
      const isSpanish = res.subject === "Spanish / Bilingual" || res.tags.some(tag => tag.toLowerCase().includes("spanish") || tag.toLowerCase().includes("bilingual") || tag.toLowerCase().includes("argentine"));
      if (!isSpanish) return false;
    }

    // 2. Grade Filter
    if (activeGrade !== "All") {
      if (res.grade !== activeGrade && res.grade !== "All Grades") return false;
    }
    
    // 3. Subject Filter (if page is library)
    if (pageType === "library" && activeSubject !== "All") {
      if (res.subject !== activeSubject) return false;
    }

    // 4. Text Search Matcher
    if (searchQuery) {
      const titleMatch = res.title.toLowerCase().includes(searchQuery);
      const descMatch = res.description.toLowerCase().includes(searchQuery);
      const tagMatch = res.tags.some(tag => tag.toLowerCase().includes(searchQuery));
      if (!titleMatch && !descMatch && !tagMatch) return false;
    }

    return true;
  });

  // Clear Grid
  catalogGrid.innerHTML = "";

  // Render cards
  if (filtered.length === 0) {
    catalogGrid.innerHTML = `
      <div class="no-results" style="grid-column: 1 / -1;">
        <div class="no-results-icon" aria-hidden="true">🔍</div>
        <h3>No resources found</h3>
        <p>Try adjusting your search terms or filters to find what you need.</p>
      </div>
    `;
    if (announcer) announcer.textContent = "Zero resources found. Try adjusting your search query.";
  } else {
    filtered.forEach(res => {
      const card = document.createElement("article");
      card.className = "card resource-card";
      
      // Determine format badge look
      let formatClass = "badge-format";
      let actionLabel = "Download PDF";
      let isDocLink = false;
      
      if (res.format === "Google Doc") {
        actionLabel = "View on Google Docs";
        isDocLink = true;
      } else if (res.format === "Editable Template") {
        actionLabel = "Download Word Template";
      }

      const tagsHtml = res.tags.map(t => `<span class="tag-label">${t}</span>`).join("");

      card.innerHTML = `
        <div>
          <div class="resource-meta">
            <span class="badge badge-grade">${res.grade}</span>
            <span class="badge badge-format">${res.format}</span>
            <span class="badge badge-subject">${res.subject.split(" ")[0]}</span>
          </div>
          <h3 class="card-title">${res.title}</h3>
          <p class="card-desc">${res.description}</p>
        </div>
        <div>
          <div class="resource-tags" aria-label="Tags">
            ${tagsHtml}
          </div>
          <div class="resource-actions" style="margin-top: 20px;">
            ${
              isDocLink 
              ? `<a href="${res.downloadUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">${actionLabel}</a>
                 <a href="${res.downloadUrl.replace('/copy', '')}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm" style="padding: 6px 12px; font-size: 0.8rem;">Preview Document</a>`
              : `<a href="${res.downloadUrl}" download class="btn btn-primary btn-sm">${actionLabel}</a>`
            }
          </div>
        </div>
      `;
      catalogGrid.appendChild(card);
    });

    if (announcer) announcer.textContent = `Showing ${filtered.length} resources.`;
  }
}

// 5. Client-Side Forms Validation
function setupFormsValidation() {
  const contactForm = document.getElementById("contact-form");
  const requestForm = document.getElementById("request-form");
  
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (validateForm(contactForm)) {
        showFormAlert(contactForm, "Thank you! Your message has been sent successfully. We will get back to you soon.", "success");
        contactForm.reset();
      } else {
        showFormAlert(contactForm, "Please correct the errors in the highlighted fields.", "error");
      }
    });
  }

  if (requestForm) {
    requestForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (validateForm(requestForm)) {
        showFormAlert(requestForm, "Thank you! Your resource request has been submitted. We love getting ideas from parents!", "success");
        requestForm.reset();
      } else {
        showFormAlert(requestForm, "Please fill in all required fields correctly.", "error");
      }
    });
  }
}

function validateForm(form) {
  let isValid = true;
  const inputs = form.querySelectorAll("[required]");
  
  inputs.forEach(input => {
    const errorContainerId = `${input.id}-error`;
    let errorContainer = document.getElementById(errorContainerId);
    
    // Clear previous state
    input.classList.remove("invalid");
    if (errorContainer) errorContainer.remove();

    if (!input.value.trim()) {
      isValid = false;
      input.classList.add("invalid");
      input.setAttribute("aria-invalid", "true");
      
      // Inject error feedback text for screen readers and visible UI
      errorContainer = document.createElement("div");
      errorContainer.id = errorContainerId;
      errorContainer.className = "form-error";
      errorContainer.textContent = "This field is required.";
      input.after(errorContainer);
    } else if (input.type === "email" && !validateEmail(input.value)) {
      isValid = false;
      input.classList.add("invalid");
      input.setAttribute("aria-invalid", "true");
      
      errorContainer = document.createElement("div");
      errorContainer.id = errorContainerId;
      errorContainer.className = "form-error";
      errorContainer.textContent = "Please enter a valid email address.";
      input.after(errorContainer);
    } else {
      input.setAttribute("aria-invalid", "false");
    }
  });

  return isValid;
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

function showFormAlert(form, message, type) {
  const containerId = `${form.id}-alert`;
  let alert = document.getElementById(containerId);
  
  if (alert) alert.remove();
  
  alert = document.createElement("div");
  alert.id = containerId;
  alert.className = `alert alert-${type}`;
  alert.setAttribute("role", "alert");
  alert.innerHTML = `
    <span class="alert-icon" aria-hidden="true">${type === "success" ? "✅" : "⚠️"}</span>
    <span class="alert-text">${message}</span>
  `;
  
  form.prepend(alert);
  
  // Scroll alert into view
  alert.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
