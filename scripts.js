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
      description: "A responsive page I built with HTML, CSS and JavaScript.",
      link: "https://github.com/terrytrexler/my-profile-millersville",
      linkText: "See the code"
    },
    {
      id: 2,
      name: "City Blog",
      description: "A three-page site about coastal Virginia cities, with a category filter and a live weather search.",
      link: "https://aim-w4d3-portfolio-tau.vercel.app",
      linkText: "Visit the site"
    },
    {
      id: 3,
      name: "TreXler's Tip Calculator",
      description: "Splits a bill and tip between people, and checks off who has paid.",
      link: "https://aim-mini-app-x.vercel.app",
      linkText: "Try it"
    },
    {
      id: 4,
      name: "Event Registration Form",
      description: "A form that checks each answer and saves registrations in the browser.",
      link: "https://github.com/terrytrexler/aim-w4d3-forms",
      linkText: "See the code"
    }
  ];
  let nextId = 5;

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

      item.append(title, description);

      // Projects added with the form don't have a link
      if (project.link) {
        const link = document.createElement("a");
        link.href = project.link;
        link.textContent = project.linkText;
        link.setAttribute("aria-label", `${project.linkText}: ${project.name}`);
        item.append(link);
      }

      item.append(removeButton);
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

// ===== Projects page: random user from an API =====
const userCard = document.querySelector("#user-card");

if (userCard) {
  const loadUserButton = document.querySelector("#load-user");

  async function loadRandomUser() {
    userCard.textContent = "Loading...";
    loadUserButton.disabled = true; // no double clicks while we wait

    try {
      // 1. Ask the API for a user, and wait for the answer
      const response = await fetch("https://randomuser.me/api/");
      if (!response.ok) throw new Error(`The API answered with ${response.status}`);

      // 2. Turn the JSON text into a JavaScript object
      const data = await response.json();

      // 3. Pull out only the parts we need
      const user = data.results[0];
      const firstName = user.name.first;
      const lastName = user.name.last;
      const email = user.email;
      const picture = user.picture.large;

      // 4. Build the card
      const photo = document.createElement("img");
      photo.src = picture;
      photo.alt = `Photo of ${firstName} ${lastName}`;

      const name = document.createElement("p");
      name.className = "user-name";
      name.textContent = `${firstName} ${lastName}`;

      const emailLine = document.createElement("p");
      emailLine.textContent = email;

      userCard.textContent = "";
      userCard.append(photo, name, emailLine);
    } catch (error) {
      console.error(error);
      userCard.textContent = "Couldn't load a user. Please try again.";
    } finally {
      loadUserButton.disabled = false; // runs whether it worked or not
    }
  }

  loadUserButton.addEventListener("click", loadRandomUser);
  loadRandomUser(); // load the first user when the page opens
}

// ===== Projects page: city weather search =====
const weatherForm = document.querySelector("#weather-form");

if (weatherForm) {
  const weatherInput = document.querySelector("#weather-city");
  const weatherButton = weatherForm.querySelector("button");
  const weatherResult = document.querySelector("#weather-result");

  // Asks an API for data. Stops with an error if the API has a problem.
  async function getData(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`The API answered with ${response.status}`);
    return await response.json();
  }

  // Turns 50 into "50°F / 10°C"
  function showTemperature(fahrenheit) {
    const celsius = (fahrenheit - 32) * 5 / 9;
    return `${Math.round(fahrenheit)}°F / ${Math.round(celsius)}°C`;
  }

  // Turns "2026-12-28T17:00" into "5 PM"
  function showHour(time) {
    const hour = Number(time.slice(11, 13)); // 0 to 23
    return `${hour % 12 || 12} ${hour < 12 ? "AM" : "PM"}`;
  }

  function renderWeather(place, weather) {
    const card = document.createElement("div");
    card.className = "weather-card";

    const title = document.createElement("h3");
    const country = place.country_code === "US" ? "" : place.country;
    // Avoids "Tokyo, Tokyo, Japan"
    const state = country && place.admin1 === place.name ? "" : place.admin1;
    // filter(Boolean) skips any part that's missing
    title.textContent = [place.name, state, country].filter(Boolean).join(", ");

    const time = document.createElement("p");
    const localTime = new Date().toLocaleTimeString("en-US", {
      timeZone: weather.timezone, // the city's time zone, not yours
      hour: "numeric",
      minute: "2-digit"
    });
    time.textContent = `Current time: ${localTime}`;

    const stats = document.createElement("dl");
    const rows = [
      ["Now", weather.current.temperature_2m],
      ["High", weather.daily.temperature_2m_max[0]],
      ["Low", weather.daily.temperature_2m_min[0]]
    ];
    rows.forEach(([label, temperature]) => {
      const row = document.createElement("div");
      const name = document.createElement("dt");
      name.textContent = label;
      const value = document.createElement("dd");
      value.textContent = showTemperature(temperature);
      row.append(name, value);
      stats.append(row);
    });

    const hoursTitle = document.createElement("h4");
    hoursTitle.textContent = "Next 12 hours";

    const hours = document.createElement("ol");
    weather.hourly.time.forEach((hourTime, index) => {
      const item = document.createElement("li");
      const hourName = document.createElement("strong");
      hourName.textContent = showHour(hourTime);
      const hourTemperature = document.createElement("span");
      // The times and temperatures are two lists in the same order
      hourTemperature.textContent = showTemperature(weather.hourly.temperature_2m[index]);
      item.append(hourName, hourTemperature);
      hours.append(item);
    });

    card.append(title, time, stats, hoursTitle, hours);
    weatherResult.textContent = "";
    weatherResult.append(card);
  }

  async function searchWeather(city) {
    weatherResult.textContent = "Loading..."; // this also clears the last result
    weatherButton.disabled = true;

    try {
      // Endpoint 1: turn the city name into a latitude and longitude
      const cityData = await getData(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en`
      );
      if (!cityData.results) {
        weatherResult.textContent = "City not found - check your spelling.";
        return;
      }
      const place = cityData.results[0];

      // Endpoint 2: use that latitude and longitude to get the weather
      const weather = await getData(
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}` +
        "&current=temperature_2m&daily=temperature_2m_max,temperature_2m_min" +
        "&hourly=temperature_2m&forecast_hours=12" +
        "&temperature_unit=fahrenheit&timezone=auto&forecast_days=1"
      );

      renderWeather(place, weather);
    } catch (error) {
      console.error(error);
      weatherResult.textContent = "Couldn't get the weather. Please try again.";
    } finally {
      weatherButton.disabled = false; // runs whether it worked or not
    }
  }

  weatherForm.addEventListener("submit", (e) => {
    e.preventDefault(); // stop the page from reloading

    const city = weatherInput.value.trim();
    if (city === "") {
      weatherResult.textContent = "Please type a city.";
      return;
    }
    searchWeather(city);
  });
}
