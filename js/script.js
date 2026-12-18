(() => {
  "use strict";

  const CATEGORIES = ["Heritage", "Beach", "Mountains", "Nature", "Spiritual"];
  const AUDIO_TYPES = { mp3: "audio/mpeg", ogg: "audio/ogg", wav: "audio/wav" };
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
      caption.textContent = entry.caption;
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
      destinationId: destination.id
    }));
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

  function initHome() {
    const list = document.getElementById("featured-list");
    list.replaceChildren(...destinations.slice(0, 3).map(createCard));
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
    const items = destinations.map((destination) => ({ destination, element: createCard(destination) }));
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
    container.replaceChildren(createElement("iframe", {
      class: "video-frame",
      src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId(destination.youtubeId))}`,
      title: `${destination.name} video guide`,
      allow: YOUTUBE_ALLOW,
      allowfullscreen: true,
      loading: "lazy",
      referrerpolicy: "strict-origin-when-cross-origin"
    }));
  }

  function renderAudioGuide(container, destination) {
    if (!destination.audio) {
      container.replaceChildren(createEmptyPanel("Audio guide coming soon"));
      return;
    }
    const source = createElement("source", { src: destination.audio, type: mediaType(destination.audio, AUDIO_TYPES) || false });
    container.replaceChildren(createElement("audio", {
      class: "audio-player",
      controls: true,
      preload: "metadata",
      "aria-label": `${destination.name} audio guide`
    }, [source, "Your browser does not support the audio element."]));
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

  function setPagerLink(link, destination) {
    link.href = destinationUrl(destination);
    link.querySelector(".pager-name").textContent = destination.name;
  }

  function renderPager(destination) {
    const total = destinations.length;
    const index = destinations.indexOf(destination);
    setPagerLink(document.getElementById("pager-previous"), destinations[(index - 1 + total) % total]);
    setPagerLink(document.getElementById("pager-next"), destinations[(index + 1) % total]);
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
    renderPhotos(document.getElementById("dest-photos"), destination, lightbox);
    renderVideoGuide(document.getElementById("dest-video"), destination);
    renderAudioGuide(document.getElementById("dest-audio"), destination);
    renderMap(document.getElementById("dest-map"), destination);
    renderPager(destination);
    document.getElementById("destination").hidden = false;
    scrollToHash();
  }

  function filterPhotos(items, value) {
    items.forEach((item) => {
      item.element.hidden = value !== "all" && item.entry.destinationId !== value;
    });
  }

  function renderGalleryPhotos(lightbox) {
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
    const group = createElement("div", { class: "filter-group", role: "group", "aria-label": "Filter photos by destination" }, buttons);
    onFilterClick(group, buttons, (value) => filterPhotos(grid.items, value));
    panel.replaceWith(group, grid.list);
  }

  function createVideoItem(destination) {
    const source = createElement("source", { src: destination.video, type: mediaType(destination.video, VIDEO_TYPES) || false });
    const video = createElement("video", { controls: true, preload: "metadata" }, [
      source,
      "Your browser does not support the video element."
    ]);
    const figure = createElement("figure", { class: "video-item" }, [
      video,
      createElement("figcaption", { text: destination.name })
    ]);
    return createElement("li", {}, [figure]);
  }

  function renderGalleryVideos() {
    const panel = document.getElementById("videos-empty");
    const withVideo = destinations.filter((destination) => destination.video);
    if (withVideo.length === 0) {
      return;
    }
    panel.replaceWith(createElement("ul", { class: "video-grid" }, withVideo.map(createVideoItem)));
  }

  function initGallery(lightbox) {
    renderGalleryPhotos(lightbox);
    renderGalleryVideos();
  }

  function validateName(value) {
    if (!value) {
      return "Enter your name.";
    }
    return value.length < 2 ? "Your name must be at least 2 characters." : "";
  }

  function validateEmail(value) {
    if (!value) {
      return "Enter your email address.";
    }
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Enter an email address in the format name@example.com.";
  }

  function validateDestination(value) {
    return value ? "" : "Choose a destination, or select Not sure yet.";
  }

  function validateMessage(value) {
    if (!value) {
      return "Enter a message.";
    }
    return value.length < 20 ? `Your message must be at least 20 characters. It is ${value.length} now.` : "";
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
    const success = document.getElementById("form-success");
    const invalid = fields.filter((field) => !checkField(field));
    if (invalid.length > 0) {
      success.hidden = true;
      invalid[0].input.focus();
      return;
    }
    const name = fields[0].input.value.trim();
    success.textContent = `Thank you, ${name}. Your message passed every check. This site has no backend, so nothing was sent.`;
    success.hidden = false;
    form.reset();
    fields.forEach(clearField);
    success.focus();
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
