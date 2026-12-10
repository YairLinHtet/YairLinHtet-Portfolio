const navbar = document.querySelector("#nav-links ul");
const menuBtn = document.querySelector(".menu-btn");
const closeBtn = document.querySelector(".x-btn");

//Project Ele
const projectList = document.querySelector(".projects-list");

async function loadProject() {
  try {
    const response = await fetch("/data/projects.json");

    if (!response.ok) {
      throw new Error(`Failed to load project ${response.status}`);
    }

    const projects = await response.json();

    projectList.innerHTML = projects.map(
      (project) => `
        <article class="project-container">
          <img
            src="${project.image}"
            alt="${project.alt || project.name}"
            class="project-screenshot"
            loading="lazy"
          />
          <div class="project-content">
            <h3 class="project-name">${project.name}</h3>
            <div class="project-tech">
              ${project.tech.map((item) => `<span>${item}</span>`).join("")}
            </div>
            <p class="project-description">${project.description}</p>
            <div class="project-link">
              ${
                project.codeUrl
                  ? `<a href="${project.codeUrl}" target="_blank" >
              <i class="devicon-github-plain" title="Github"></i>
              Code Base
              </a>`
                  : ""
              }
              ${
                project.liveUrl
                  ? `<a href="${project.liveUrl}" target="_blank" >
              Live View
              <i class="bx bx-right-arrow-alt" title="Live View"></i>
              </a>`
                  : ""
              }
            </div>
          </div>
        </article>
      `,
    );
  } catch (error) {
    console.error(error);
    projectList.innerHTML = `<p>Unable to load projects right now.</p>`;
  }
}
loadProject();
menuBtn.addEventListener("click", (event) => {
  event.stopPropagation(); // Prevents this click from triggering the window listener
  navbar.classList.add("open");
  menuBtn.setAttribute("aria-expanded", "true");
});

closeBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  navbar.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
});

window.addEventListener("click", (event) => {
  if (navbar.classList.contains("open") && !navbar.contains(event.target)) {
    navbar.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});
