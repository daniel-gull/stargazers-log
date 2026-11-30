const repoList = document.querySelector("#repo-list");

function showStatus(message) {
  repoList.replaceChildren();
  const item = document.createElement("li");
  item.className = "status";
  item.textContent = message;
  repoList.append(item);
}

function renderEvent(event) {
  const item = document.createElement("li");
  item.className = "repo-card";

  const heading = document.createElement("h2");
  const link = document.createElement("a");
  link.href = event.url;
  link.textContent = event.repository;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  heading.append(link);

  const description = document.createElement("p");
  description.textContent = event.description;

  const metadata = document.createElement("div");
  metadata.className = "repo-meta";

  const language = document.createElement("span");
  language.textContent = event.language;

  const date = document.createElement("time");
  date.dateTime = event.starredAt;
  date.textContent = `Starred ${event.starredAt}`;

  metadata.append(language, date);
  item.append(heading, description, metadata);
  return item;
}

async function loadStarredRepositories() {
  try {
    const response = await fetch("./events.json");
    if (!response.ok) {
      throw new Error(`Could not load events.json (${response.status})`);
    }

    const data = await response.json();
    if (!Array.isArray(data.events)) {
      throw new Error("events.json must contain an events array");
    }

    const starredEvents = data.events.filter((event) => event.type === "starred");
    if (starredEvents.length === 0) {
      showStatus("No starred repositories yet.");
      return;
    }

    repoList.replaceChildren(...starredEvents.map(renderEvent));
  } catch (error) {
    console.error("Unable to load starred repositories:", error);
    showStatus("Could not load starred repositories. Please try again later.");
  }
}

loadStarredRepositories();
