// Shared by all three pages. Each part runs only if its section is on the page.

// ===== Homepage: greeting =====
const greeting = document.getElementById("greeting");

if (greeting) {
  const hour = new Date().getHours(); // 0 to 23, from the visitor's clock

  if (hour < 12) {
    greeting.textContent = "Good morning";
  } else if (hour < 17) {
    greeting.textContent = "Good afternoon";
  } else {
    greeting.textContent = "Good evening";
  }
}

// ===== About page: skills =====
const toggleButton = document.getElementById("toggle-skills");

if (toggleButton) {
  // Skills: the array is where the data lives
  const skills = [
    { name: "Semantic HTML", level: "learning" },
    { name: "CSS basics", level: "learning" },
    { name: "Mobile-responsive design", level: "learning" },
    { name: "Building with Claude Code", level: "learning" },
    { name: "Writing clear AI prompts", level: "learning" }
  ];
  let activeFilter = "all"; // which filter button is on

  const skillsView = document.getElementById("skills-view"); // filters + list + count
  const skillsList = document.getElementById("skills-list");

  toggleButton.addEventListener("click", () => {
    skillsView.hidden = !skillsView.hidden;
    toggleButton.textContent = skillsView.hidden ? "Show Skills" : "Hide Skills";
    toggleButton.setAttribute("aria-expanded", String(!skillsView.hidden));
  });

  const skillForm = document.querySelector("#skill-form");
  const skillInput = document.querySelector("#new-skill");
  const skillLevel = document.querySelector("#skill-level");
  const skillsCount = document.querySelector("#skills-count");
  const skillsEmpty = document.querySelector("#skills-empty");
  const filterButtons = document.querySelectorAll("#skill-filters button");

  // Clears the list, then redraws the skills that match the active filter
  function renderSkills() {
    skillsList.textContent = "";

    // filter() makes a new, shorter array. The original skills array never changes.
    const visibleSkills = skills.filter((skill) => {
      return activeFilter === "all" || skill.level === activeFilter;
    });

    visibleSkills.forEach((skill) => {
      const item = document.createElement("li");
      item.textContent = skill.name;

      const level = document.createElement("span");
      level.className = "skill-level";
      level.textContent = skill.level;

      item.append(level);
      skillsList.append(item);
    });

    skillsEmpty.hidden = visibleSkills.length > 0; // only show the message when nothing matches
    skillsCount.textContent = `Showing ${visibleSkills.length} of ${skills.length} skills`;

    // Highlight only the button that matches the active filter
    filterButtons.forEach((button) => {
      const isActive = button.dataset.level === activeFilter;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.level;
      renderSkills();
    });
  });

  skillForm.addEventListener("submit", (e) => {
    e.preventDefault(); // stop the page from reloading

    const name = skillInput.value.trim(); // remove extra spaces
    if (name === "") return; // empty box: do nothing

    skills.push({ name: name, level: skillLevel.value });
    renderSkills();

    skillForm.reset(); // empty the box and put the level back to Learning
  });

  renderSkills(); // draw the list when the page first loads
}

// ===== Projects page: projects =====
const projectsList = document.querySelector("#projects-list");

if (projectsList) {
  // Projects: the array is where the data lives
  let projects = [
    {
      id: 1,
      name: "Profile Page",
      description: "A responsive page I built with HTML, CSS and JavaScript."
    }
  ];
  let nextId = 2;

  const projectForm = document.querySelector("#project-form");
  const projectName = document.querySelector("#project-name");
  const projectDescription = document.querySelector("#project-description");

  // Clears the list, then redraws it from the array
  function renderProjects() {
    projectsList.textContent = "";

    projects.forEach((project) => {
      const item = document.createElement("li");

      const title = document.createElement("h3");
      title.textContent = project.name;

      const description = document.createElement("p");
      description.textContent = project.description;

      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.textContent = "Remove";
      removeButton.setAttribute("aria-label", `Remove ${project.name}`);
      removeButton.addEventListener("click", () => {
        // Keep every project except this one
        projects = projects.filter((p) => p.id !== project.id);
        renderProjects();
      });

      item.append(title, description, removeButton);
      projectsList.append(item);
    });
  }

  projectForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = projectName.value.trim();
    const description = projectDescription.value.trim();
    if (name === "" || description === "") return; // both are needed

    projects.push({ id: nextId, name: name, description: description });
    nextId = nextId + 1;
    renderProjects();

    projectName.value = "";
    projectDescription.value = "";
  });

  renderProjects(); // draw the list when the page first loads
}
