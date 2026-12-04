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
    demo: "https://fitzone-jet.vercel.app/",
    demoLabel: "Visit Website",
    details: "A fitness website introducing FITZONE's mission, training programs, facilities, and membership options."
  },
  {
    title: "Portfolio Dashboard",
    category: "Web Development",
    description: "A responsive one-screen portfolio dashboard built with semantic HTML, modern CSS, and vanilla JavaScript.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/",
    demo: "#",
    details: "An app-style personal portfolio with dynamic section switching, theme controls, project filtering, and responsive navigation."
  },
  {
    title: "Campus Services App",
    category: "Mobile Development",
    description: "Academic mobile concept for organizing campus announcements, services, and student information.",
    technologies: ["Java", "Firebase"],
    github: "https://github.com/",
    demo: "#",
    details: "Editable academic project placeholder. Final features can include authentication, announcements, and real-time records."
  },
  {
    title: "Student Insights",
    category: "Artificial Intelligence",
    description: "Concept project exploring simple data analysis and prediction workflows for academic information.",
    technologies: ["Python", "Data"],
    github: "https://github.com/",
    demo: "#",
    details: "Editable AI project placeholder. Add documented datasets, model details, screenshots, and evaluation results."
  },
  {
    title: "Admin UI Concept",
    category: "UI/UX Design",
    description: "A clean administrative interface focusing on information hierarchy, accessibility, and reusable components.",
    technologies: ["Figma", "CSS"],
    github: "https://github.com/",
    demo: "#",
    details: "A user-interface concept prepared in Figma and implemented as a responsive web prototype."
  },
  {
    title: "Library Management",
    category: "Academic Projects",
    description: "An academic information system concept for organizing books, borrowing, and student records.",
    technologies: ["PHP", "MySQL"],
    github: "https://github.com/",
    demo: "#",
    details: "Editable placeholder for an academic project. Include the real scope, database design, and final repository."
  },
  {
    title: "Business Landing Page",
    category: "Web Development",
    description: "A modern, conversion-focused responsive website for a small business or professional service.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/",
    demo: "#",
    details: "A fast static landing page with clear calls to action, responsive layouts, and lightweight interactions."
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

function overviewTemplate() {
  return `
    <div class="overview-grid">
      <section class="card profile-card" aria-label="Profile summary">
        <img class="avatar" src="assets/images/rohhan-callejo.png" alt="Rohhan Wilbur Callejo">
        <div class="profile-copy">
          <h2>Rohhan Wilbur Callejo</h2>
          <p class="profile-role">IT Professional | Web Developer</p>
          <p class="profile-intro">An aspiring software engineer focused on creating practical, responsive, and accessible digital experiences.</p>
          <div class="profile-actions">
            <a class="button primary" href="assets/resume/Rohhan-Callejo-Resume.txt" download>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 9h-4V3H9v6H5l7 7 7-7ZM5 18v2h14v-2H5Z"/></svg>
              Download Resume
            </a>
            <button class="button" type="button" data-section="contact">Contact Me</button>
          </div>
        </div>
      </section>

      <section class="card stats-card" aria-label="Career statistics">
        <div class="stat"><strong>5+</strong><span>Years Experience</span></div>
        <div class="stat"><strong>7</strong><span>Total Projects</span></div>
        <div class="stat"><strong>19+</strong><span>Technical Skills</span></div>
        <div class="stat"><strong>6</strong><span>Certificates & Training</span></div>
      </section>

      <section class="card skills-preview" aria-label="Technical skills preview">
        <div class="section-heading">
          <h3>Technical Skills</h3>
          <button class="text-button" type="button" data-section="skills">View all</button>
        </div>
        <div class="skill-preview-grid">
          <div class="skill-preview"><strong>Languages</strong><span>Java, Python, JavaScript, PHP</span></div>
          <div class="skill-preview"><strong>Frontend</strong><span>HTML, CSS, JavaScript, Responsive UI</span></div>
          <div class="skill-preview"><strong>Backend</strong><span>PHP, REST APIs</span></div>
          <div class="skill-preview"><strong>Database</strong><span>MySQL, Firebase</span></div>
          <div class="skill-preview"><strong>Tools</strong><span>VS Code, Git, Figma, Postman</span></div>
        </div>
      </section>

      <section class="card quick-info" aria-label="Additional dashboard information">
        <button class="quick-item" type="button" data-section="experience"><span>Experience</span><strong>Professional profile</strong></button>
        <button class="quick-item" type="button" data-section="education"><span>Education</span><strong>Academic background</strong></button>
        <button class="quick-item" type="button" data-section="certifications"><span>Credentials</span><strong>Certifications</strong></button>
        <button class="quick-item" type="button" data-section="contact"><span>Contact</span><strong>Let's connect</strong></button>
      </section>

      <section class="card projects-preview" aria-label="Featured projects">
        <div class="section-heading">
          <h3>Featured Projects</h3>
          <button class="text-button" type="button" data-section="projects">View all projects</button>
        </div>
        <div class="project-preview-grid">
          ${projects.slice(0, 4).map((project, index) => `
            <article class="project-mini" data-project="${index}" tabindex="0" role="button" aria-label="View details for ${project.title}">
              <div class="project-thumb"></div>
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
        <div class="content-header"><div><h2>About Me</h2><p>My technical background and professional direction</p></div></div>
        <div class="about-grid">
          <section class="about-copy">
            <p>I am Rohhan Wilbur Callejo, an IT professional and aspiring software engineer based in Antique, Philippines. I enjoy turning ideas into practical applications and continuously improving how people interact with technology.</p>
            <p>My interests include web development, responsive interface design, database-backed applications, and learning modern software engineering practices. I value clean structure, usability, reliability, and maintainable code.</p>
          </section>
          <section>
            <div class="info-block"><h3>Career Objectives</h3><ul class="check-list"><li>Build useful, accessible, and high-quality software.</li><li>Grow as a professional web and software developer.</li><li>Collaborate with teams that solve real-world problems.</li></ul></div>
            <div class="info-block" style="margin-top:12px"><h3>Professional Strengths</h3><ul class="check-list"><li>Continuous learner</li><li>Detail-oriented</li><li>Adaptable problem solver</li></ul></div>
          </section>
        </div>
      </div>
    </div>`;
}

function skillsTemplate() {
  const categories = [
    ["Programming Languages", [["Java", 75], ["Python", 70], ["JavaScript", 82], ["PHP", 78], ["HTML5", 90], ["CSS3", 88]]],
    ["Frontend Development", [["HTML", 90], ["CSS", 88], ["JavaScript", 82], ["Responsive Web Design", 86]]],
    ["Backend & Database", [["PHP", 78], ["REST API Fundamentals", 72], ["MySQL", 80], ["Firebase", 68]]],
    ["Development Tools", [["Visual Studio Code", 92], ["Git", 82], ["GitHub", 84], ["Figma", 74], ["XAMPP", 76], ["Postman", 70]]]
  ];
  return `
    <div class="inner-section">
      <div class="card page-card">
        <div class="content-header"><div><h2>Skills & Technologies</h2><p>Core tools and technologies in my development toolkit</p></div></div>
        <div class="skill-category-grid">
          ${categories.map(([title, skills]) => `
            <section class="card skill-category">
              <h3>${title}</h3>
              ${skills.map(([name, value]) => `<div class="skill-item"><div class="skill-item-head"><span>${name}</span><span>${value}%</span></div><div class="skill-track"><span style="width:${value}%"></span></div></div>`).join("")}
            </section>
          `).join("")}
        </div>
      </div>
    </div>`;
}

function projectsTemplate(filter = "All Projects") {
  const filters = ["All Projects", "Web Development", "Mobile Development", "Artificial Intelligence", "UI/UX Design", "Academic Projects"];
  const visible = filter === "All Projects" ? projects : projects.filter(project => project.category === filter);
  return `
    <div class="inner-section">
      <div class="card page-card">
        <div class="content-header">
          <div><h2>Projects</h2><p>Selected personal and academic projects</p></div>
          <div class="filter-bar" role="group" aria-label="Project filters">
            ${filters.map(item => `<button class="filter-button ${item === filter ? "active" : ""}" type="button" data-filter="${item}">${item}</button>`).join("")}
          </div>
        </div>
        <div class="project-gallery">
          ${visible.map(project => {
            const index = projects.indexOf(project);
            return `
              <article class="card project-card">
                <div class="project-thumb"></div>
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
        <div class="content-header"><div><h2>Experience</h2><p>Professional experience timeline</p></div></div>
        <div class="timeline">
          <article class="card timeline-item"><div class="timeline-meta"><div><h3>IT Professional / Web Developer</h3><span>Company Name — Editable Placeholder</span></div><span>Present</span></div><p>Add verified responsibilities, accomplishments, and role duration here. Do not include fabricated employment details.</p><div class="tech-row"><span class="tech-tag">HTML</span><span class="tech-tag">CSS</span><span class="tech-tag">JavaScript</span></div></article>
          <article class="card timeline-item"><div class="timeline-meta"><div><h3>Previous Role</h3><span>Organization Name — Editable Placeholder</span></div><span>Duration</span></div><p>Replace this entry with actual experience, responsibilities, technologies, and outcomes once available.</p></article>
        </div>
      </div>
    </div>`;
}

function educationTemplate() {
  return `
    <div class="inner-section"><div class="card page-card">
      <div class="content-header"><div><h2>Education</h2><p>Academic background and relevant learning</p></div></div>
      <div class="education-grid">
        <article class="card detail-card"><h3>Degree / Program Name</h3><span class="muted">School Name</span><p><strong>Academic Year:</strong> Editable placeholder<br><strong>Relevant coursework:</strong> Web development, programming, databases, and software engineering fundamentals.<br><strong>Achievements:</strong> Add verified academic achievements here.</p></article>
        <article class="card detail-card"><h3>Additional Training</h3><span class="muted">Institution or platform</span><p>List completed courses or training programs here once verified. Include technologies learned and completion dates.</p></article>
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
      <div class="content-header"><div><h2>Achievements</h2><p>Technical accomplishments and recognitions</p></div></div>
      <div class="achievement-grid">
        <article class="card detail-card"><h3>Academic Project Achievement</h3><span class="muted">Project or institution</span><p>Add a verified project accomplishment, award, recognition, or technical milestone here.</p></article>
        <article class="card detail-card"><h3>Technical Accomplishment</h3><span class="muted">Community or organization</span><p>Add specific outcomes and evidence only. This is an editable placeholder.</p></article>
      </div>
    </div></div>`;
}

function contactTemplate() {
  return `
    <div class="inner-section"><div class="card page-card">
      <div class="content-header"><div><h2>Contact</h2><p>Connect with me for opportunities and collaboration</p></div></div>
      <div class="contact-grid">
        <aside class="contact-list">
          <div class="card contact-item"><div class="contact-item-icon">@</div><div><strong>Email</strong><span>your-email@example.com</span></div></div>
          <a class="card contact-item" href="https://github.com/" target="_blank" rel="noopener"><div class="contact-item-icon">GH</div><div><strong>GitHub</strong><span>github.com/your-profile</span></div></a>
          <a class="card contact-item" href="https://linkedin.com/" target="_blank" rel="noopener"><div class="contact-item-icon">IN</div><div><strong>LinkedIn</strong><span>linkedin.com/in/your-profile</span></div></a>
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
    <div class="project-thumb" style="height:170px;border-radius:10px;margin-bottom:16px"></div>
    <h2 id="modalTitle">${project.title}</h2>
    <div class="tech-row">${projectTags(project)}</div>
    <p>${project.details}</p>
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
