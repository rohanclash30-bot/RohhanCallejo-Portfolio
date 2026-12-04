const contentPanel = document.getElementById("contentPanel");
const pageTitle = document.getElementById("pageTitle");
const pageEyebrow = document.getElementById("pageEyebrow");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

const projects = [
  {
    title: "FITZONE",
    category: "Web Development",
    description: "A gym website showcasing FITZONE's training programs, facilities, and membership information.",
    technologies: ["Web Design", "Fitness"],
    thumbnail: "assets/images/fitzone-preview.jpeg",
    thumbnailAlt: "Screenshot of the FITZONE website homepage",
    demo: "https://fitzone-jet.vercel.app/",
    demoLabel: "Visit Website",
    details: "FITZONE is a multi-section gym website designed to introduce a fitness brand and help visitors explore its programs and facilities. It presents training options such as muscle building, cardio, functional training, and beginner workouts; highlights training spaces and equipment; and includes trainer profiles, membership tiers, fitness articles, FAQs, and calls to action for visitors to explore joining or contact the gym. Trainer profiles, membership prices, and testimonial text are labeled as sample content on the site, so they should not be read as verified information about a real gym."
  },
  {
    title: "REBADULLA",
    category: "Web Development",
    description: "An animal care and veterinary clinic website presenting clinic information, services, pet care, and appointment requests.",
    technologies: ["Animal Care", "Veterinary Clinic"],
    thumbnail: "assets/images/rebadulla-preview.png",
    thumbnailAlt: "Screenshot of the REBADULLA animal care clinic homepage",
    demo: "https://rebadulla.vercel.app/#home",
    demoLabel: "Visit Website",
    details: "REBADULLA is a multi-section animal care and veterinary clinic website that introduces the clinic and its approach to compassionate pet care. Visitors can explore service categories such as consultations, vaccinations, deworming, grooming, dental care, laboratory examinations, surgery, and emergency assistance, as well as veterinarian profiles, a pet-care guide, gallery, FAQs, and contact information. Its appointment form is a request only, not a confirmed booking; service availability is subject to the clinic. Some profile, contact, and testimonial content is labeled as sample information."
  }
];

const sectionNames = {
  overview: ["Dashboard", "Overview"],
  about: ["Profile", "About Me"],
  skills: ["Expertise", "Skills & Technologies"],
  projects: ["Portfolio", "Projects"],
  experience: ["Career", "Experience"],
  education: ["Academic", "Education"],
  certifications: ["Credentials", "Certifications"],
  achievements: ["Highlights", "Achievements"],
  contact: ["Get in Touch", "Contact"]
};

function projectTags(project) {
  return project.technologies.map(item => `<span class="tech-tag">${item}</span>`).join("");
}

function projectThumbnail(project, extraClass = "") {
  const image = project.thumbnail
    ? `<img class="project-thumbnail-image" src="${project.thumbnail}" alt="${project.thumbnailAlt}" loading="lazy">`
    : "";
  return `<div class="project-thumb ${image ? "has-image" : ""} ${extraClass}">${image}</div>`;
}

function overviewTemplate() {
  return `
    <div class="overview-grid">
      <section class="card profile-card" aria-label="Profile summary">
        <img class="avatar" src="assets/images/rohhan-callejo.png" alt="Rohhan Wilbur Callejo">
        <div class="profile-copy">
          <h2>Rohhan Wilbur Callejo</h2>
          <p class="profile-role">IT Student | Learning Web Development</p>
          <p class="profile-intro">I'm learning to build basic websites and applications. I use each project as a chance to practice and improve.</p>
          <div class="profile-actions">
            <a class="button primary" href="assets/resume/Rohhan-Callejo-Resume.txt" download>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 9h-4V3H9v6H5l7 7 7-7ZM5 18v2h14v-2H5Z"/></svg>
              Download Resume
            </a>
            <button class="button" type="button" data-section="contact">Contact Me</button>
          </div>
        </div>
      </section>

      <section class="card stats-card" aria-label="Student portfolio highlights">
        <div class="stat"><strong>Student</strong><span>Information Technology</span></div>
        <div class="stat"><strong>2</strong><span>Web Projects</span></div>
        <div class="stat"><strong>Learning</strong><span>Web & App Development</span></div>
        <div class="stat"><strong>6</strong><span>Certificates & Training</span></div>
      </section>

      <section class="card skills-preview" aria-label="Technical skills preview">
        <div class="section-heading">
          <h3>What I'm Learning</h3>
          <button class="text-button" type="button" data-section="skills">View all</button>
        </div>
        <div class="skill-preview-grid">
          <div class="skill-preview"><strong>Programming</strong><span>Java, Python, JavaScript, PHP</span></div>
          <div class="skill-preview"><strong>Web Basics</strong><span>HTML, CSS, responsive pages</span></div>
          <div class="skill-preview"><strong>Applications</strong><span>Basic app development</span></div>
          <div class="skill-preview"><strong>Databases</strong><span>MySQL, Firebase</span></div>
          <div class="skill-preview"><strong>Tools</strong><span>VS Code, Git, Figma, Postman</span></div>
        </div>
      </section>

      <section class="card quick-info" aria-label="Additional dashboard information">
        <button class="quick-item" type="button" data-section="experience"><span>Experience</span><strong>Learning & practice</strong></button>
        <button class="quick-item" type="button" data-section="education"><span>Education</span><strong>Academic background</strong></button>
        <button class="quick-item" type="button" data-section="certifications"><span>Credentials</span><strong>Certifications</strong></button>
        <button class="quick-item" type="button" data-section="contact"><span>Contact</span><strong>Let's connect</strong></button>
      </section>

      <section class="card projects-preview" aria-label="Featured projects">
        <div class="section-heading">
          <h3>Featured Projects</h3>
          <button class="text-button" type="button" data-section="projects">View all</button>
        </div>
        <div class="project-preview-grid ${projects.length === 1 ? "single-project" : "two-projects"}">
          ${projects.slice(0, 4).map((project, index) => `
            <article class="project-mini" data-project="${index}" tabindex="0" role="button" aria-label="View details for ${project.title}">
              ${projectThumbnail(project)}
              <div class="project-mini-copy">
                <h4>${project.title}</h4>
                <p>${project.description}</p>
                <div class="tech-row">${projectTags(project)}</div>
              </div>
            </article>
          `).join("")}
        </div>
      </section>
    </div>
  `;
}

function aboutTemplate() {
  return `
    <div class="inner-section">
      <div class="card page-card">
        <div class="content-header"><div><h2>About Me</h2><p>What I'm learning and working toward</p></div></div>
        <div class="about-grid">
          <section class="about-copy">
            <p>I'm Rohhan Wilbur Callejo, an Information Technology student at Saint Anthony's College in Antique, Philippines. I'm learning to build basic websites and applications and still growing my skills through practice.</p>
            <p>Right now, I'm focusing on the fundamentals: making simple pages, adding straightforward interactions, and learning how applications work. I try to stay open to feedback and improve one project at a time.</p>
          </section>
          <section>
            <div class="info-block"><h3>What I'm Working Toward</h3><ul class="check-list"><li>Build a stronger foundation in web and app development.</li><li>Practice by making small, useful projects.</li><li>Learn from feedback and keep improving.</li></ul></div>
            <div class="info-block" style="margin-top:12px"><h3>How I Like to Learn</h3><ul class="check-list"><li>Stay curious and ask questions.</li><li>Try things out and learn from mistakes.</li><li>Take projects one step at a time.</li></ul></div>
          </section>
        </div>
      </div>
    </div>`;
}

function skillsTemplate() {
  const categories = [
    ["Programming", ["Java", "Python", "JavaScript", "PHP"]],
    ["Web Basics", ["HTML5", "CSS3", "Responsive Web Design"]],
    ["Applications & Databases", ["Basic Application Development", "REST API Fundamentals", "MySQL", "Firebase"]],
    ["Tools I've Used", ["Visual Studio Code", "Git", "GitHub", "Figma", "XAMPP", "Postman"]]
  ];
  return `
    <div class="inner-section">
      <div class="card page-card">
        <div class="content-header"><div><h2>Skills & Technologies</h2><p>Tools and topics I'm learning and practicing</p></div></div>
        <div class="skill-category-grid">
          ${categories.map(([title, skills]) => `
            <section class="card skill-category">
              <h3>${title}</h3>
              <div class="skill-tags">${skills.map(skill => `<span class="skill-chip">${skill}</span>`).join("")}</div>
            </section>
          `).join("")}
        </div>
      </div>
    </div>`;
}

function projectsTemplate(filter = "All Projects") {
  const filters = ["All Projects", "Web Development"];
  const visible = filter === "All Projects" ? projects : projects.filter(project => project.category === filter);
  return `
    <div class="inner-section">
      <div class="card page-card">
        <div class="content-header">
          <div><h2>Projects</h2><p>My web projects</p></div>
          <div class="filter-bar" role="group" aria-label="Project filters">
            ${filters.map(item => `<button class="filter-button ${item === filter ? "active" : ""}" type="button" data-filter="${item}">${item}</button>`).join("")}
          </div>
        </div>
        <div class="project-gallery ${visible.length === 1 ? "single-project" : visible.length === 2 ? "two-projects" : ""}">
          ${visible.map(project => {
            const index = projects.indexOf(project);
            return `
              <article class="card project-card ${visible.length === 1 ? "featured-project" : visible.length === 2 ? "two-projects" : ""}">
                ${projectThumbnail(project)}
                <div class="project-card-body">
                  <h3>${project.title}</h3>
                  <p>${project.description}</p>
                  <div class="tech-row">${projectTags(project)}</div>
                  <div class="project-card-actions">
                    <button class="text-button" type="button" data-project="${index}">View Details</button>
                    <div class="link-row">
                      ${project.github ? `<a class="project-link" href="${project.github}" target="_blank" rel="noopener">GitHub</a>` : ""}
                      <a class="project-link" href="${project.demo}" ${project.demo === "#" ? 'aria-label="Live demo placeholder"' : 'target="_blank" rel="noopener"'}>${project.demoLabel || "Live Demo"}</a>
                    </div>
                  </div>
                </div>
              </article>`;
          }).join("")}
        </div>
      </div>
    </div>`;
}

function experienceTemplate() {
  return `
    <div class="inner-section">
      <div class="card page-card">
        <div class="content-header"><div><h2>Learning & Practice</h2><p>My experience as an IT student</p></div></div>
        <div class="timeline">
          <article class="card timeline-item"><div class="timeline-meta"><div><h3>Basic Web & App Development</h3><span>Student projects and practice</span></div><span>Currently learning</span></div><p>I'm learning to make basic websites and applications. My experience so far comes from studying and hands-on practice, not from a professional IT job.</p><div class="tech-row"><span class="tech-tag">HTML</span><span class="tech-tag">CSS</span><span class="tech-tag">JavaScript</span></div></article>
        </div>
      </div>
    </div>`;
}

function educationTemplate() {
  return `
    <div class="inner-section"><div class="card page-card">
      <div class="content-header"><div><h2>Education</h2><p>What I'm studying</p></div></div>
      <div class="education-grid single-entry">
        <article class="card detail-card"><h3>Information Technology Student</h3><span class="muted">Saint Anthony's College</span><p>Currently studying Information Technology. I'm learning programming, web development, and the basics of building applications.</p></article>
      </div>
    </div></div>`;
}

function certificationsTemplate() {
  const certificates = [
    {
      title: "Design Like a Pro: The Core Principles Behind Great Web Design",
      organization: "St. Anthony's College · ITE Seminar",
      date: "September 30, 2025",
      image: "good-web-design.png",
      description: "Certificate of participation for the seminar held at St. Anthony's College Audio Visual Room."
    },
    {
      title: "Emergency First Aid Training (8 hours)",
      organization: "Save a Life Initiative · Disque Foundation",
      date: "September 15, 2025",
      image: "emergency-first-aid-training.png",
      description: "Certificate of training completion for an 8-hour session at St. Anthony's College, San Jose, Antique."
    },
    {
      title: "Capstone Project Presentation Techniques & Documentation Standards",
      organization: "St. Anthony's College · ITE Seminar",
      date: "November 15, 2025",
      image: "capstone-presentation-seminar.png",
      description: "Certificate of participation for the seminar held at St. Anthony's College Audio Visual Room."
    },
    {
      title: "Mock Interview Workshop",
      organization: "St. Anthony's College · ITE Seminar",
      date: "November 14, 2025",
      image: "mock-interview-workshop.jpg",
      description: "Certificate of participation for the workshop held at St. Anthony's College Audio Visual Room."
    },
    {
      title: "Professionalism and Work Ethics in the Tech Industry",
      organization: "St. Anthony's College · ITE Seminar",
      date: "September 19, 2025",
      image: "professionalism-work-ethics.png",
      description: "Certificate of participation for the seminar held at St. Anthony's College Audio Visual Room."
    },
    {
      title: "Cybersecurity Frontlines: Understanding Digital Threats",
      organization: "St. Anthony's College · ITE Seminar",
      date: "Date not shown on certificate",
      image: "cybersecurity-frontlines.png",
      description: "Certificate of participation for the seminar held at St. Anthony's College Audio Visual Room."
    }
  ];

  return `
    <div class="inner-section"><div class="card page-card">
      <div class="content-header"><div><h2>Certificates & Training</h2><p>Participation certificates and training completion records</p></div></div>
      <div class="cert-grid">
        ${certificates.map(certificate => `
          <article class="card detail-card certificate-card">
            <a class="certificate-preview" href="assets/images/certifications/${certificate.image}" target="_blank" rel="noopener" aria-label="Open full-size certificate: ${certificate.title}">
              <img src="assets/images/certifications/${certificate.image}" alt="${certificate.title} certificate">
            </a>
            <h3>${certificate.title}</h3>
            <span class="muted">${certificate.organization} · ${certificate.date}</span>
            <p>${certificate.description}</p>
            <a class="project-link" href="assets/images/certifications/${certificate.image}" target="_blank" rel="noopener">View Certificate</a>
          </article>
        `).join("")}
      </div>
    </div></div>`;
}

function achievementsTemplate() {
  return `
    <div class="inner-section"><div class="card page-card">
      <div class="content-header"><div><h2>Achievements & Learning</h2><p>A few things I've been working on</p></div></div>
      <article class="card detail-card"><h3>Learning Through Projects</h3><span class="muted">Web development practice</span><p>I'm practicing by working on basic web projects like FITZONE and REBADULLA. I also attend seminars and training as I continue learning.</p></article>
    </div></div>`;
}

function contactTemplate() {
  return `
    <div class="inner-section"><div class="card page-card">
      <div class="content-header"><div><h2>Contact</h2><p>Feel free to reach out. I'm happy to connect and keep learning.</p></div></div>
      <div class="contact-grid">
        <aside class="contact-list">
          <a class="card contact-item" href="mailto:callejorohhan@sac.edu.ph"><div class="contact-item-icon">@</div><div><strong>Email</strong><span>callejorohhan@sac.edu.ph</span></div></a>
          <a class="card contact-item" href="https://github.com/rohanclash30-bot" target="_blank" rel="noopener"><div class="contact-item-icon">GH</div><div><strong>GitHub</strong><span>github.com/rohanclash30-bot</span></div></a>
          <a class="card contact-item" href="https://www.facebook.com/rohhanwilbur.callejo.1" target="_blank" rel="noopener"><div class="contact-item-icon">FB</div><div><strong>Facebook</strong><span>facebook.com/rohhanwilbur.callejo.1</span></div></a>
          <a class="card contact-item" href="mailto:rohanclash30@gmail.com"><div class="contact-item-icon">@</div><div><strong>Personal Email</strong><span>rohanclash30@gmail.com</span></div></a>
          <div class="card contact-item"><div class="contact-item-icon">PH</div><div><strong>Location</strong><span>Antique, Philippines</span></div></div>
        </aside>
        <form class="contact-form" id="contactForm" novalidate>
          <div class="form-field"><label for="name">Name</label><input id="name" name="name" type="text" autocomplete="name" placeholder="Your name"><span class="form-error" data-error="name"></span></div>
          <div class="form-field"><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" placeholder="you@example.com"><span class="form-error" data-error="email"></span></div>
          <div class="form-field full"><label for="subject">Subject</label><input id="subject" name="subject" type="text" placeholder="Project or opportunity"><span class="form-error" data-error="subject"></span></div>
          <div class="form-field full"><label for="message">Message</label><textarea id="message" name="message" placeholder="Write your message"></textarea><span class="form-error" data-error="message"></span></div>
          <button class="button primary" type="submit">Send Message</button>
          <div class="form-status" id="formStatus" role="status"></div>
        </form>
      </div>
    </div></div>`;
}

const templates = {
  overview: overviewTemplate,
  about: aboutTemplate,
  skills: skillsTemplate,
  projects: projectsTemplate,
  experience: experienceTemplate,
  education: educationTemplate,
  certifications: certificationsTemplate,
  achievements: achievementsTemplate,
  contact: contactTemplate
};

function navigateTo(section) {
  if (!templates[section]) return;
  pageEyebrow.textContent = sectionNames[section][0];
  pageTitle.textContent = sectionNames[section][1];
  contentPanel.innerHTML = templates[section]();
  contentPanel.scrollTop = 0;
  document.querySelectorAll(".nav-item").forEach(item => item.classList.toggle("active", item.dataset.section === section));
  closeMobileMenu();
  bindDynamicEvents();
  history.replaceState(null, "", `#${section}`);
}

function bindDynamicEvents() {
  contentPanel.querySelectorAll("[data-section]").forEach(button => {
    button.addEventListener("click", () => navigateTo(button.dataset.section));
  });
  contentPanel.querySelectorAll("[data-project]").forEach(element => {
    element.addEventListener("click", () => openProjectModal(projects[Number(element.dataset.project)]));
    element.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") openProjectModal(projects[Number(element.dataset.project)]);
    });
  });
  contentPanel.querySelectorAll("[data-filter]").forEach(button => {
    button.addEventListener("click", () => {
      contentPanel.innerHTML = projectsTemplate(button.dataset.filter);
      bindDynamicEvents();
    });
  });
  const contactForm = document.getElementById("contactForm");
  if (contactForm) contactForm.addEventListener("submit", validateContactForm);
}

function openProjectModal(project) {
  if (!project) return;
  document.getElementById("modalContent").innerHTML = `
    ${projectThumbnail(project, "modal-project-thumb")}
    <h2 id="modalTitle">${project.title}</h2>
    <div class="tech-row">${projectTags(project)}</div>
    <p>${project.details}</p>
    <p class="project-attribution"><strong>Course subjects:</strong> WS101 and WS102<br><strong>Instructor:</strong> Mr. John Rey Alarcon</p>
    <div class="project-card-actions">
      <div class="link-row">
        ${project.github ? `<a class="project-link" href="${project.github}" target="_blank" rel="noopener">GitHub Repository</a>` : ""}
        <a class="project-link" href="${project.demo}" ${project.demo === "#" ? 'aria-label="Live demo placeholder"' : 'target="_blank" rel="noopener"'}>${project.demoLabel || "Live Demo"}</a>
      </div>
    </div>`;
  const modal = document.getElementById("projectModal");
  modal.hidden = false;
  document.getElementById("modalClose").focus();
  updateScrollLock();
}

function closeProjectModal() {
  const modal = document.getElementById("projectModal");
  modal.hidden = true;
  updateScrollLock();
}

function validateContactForm(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const values = Object.fromEntries(new FormData(form).entries());
  let valid = true;
  const errors = { name: "", email: "", subject: "", message: "" };
  if (values.name.trim().length < 2) { errors.name = "Please enter your name."; valid = false; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) { errors.email = "Enter a valid email address."; valid = false; }
  if (values.subject.trim().length < 3) { errors.subject = "Please enter a subject."; valid = false; }
  if (values.message.trim().length < 10) { errors.message = "Message must be at least 10 characters."; valid = false; }
  Object.entries(errors).forEach(([field, message]) => {
    document.querySelector(`[data-error="${field}"]`).textContent = message;
  });
  const status = document.getElementById("formStatus");
  if (!valid) {
    status.textContent = "Please correct the highlighted fields.";
    return;
  }
  status.textContent = "Validation passed. Connect an email service to enable message delivery.";
  form.reset();
}

function openMobileMenu() {
  sidebar.classList.add("open");
  sidebarOverlay.classList.add("open");
  updateScrollLock();
}

function closeMobileMenu() {
  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("open");
  updateScrollLock();
}

function updateScrollLock() {
  const modalOpen = !document.getElementById("projectModal").hidden;
  const mobileMenuOpen = sidebar.classList.contains("open") && window.innerWidth <= 900;
  document.body.style.overflow = modalOpen || mobileMenuOpen ? "hidden" : "";
}

document.querySelectorAll(".nav-item").forEach(item => item.addEventListener("click", () => navigateTo(item.dataset.section)));
document.querySelectorAll("[data-section].brand").forEach(item => item.addEventListener("click", event => { event.preventDefault(); navigateTo(item.dataset.section); }));
document.getElementById("menuButton").addEventListener("click", openMobileMenu);
document.getElementById("sidebarClose").addEventListener("click", closeMobileMenu);
sidebarOverlay.addEventListener("click", closeMobileMenu);
document.getElementById("modalClose").addEventListener("click", closeProjectModal);
document.getElementById("projectModal").addEventListener("click", event => { if (event.target === event.currentTarget) closeProjectModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") { closeProjectModal(); closeMobileMenu(); } });

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") document.body.classList.add("light");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("portfolio-theme", document.body.classList.contains("light") ? "light" : "dark");
});

window.addEventListener("resize", () => { if (window.innerWidth > 900) closeMobileMenu(); });

const initialSection = location.hash.slice(1);
navigateTo(templates[initialSection] ? initialSection : "overview");
