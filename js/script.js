(() => {
  "use strict";

  const CATEGORIES = ["Heritage", "Beach", "Mountains", "Nature", "Spiritual"];
  const VIDEO_TYPES = { mp4: "video/mp4", webm: "video/webm", ogv: "video/ogg", ogg: "video/ogg" };
  const YOUTUBE_ALLOW = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

  function createElement(tag, attributes, children) {
    const element = document.createElement(tag);
    Object.keys(attributes || {}).forEach((name) => {
      const value = attributes[name];
      if (value === false || value === null || value === undefined) {
        return;
      }
      if (name === "text") {
        element.textContent = value;
      } else {
        element.setAttribute(name, value === true ? "" : value);
      }
    });
    (children || []).forEach((child) => element.append(child));
    return element;
  }

  function fileExtension(path) {
    const match = /\.([a-z0-9]+)(?:[?#].*)?$/i.exec(path);
    return match ? match[1].toLowerCase() : "";
  }

  function mediaType(path, types) {
    return types[fileExtension(path)] || "";
  }

  function destinationUrl(destination) {
    return `destination.html?id=${encodeURIComponent(destination.id)}`;
  }

  function findDestination(id) {
    return destinations.find((destination) => destination.id === id);
  }

  function createEmptyPanel(text) {
    return createElement("p", { class: "empty-panel", text });
  }

  function createCardMedia(destination) {
    const cover = destination.images[0];
    const image = cover ? [createElement("img", { src: cover.src, alt: cover.alt || destination.name, loading: "lazy" })] : [];
    return createElement("div", { class: "card-media" }, image);
  }

  function createCard(destination) {
    const body = createElement("div", { class: "card-body" }, [
      createElement("p", { class: "tag", text: destination.category }),
      createElement("h3", { text: destination.name }),
      createElement("p", { class: "card-region", text: destination.region }),
      createElement("p", { class: "card-tagline", text: destination.tagline })
    ]);
    const link = createElement("a", { class: "card", href: destinationUrl(destination) }, [createCardMedia(destination), body]);
    return createElement("li", {}, [link]);
  }

  function setNavOpen(toggle, open) {
    toggle.setAttribute("aria-expanded", String(open));
  }

  function isNavOpen(toggle) {
    return toggle.getAttribute("aria-expanded") === "true";
  }

  function initNav() {
    const toggle = document.querySelector(".nav-toggle");
    if (!toggle) {
      return;
    }
    toggle.hidden = false;
    toggle.addEventListener("click", () => setNavOpen(toggle, !isNavOpen(toggle)));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isNavOpen(toggle)) {
        setNavOpen(toggle, false);
        toggle.focus();
      }
    });
  }

  function createLightbox(dialog) {
    if (!dialog) {
      return null;
    }
    const image = dialog.querySelector(".lightbox-image");
    const caption = dialog.querySelector(".lightbox-caption");
    const counter = dialog.querySelector(".lightbox-counter");
    const previous = dialog.querySelector("[data-lightbox='previous']");
    const next = dialog.querySelector("[data-lightbox='next']");
    const close = dialog.querySelector("[data-lightbox='close']");
    const state = { entries: [], index: 0, trigger: null };

    function show(index) {
      const total = state.entries.length;
      state.index = (index + total) % total;
      const entry = state.entries[state.index];
      image.src = entry.src;
      image.alt = entry.alt;
      const credit = creditNodes(entry);
      caption.replaceChildren(entry.caption, ...(credit.length ? ["  ·  Photo: "].concat(credit) : []));
      counter.textContent = `${state.index + 1} of ${total}`;
      previous.hidden = total < 2;
      next.hidden = total < 2;
    }

    function open(entries, index, trigger) {
      state.entries = entries;
      state.trigger = trigger;
      show(index);
      dialog.showModal();
    }

    function handleKeydown(event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        show(state.index - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        show(state.index + 1);
      }
    }

    function handleClose() {
      if (state.trigger) {
        state.trigger.focus();
      }
    }

    previous.addEventListener("click", () => show(state.index - 1));
    next.addEventListener("click", () => show(state.index + 1));
    close.addEventListener("click", () => dialog.close());
    dialog.addEventListener("keydown", handleKeydown);
    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });

    return { open };
  }

  function createPhotoItem(entry) {
    const button = createElement("button", { type: "button", class: "photo-button" }, [
      createElement("img", { src: entry.src, alt: entry.alt, loading: "lazy" })
    ]);
    return { entry, button, element: createElement("li", {}, [button]) };
  }

  function createPhotoGrid(entries, lightbox) {
    const items = entries.map(createPhotoItem);
    const list = createElement("ul", { class: "photo-grid" }, items.map((item) => item.element));
    list.addEventListener("click", (event) => {
      const button = event.target.closest(".photo-button");
      if (!button || !lightbox) {
        return;
      }
      const visible = items.filter((item) => !item.element.hidden);
      const index = visible.findIndex((item) => item.button === button);
      lightbox.open(visible.map((item) => item.entry), index, button);
    });
    return { list, items };
  }

  function photoEntries(destination) {
    return destination.images.map((image) => ({
      src: image.src,
      alt: image.alt || `${destination.name} photo`,
      caption: destination.name,
      credit: image.credit || "",
      license: image.license || "",
      source: image.source || "",
      destinationId: destination.id
    }));
  }

  function licenseUrl(license) {
    const match = /^CC (BY(?:-SA)?) ([\d.]+)$/.exec(license || "");
    return match ? `https://creativecommons.org/licenses/${match[1].toLowerCase()}/${match[2]}/` : "";
  }

  function externalLink(href, text) {
    return href ? createElement("a", { href, target: "_blank", rel: "noopener", text }) : text;
  }

  function creditNodes(entry) {
    if (!entry.credit) {
      return [];
    }
    return [externalLink(entry.source, entry.credit), ", ", externalLink(licenseUrl(entry.license), entry.license)];
  }

  function createFilterButton(label, value, pressed) {
    return createElement("button", {
      type: "button",
      class: "filter-button",
      "data-filter": value,
      "aria-pressed": String(pressed),
      text: label
    });
  }

  function setPressed(buttons, active) {
    buttons.forEach((button) => button.setAttribute("aria-pressed", String(button === active)));
  }

  function onFilterClick(group, buttons, callback) {
    group.addEventListener("click", (event) => {
      const button = event.target.closest(".filter-button");
      if (!button) {
        return;
      }
      setPressed(buttons, button);
      callback(button.dataset.filter);
    });
  }

  function createFeaturedItem(destination) {
    return createElement("div", { class: "featured-item" }, [
      createElement("p", { class: "tag", text: destination.category }),
      createElement("h3", { class: "featured-name", text: destination.name }),
      createElement("p", { class: "featured-meta", text: `${destination.region}  ·  Best time: ${destination.bestTime}` }),
      createElement("p", { class: "featured-description", text: destination.description }),
      createElement("a", { class: "button button-solid", href: destinationUrl(destination), text: `Explore ${destination.name}` })
    ]);
  }

  function createDeckCard(destination) {
    const cover = destination.images[0];
    const image = cover ? [createElement("img", { src: cover.src, alt: cover.alt || destination.name })] : [];
    return createElement("figure", { class: "deck-card", "data-deck": "next" }, image);
  }

  function deckPosition(index, active) {
    if (index > active) {
      return "next";
    }
    const depth = active - index;
    if (depth === 0) {
      return "top";
    }
    return depth === 1 ? "back-1" : "back-2";
  }

  function showFeatured(featured, active) {
    featured.items.forEach((item, index) => item.classList.toggle("is-active", index === active));
    featured.cards.forEach((card, index) => card.setAttribute("data-deck", deckPosition(index, active)));
    featured.steps.forEach((step, index) => step.setAttribute("aria-current", String(index === active)));
  }

  function featuredScrollRange(section) {
    const top = section.getBoundingClientRect().top + window.scrollY;
    return { top, distance: Math.max(section.offsetHeight - window.innerHeight, 1) };
  }

  function activeFeaturedIndex(section, count) {
    const range = featuredScrollRange(section);
    const progress = Math.min(Math.max((window.scrollY - range.top) / range.distance, 0), 1);
    return Math.min(count - 1, Math.floor(progress * count));
  }

  function scrollToFeatured(section, index, count) {
    const range = featuredScrollRange(section);
    window.scrollTo({ top: range.top + range.distance * (index + 0.5) / count });
  }

  function initHome() {
    const section = document.getElementById("featured");
    const picks = destinations.slice(0, 3);
    const featured = {
      items: picks.map(createFeaturedItem),
      cards: picks.map(createDeckCard),
      steps: picks.map((destination) => createElement("button", { type: "button", class: "featured-step", text: destination.name }))
    };
    const state = { active: -1, frame: 0 };

    function update() {
      state.frame = 0;
      const next = activeFeaturedIndex(section, picks.length);
      if (next !== state.active) {
        state.active = next;
        showFeatured(featured, next);
      }
    }

    function schedule() {
      if (!state.frame) {
        state.frame = window.requestAnimationFrame(update);
      }
    }

    document.getElementById("featured-copy").replaceChildren(...featured.items);
    document.getElementById("featured-deck").replaceChildren(...featured.cards);
    document.getElementById("featured-steps").replaceChildren(...featured.steps);
    featured.steps.forEach((step, index) => {
      step.addEventListener("click", () => scrollToFeatured(section, index, picks.length));
    });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
  }

  function matchesDestination(destination, filter) {
    const inCategory = filter.category === "All" || destination.category === filter.category;
    const text = [destination.name, destination.region, destination.category, destination.tagline].join(" ").toLowerCase();
    return inCategory && text.includes(filter.query);
  }

  function applyExploreFilter(items, filter) {
    const visible = items.filter((item) => {
      const match = matchesDestination(item.destination, filter);
      item.element.hidden = !match;
      return match;
    }).length;
    document.getElementById("no-results").hidden = visible > 0;
    document.getElementById("result-count").textContent = visible === 1 ? "1 destination" : `${visible} destinations`;
  }

  function initExplore() {
    const list = document.getElementById("destination-list");
    const search = document.getElementById("search");
    const group = document.getElementById("category-filters");
    const items = destinations.map((destination) => ({ destination, element: createCard(destination, false) }));
    const buttons = ["All"].concat(CATEGORIES).map((category) => createFilterButton(category, category, category === "All"));
    const filter = { query: "", category: "All" };

    list.replaceChildren(...items.map((item) => item.element));
    group.replaceChildren(...buttons);
    onFilterClick(group, buttons, (category) => {
      filter.category = category;
      applyExploreFilter(items, filter);
    });
    search.addEventListener("input", () => {
      filter.query = search.value.trim().toLowerCase();
      applyExploreFilter(items, filter);
    });
    applyExploreFilter(items, filter);
  }

  function setText(id, text) {
    document.getElementById(id).textContent = text;
  }

  function youtubeId(value) {
    const match = /(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/.exec(value);
    return match ? match[1] : value.trim();
  }

  function embedSource(value) {
    const match = /src="([^"]+)"/.exec(value);
    return match ? match[1] : value.trim();
  }

  function mapSource(destination) {
    if (destination.mapEmbed) {
      return embedSource(destination.mapEmbed);
    }
    const query = [destination.name, destination.region].map(encodeURIComponent).join("+");
    return `https://www.google.com/maps?q=${query}&output=embed`;
  }

  function renderPhotos(container, destination, lightbox) {
    const entries = photoEntries(destination);
    if (entries.length === 0) {
      container.replaceChildren(createEmptyPanel("Photos coming soon"));
      return;
    }
    container.replaceChildren(createPhotoGrid(entries, lightbox).list);
  }

  function renderVideoGuide(container, destination) {
    if (!destination.youtubeId) {
      container.replaceChildren(createEmptyPanel("Video guide coming soon"));
      return;
    }
    container.replaceChildren(createYouTubeFrame(destination), createElement("p", { class: "video-link" }, [youtubeWatchLink(destination)]));
  }

  function youtubeWatchLink(destination) {
    return externalLink(`https://www.youtube.com/watch?v=${encodeURIComponent(youtubeId(destination.youtubeId))}`, "Watch on YouTube");
  }

  function createYouTubeFrame(destination) {
    if (window.location.protocol === "file:") {
      return createEmptyPanel("This video plays when the site is opened through a local server such as Live Server.");
    }
    return createElement("iframe", {
      class: "video-frame",
      src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId(destination.youtubeId))}`,
      title: `${destination.name} video guide`,
      allow: YOUTUBE_ALLOW,
      allowfullscreen: true,
      loading: "lazy",
      referrerpolicy: "strict-origin-when-cross-origin"
    });
  }

  function renderMap(container, destination) {
    container.replaceChildren(createElement("iframe", {
      class: "map-frame",
      src: mapSource(destination),
      title: `Map of ${destination.name}, ${destination.region}`,
      loading: "lazy",
      allowfullscreen: true,
      referrerpolicy: "no-referrer-when-downgrade"
    }));
  }

  function cameFromThisSite() {
    if (!document.referrer || window.history.length < 2) {
      return false;
    }
    return new URL(document.referrer).origin === window.location.origin;
  }

  function initBackLink() {
    const link = document.getElementById("back-link");
    link.addEventListener("click", (event) => {
      if (cameFromThisSite()) {
        event.preventDefault();
        window.history.back();
      }
    });
  }

  function scrollToHash() {
    const target = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
    if (target) {
      target.scrollIntoView();
    }
  }

  function initDestination(lightbox) {
    const id = new URLSearchParams(window.location.search).get("id");
    const destination = id ? findDestination(id) : undefined;
    if (!destination) {
      document.title = "Destination not found | Travel Explorer";
      document.getElementById("destination-missing").hidden = false;
      return;
    }
    document.title = `${destination.name} | Travel Explorer`;
    setText("dest-name", destination.name);
    setText("dest-tagline", destination.tagline);
    setText("dest-region", destination.region);
    setText("dest-category", destination.category);
    setText("dest-best-time", destination.bestTime);
    setText("dest-description", destination.description);
    renderCover(document.getElementById("dest-cover"), destination);
    renderPhotos(document.getElementById("dest-photos"), destination, lightbox);
    renderVideoGuide(document.getElementById("dest-video"), destination);
    renderMap(document.getElementById("dest-map"), destination);
    initBackLink();
    document.getElementById("destination").hidden = false;
    scrollToHash();
  }

  function filterPhotos(items, value) {
    items.forEach((item) => {
      item.element.hidden = value !== "all" && item.entry.destinationId !== value;
    });
  }

  function filterVideos(videos, value) {
    if (!videos) {
      return;
    }
    const visible = videos.items.filter((item) => value === "all" || item.destinationId === value);
    videos.items.forEach((item) => {
      item.element.hidden = !visible.includes(item);
    });
    videos.none.hidden = visible.length > 0;
  }

  function renderGalleryPhotos(lightbox, onFilter) {
    const panel = document.getElementById("gallery-empty");
    const entries = destinations.reduce((all, destination) => all.concat(photoEntries(destination)), []);
    if (entries.length === 0) {
      return;
    }
    const grid = createPhotoGrid(entries, lightbox);
    const withImages = destinations.filter((destination) => destination.images.length > 0);
    const buttons = [createFilterButton("All", "all", true)].concat(
      withImages.map((destination) => createFilterButton(destination.name, destination.id, false))
    );
    const group = createElement("div", { class: "filter-group", role: "group", "aria-label": "Filter photos and videos by destination" }, buttons);
    onFilterClick(group, buttons, (value) => {
      filterPhotos(grid.items, value);
      onFilter(value);
    });
    panel.replaceWith(group, grid.list);
  }

  function createVideoItem(destination, media, caption) {
    const element = createElement("li", {}, [
      createElement("figure", { class: "video-item" }, [media, createElement("figcaption", {}, caption)])
    ]);
    return { destinationId: destination.id, element };
  }

  function createYouTubeItem(destination) {
    return createVideoItem(destination, createYouTubeFrame(destination), [
      createElement("a", { href: destinationUrl(destination), text: destination.name }),
      "  ·  ",
      youtubeWatchLink(destination)
    ]);
  }

  function createLocalVideoItem(destination) {
    const source = createElement("source", { src: destination.video, type: mediaType(destination.video, VIDEO_TYPES) || false });
    const video = createElement("video", { controls: true, preload: "metadata" }, [
      source,
      "Your browser does not support the video element."
    ]);
    return createVideoItem(destination, video, [destination.name]);
  }

  function renderGalleryVideos() {
    const panel = document.getElementById("videos-empty");
    const items = destinations.filter((destination) => destination.youtubeId).map(createYouTubeItem)
      .concat(destinations.filter((destination) => destination.video).map(createLocalVideoItem));
    if (items.length === 0) {
      return null;
    }
    const none = createEmptyPanel("There is no travel video for this destination yet.");
    none.hidden = true;
    panel.replaceWith(createElement("ul", { class: "video-grid" }, items.map((item) => item.element)), none);
    return { items, none };
  }

  function renderCover(container, destination) {
    const cover = destination.images[0];
    container.replaceChildren(...(cover ? [createElement("img", { src: cover.src, alt: cover.alt || destination.name })] : []));
  }

  function initGallery(lightbox) {
    const videos = renderGalleryVideos();
    renderGalleryPhotos(lightbox, (value) => filterVideos(videos, value));
  }

  const REQUIRED_MESSAGE = "This field is required.";

  function validateName(value) {
    if (!value) {
      return REQUIRED_MESSAGE;
    }
    return value.length < 2 ? "Your name must be at least 2 characters." : "";
  }

  function validateEmail(value) {
    if (!value) {
      return REQUIRED_MESSAGE;
    }
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Enter an email address in the format name@example.com.";
  }

  function validateDestination(value) {
    return value ? "" : REQUIRED_MESSAGE;
  }

  function validateMessage(value) {
    if (!value) {
      return REQUIRED_MESSAGE;
    }
    return value.length < 20 ? `Your message must be at least 20 characters. It is ${value.length} now.` : "";
  }

  function showFormStatus(status, text, state) {
    status.textContent = text;
    status.classList.toggle("is-error", state === "error");
    status.classList.toggle("is-success", state === "success");
    status.hidden = false;
  }

  function checkField(field) {
    const message = field.validate(field.input.value.trim());
    document.getElementById(`${field.input.id}-error`).textContent = message;
    field.input.setAttribute("aria-invalid", String(Boolean(message)));
    return !message;
  }

  function clearField(field) {
    document.getElementById(`${field.input.id}-error`).textContent = "";
    field.input.removeAttribute("aria-invalid");
  }

  function fillDestinationOptions(select) {
    destinations.forEach((destination) => {
      select.append(createElement("option", { value: destination.id, text: destination.name }));
    });
    select.append(createElement("option", { value: "undecided", text: "Not sure yet" }));
  }

  function handleContactSubmit(event, form, fields) {
    event.preventDefault();
    const status = document.getElementById("form-status");
    const invalid = fields.filter((field) => !checkField(field));
    if (invalid.length > 0) {
      const missing = fields.some((field) => !field.input.value.trim());
      showFormStatus(status, missing ? "All fields are required. Please fill in every field before submitting." : "Please correct the highlighted fields.", "error");
      invalid[0].input.focus();
      return;
    }
    showFormStatus(status, "Thank you for contacting us.", "success");
    form.reset();
    fields.forEach(clearField);
    status.focus();
  }

  function initContact() {
    const form = document.getElementById("contact-form");
    const fields = [
      { input: document.getElementById("contact-name"), validate: validateName },
      { input: document.getElementById("contact-email"), validate: validateEmail },
      { input: document.getElementById("contact-destination"), validate: validateDestination },
      { input: document.getElementById("contact-message"), validate: validateMessage }
    ];
    fillDestinationOptions(fields[2].input);
    fields.forEach((field) => {
      const revalidate = () => {
        if (field.input.getAttribute("aria-invalid") === "true") {
          checkField(field);
        }
      };
      field.input.addEventListener("input", revalidate);
      field.input.addEventListener("change", revalidate);
      field.input.addEventListener("blur", () => {
        if (field.input.value.trim()) {
          checkField(field);
        }
      });
    });
    form.addEventListener("submit", (event) => handleContactSubmit(event, form, fields));
  }

  function init() {
    const pages = {
      home: initHome,
      explore: initExplore,
      destination: initDestination,
      gallery: initGallery,
      contact: initContact
    };
    const page = pages[document.body.dataset.page];
    initNav();
    if (page) {
      page(createLightbox(document.getElementById("lightbox")));
    }
  }

  init();
})();
