const params = new URLSearchParams(window.location.search);
const episodeId = Number(params.get("id"));
const episode = episodes.find((item) => item.id === episodeId);

const title = document.getElementById("episode-title");
const number = document.getElementById("episode-number");
const image = document.getElementById("episode-image");
const audio = document.getElementById("episode-audio");
const content = document.getElementById("episode-content");
const error = document.getElementById("episode-error");

if (episode) {
  document.title = `Opal | ${episode.title}`;
  number.textContent = `EPISODE ${String(episode.id).padStart(2, "0")}`;
  title.textContent = episode.title;
  image.src = episode.image;
  image.alt = episode.title;
  audio.src = episode.audio;

  // contentHtml contains the article markup entered in data.js.
  content.innerHTML = episode.contentHtml || `<p>${episode.description || ""}</p>`;
} else {
  title.textContent = "Episode not found";
  error.hidden = false;
  error.textContent = "We couldn't find that episode. Return to the podcast page and choose an episode.";
  image.hidden = true;
  audio.hidden = true;
  content.hidden = true;
}

