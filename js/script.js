// Navigation Menu
const navItems = [
  ["Home", "index.html", "index"],
  ["About", "about.html", "about"],
  ["Education", "education.html", "education"],
  ["Skills", "skills.html", "skills"],
  ["Projects", "projects.html", "projects"],
  ["Resume", "resume.html", "resume"],
  ["Contact", "contact.html", "contact"]
]; 

const page = document.body.dataset.page || "index";

const header = document.getElementById("site-header");
const footer = document.getElementById("site-footer");
const pageContent = document.getElementById("page-content");

// Header
header.innerHTML = `
<header class="site-header">
  <div class="container nav-wrap">
    <a class="brand" href="index.html">NAYANA<span>.</span></a>

    <button class="menu-toggle" id="menu-toggle"
      aria-label="Toggle navigation">☰</button>

    <nav class="nav-links" id="nav-links">
      ${navItems.map(([label, href, id]) =>
        `<a href="${href}" class="${page === id ? "active" : ""}">
          ${label}
        </a>`
      ).join("")}
    </nav>
  </div>
</header>
`;

// Footer
footer.innerHTML = `
<footer class="site-footer">
  <div class="container footer-wrap">
    <span>© ${new Date().getFullYear()} Nayana M. All rights reserved.</span>
    <span>Designed with HTML, CSS and JavaScript</span>
  </div>
</footer>
`;

// Mobile Menu
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// All Website Pages
const content = {

  // HOME PAGE
  index: `
    <section class="hero">
      <div>
        <div class="eyebrow">
          Computer Science & Engineering Student
        </div>

        <h1>Hello, I'm<br>Nayana M.</h1>

        <p>
          Welcome to my personal portfolio.
          I am a Computer Science and Engineering student
          interested in technology, programming and web development.
        </p>

        <a class="btn btn-primary" href="resume.html">
          View My Resume
        </a>

        <a class="btn btn-light" href="contact.html">
          Contact Me
        </a>
      </div>

      <div class="hero-art">NM</div>
    </section>

    <section style="padding-top:38px">
      <div class="section-heading">
        <div class="eyebrow">Explore</div>
        <h2>Get to Know Me</h2>
        <p>Explore my education, skills and projects.</p>
      </div>

      <div class="card-grid">
        <article class="card">
          <div class="card-icon">✦</div>
          <h3>About Me</h3>
          <p>Learn about my background and interests.</p>
        </article>

        <article class="card">
          <div class="card-icon">⌘</div>
          <h3>Technical Skills</h3>
          <p>Explore my technical knowledge.</p>
        </article>
      </div>
    </section>
  `,

  // ABOUT PAGE
  about: `
    <div class="section-heading">
      <div class="eyebrow">Who I Am</div>
      <h1>About Me</h1>
      <p>My introduction and academic background.</p>
    </div>

    <section class="content-card">
      <h3>Hello! I'm Nayana M.</h3>

      <p>
        I am pursuing Computer Science and Engineering
        at PES Institute of Technology and Management.
        I am interested in learning programming,
        web development and new technologies.
      </p>

      <p>
        My goal is to improve my technical knowledge,
        develop practical skills and contribute
        to meaningful technology projects.
      </p>
    </section>

    <section style="padding-top:22px" class="content-card">
      <h3>Personal Details</h3>

      <dl class="info-list">
        <dt>Name</dt>
        <dd>Nayana M</dd>

        <dt>College</dt>
        <dd>PES Institute of Technology and Management</dd>

        <dt>Branch</dt>
        <dd>Computer Science and Engineering</dd>

        <dt>Semester</dt>
        <dd>5th Semester</dd>

        <dt>Career Interest</dt>
        <dd>Software Development and Web Technologies</dd>
      </dl>
    </section>
  `,

  // EDUCATION PAGE
  education: `
    <div class="section-heading">
      <div class="eyebrow">Academic Background</div>
      <h1>Education</h1>
      <p>My educational journey.</p>
    </div>

    <section class="content-card">
      <div class="timeline">

        <div class="timeline-item">
          <h3>B.E. - Computer Science and Engineering</h3>
          <p>PES Institute of Technology and Management</p>
          <p>Currently Pursuing - 5th Semester</p>
        </div>

        <div class="timeline-item">
          <h3>Pre-University Course (PUC)</h3>
          <p>BGS Gurukula Independent PU College, Shimoga</p>
        </div>

        <div class="timeline-item">
          <h3>SSLC</h3>
          <p>Sri Kanaka Vidya Samasthe</p>
        </div>

      </div>
    </section>
  `,

  // SKILLS PAGE
  skills: `
    <div class="section-heading">
      <div class="eyebrow">What I Am Learning</div>
      <h1>My Skills</h1>
      <p>My technical and personal skills.</p>
    </div>

    <div class="card-grid">

      <section class="content-card">
        <div class="card-icon">⌨</div>
        <h3>Programming</h3>

        <div class="tag-list">
          <span class="tag">Python</span>
          <span class="tag">Java</span>
          <span class="tag">C</span>
        </div>
      </section>

      <section class="content-card">
        <div class="card-icon">🌐</div>
        <h3>Web Technologies</h3>

        <div class="tag-list">
          <span class="tag">HTML</span>
          <span class="tag">CSS</span>
          <span class="tag">JavaScript</span>
          <span class="tag">jQuery</span>
        </div>
      </section>

      <section class="content-card">
        <div class="card-icon">▤</div>
        <h3>Database</h3>

        <div class="tag-list">
          <span class="tag">SQL</span>
          <span class="tag">DBMS</span>
        </div>
      </section>

      <section class="content-card">
        <div class="card-icon">✧</div>
        <h3>Other Skills</h3>

        <div class="tag-list">
          <span class="tag">Teamwork</span>
          <span class="tag">Communication</span>
          <span class="tag">Problem Solving</span>
        </div>
      </section>

    </div>
  `,

  // PROJECTS PAGE
  projects: `
    <div class="section-heading">
      <div class="eyebrow">Practical Learning</div>
      <h1>My Projects</h1>
      <p>My academic projects.</p>
    </div>

    <div class="card-grid">

      <article class="card">
        <div class="card-icon">⌕</div>
        <h3>Smart Lost & Found System</h3>

        <p>
          A campus-based platform that helps students
          report lost items and find missing belongings.
        </p>

        <div class="tag-list">
          <span class="tag">React</span>
          <span class="tag">Node.js</span>
          <span class="tag">Database</span>
        </div>
      </article>

      <article class="card">
        <div class="card-icon">♫</div>
        <h3>IndieConnect AI</h3>

        <p>
          An AI-based platform that helps independent
          artists discover suitable performance opportunities.
        </p>

        <div class="tag-list">
          <span class="tag">Artificial Intelligence</span>
          <span class="tag">Web Development</span>
        </div>
      </article>

    </div>
  `,

  // RESUME PAGE
  resume: `
    <div class="section-heading">
      <div class="eyebrow">Profile Document</div>
      <h1>Resume & Bio-data</h1>
      <p>My academic profile and qualifications.</p>
    </div>

    <section class="content-card">

      <h2>Nayana M</h2>

      <p>Computer Science and Engineering Student</p>

      <button class="btn btn-primary no-print"
        onclick="window.print()">
        Download / Print Resume
      </button>

      <hr style="margin:22px 0">

      <h3>Career Objective</h3>

      <p>
        To develop my technical skills and apply my knowledge
        in software development while continuously learning
        new technologies.
      </p>

      <h3>Education</h3>

      <p>
        <strong>B.E. - Computer Science and Engineering</strong><br>
        PES Institute of Technology and Management<br>
        Currently Pursuing - 5th Semester
      </p>

      <p>
        <strong>PUC:</strong>
        BGS Gurukula Independent PU College, Shimoga
      </p>

      <p>
        <strong>SSLC:</strong>
        Sri Kanaka Vidya Samasthe
      </p>

      <h3>Technical Skills</h3>

      <p>
        Python, Java, C, HTML, CSS, JavaScript, jQuery and SQL.
      </p>

      <h3>Academic Projects</h3>

      <p>Smart Lost & Found System</p>
      <p>IndieConnect AI - Indie Artist Gig Finder</p>

      <h3>Personal Details</h3>

      <dl class="info-list">
        <dt>Name</dt>
        <dd>Nayana M</dd>

        <dt>College</dt>
        <dd>PES Institute of Technology and Management</dd>

        <dt>Branch</dt>
        <dd>Computer Science and Engineering</dd>

        <dt>Email</dt>
        <dd>[nayana123.py@gmail.com]</dd>

        <dt>Location</dt>
        <dd>[Shimoga, Karnataka]</dd>
      </dl>

    </section>
  `,

  // CONTACT PAGE
  contact: `
    <div class="section-heading">
      <div class="eyebrow">Let's Connect</div>
      <h1>Contact Me</h1>
      <p>Send me a message.</p>
    </div>

    <section class="content-card">
<form class="contact-form" id="contact-form"
action="https://api.web3forms.com/submit"
method="POST">

<input type="hidden" name="access_key" value="83fca96a-655c-4f78-bcbf-40561901a5df">

<input type="hidden" name="subject" value="New Contact Message">
        <div class="field">
          <label for="visitor-name">Your Name</label>
          <input type="text" id="visitor-name"
          name="name"
            placeholder="Enter your name" required>
        </div>

        <div class="field">
          <label for="visitor-email">Your Email</label>
          <input type="email" id="visitor-email"
          name="email"
            placeholder="Enter your email" required>
        </div>

        <div class="field">
          <label for="visitor-message">Message</label>
          <textarea id="visitor-message"
            name="message"
            placeholder="Write your message" required></textarea>
        </div>

        <button type="submit" class="btn btn-primary">
          Submit
        </button>

      <p class="form-message" id="form-message"></p>
</form>

<div class="contact-profiles">
  <h3>Connect With Me</h3>
  <p>Email: <a href="mailto:nayana123.py@gmail.com">nayana123.py@gmail.com</a></p>
  <p>GitHub: <a href="https://github.com/nayun9271-pixel" target="_blank">My GitHub Profile</a></p>
  <p>LinkedIn: <a href="https://www.linkedin.com/in/nayana-m-70320633a" target="_blank">My LinkedIn Profile</a></p>
</div>

    </section>
  `
};

// Display Selected Page
pageContent.innerHTML = content[page] || content.index;

