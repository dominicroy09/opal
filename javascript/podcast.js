const episodeList = document.getElementById("episode-list");

episodes.forEach((episode) => {
  // Create the clickable card.
  const card = document.createElement("a");
  card.className = "episode-card";
  card.href = `pod-episodes.html?id=${encodeURIComponent(episode.id)}`;

  // Episode number shown before the cover.
  const number = document.createElement("span");
  number.className = "episode-number";
  number.textContent = String(episode.id).padStart(2, "0");

  // Cover image and overlay text.
  const cover = document.createElement("div");
  cover.className = "episode-cover";

  const image = document.createElement("img");
  image.src = episode.image;
  image.alt = episode.title;
  image.loading = "lazy";

  const brand = document.createElement("span");
  brand.className = "cover-brand";

  // Brand is different for each episode; small label stays the same.
  const brandName = document.createElement("span");
  brandName.textContent = episode.brand || "OPAL";

  const brandType = document.createElement("small");
  brandType.textContent = "PODCAST";

  brand.append(brandName, brandType);

  const coverEpisode = document.createElement("span");
  coverEpisode.className = "cover-episode";
  coverEpisode.textContent = `EP ${String(episode.id).padStart(2, "0")}`;

  const coverArrow = document.createElement("span");
  coverArrow.className = "cover-arrow";
  coverArrow.textContent = "↘";

  cover.append(image, brand, coverEpisode, coverArrow);

  // Title and episode metadata.
  const info = document.createElement("div");
  info.className = "episode-info";

  const title = document.createElement("h2");
  title.className = "episode-title";
  title.textContent = episode.title;

  const metadata = document.createElement("div");
  metadata.className = "episode-meta";

  const date = document.createElement("span");
  const dateLabel = document.createElement("strong");
  dateLabel.textContent = "Date";
  date.append(dateLabel, document.createTextNode(` ${episode.date || "—"}`));

  const duration = document.createElement("span");
  const durationLabel = document.createElement("strong");
  durationLabel.textContent = "Duration";
  duration.append(durationLabel, document.createTextNode(` ${episode.duration || "—"}`));

  const listen = document.createElement("span");
  listen.className = "listen-label";

  const listenLabel = document.createElement("strong");
  listenLabel.textContent = "Listen";

  const listenArrow = document.createElement("span");
  listenArrow.setAttribute("aria-hidden", "true");
  listenArrow.textContent = "→";

  listen.append(listenLabel, listenArrow);
  metadata.append(date, duration, listen);
  info.append(title, metadata);

  card.append(number, cover, info);
  episodeList.appendChild(card);
});
