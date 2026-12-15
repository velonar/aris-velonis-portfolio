(() => {
  "use strict";
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));
  const root = document.documentElement;
  const homeTitle = document.title;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(pointer:fine) and (hover:hover)");
  const grid = $("#gallery"), detail = $("#detail"), work = $("#projects");
  const section = name => $("#" + name);
  const type = p => p.independent ? "Independent project" : p.client ? "Client project" : "Conceptual project";
  const photo = ([file, alt, width, height], lazy = true) => '<img src="assets/' + file + '" alt="' + alt + '" width="' + width + '" height="' + height + '" ' + (lazy ? 'loading="lazy"' : 'fetchpriority="high"') + '>';
  const slugURL = p => "#projects/" + p.slug;
  const [feature, ...designs] = projects;
  function tile(p) {
    return '<a class="tile" data-cursor="View" href="' + slugURL(p) + '" data-slug="' + p.slug + '">' +
      '<span class="thumb">' + photo(p.cover) + '</span><strong>' + p.name + '</strong>' +
      '<span class="field">' + p.field + '</span><span class="kind">' + type(p) + '</span></a>';
  }
  grid.innerHTML = designs.map(tile).join("");

  const {films} = feature;
  const fullFilm = film => "https://www.youtube.com/shorts/" + film.youtube;
  const ordinal = n => String(n).padStart(2, "0");
  function filmSelection(showMethod = false) {
    return '<div class="film-grid">' + films.map((film, i) =>
      '<article class="film-card">' +
      '<button class="play-film" type="button" aria-haspopup="dialog" data-film="' + i + '" data-cursor="Play" aria-label="Play ' + film.title + ' excerpt, ' + film.duration + ' and read the director’s note">' +
        '<span class="poster"><img src="assets/' + film.poster + '" loading="lazy" alt="">' +
        '<span class="play-mark"><svg viewBox="0 0 16 18" aria-hidden="true"><path fill="currentColor" d="M1 1L15 9L1 17Z"/></svg>' + film.duration + '</span></span>' +
        '<span class="film-name">' + film.title + '</span></button>' +
        '<p>' + film.topic + '</p>' +
        (showMethod ? '<p class="method">' + film.method + '</p>' : '') +
        '<a class="line" href="' + fullFilm(film) + '" target="_blank" rel="noopener noreferrer" aria-label="Watch ' + film.title + ' on YouTube">Full film <span aria-hidden="true">↗</span></a></article>'
    ).join("") + '</div>';
  }
  $("#selection").innerHTML = filmSelection();

  // Load a single short clip after a visitor chooses a film.
  const screening = $("#screening");
  const player = $(".player");
  const closeFilm = $("#screening header button");
  let filmIndex = 0;
  function stopFilm() {
    const clip = player.querySelector("video");
    if (clip) {
      clip.pause();
      clip.removeAttribute("src");
      clip.load();
      player.replaceChildren();
    }
  }
  function showFilm(index) {
    stopFilm();
    filmIndex = (index + films.length) % films.length;
    const film = films[filmIndex];
    $("#film-title").textContent = film.title;
    $("#film-meta").textContent = film.section + " · " + film.duration + " · Greek audio / English subtitles";
    $("#note-title").textContent = film.topic;
    $("#film-note").textContent = film.note;
    $(".full-film").href = fullFilm(film);
    $(".keyframes div").innerHTML = film.stills.map(pic => photo(pic, false)).join("");
    $(".cinema-nav span").textContent = ordinal(filmIndex + 1) + " / " + ordinal(films.length);
    player.innerHTML = '<video controls playsinline width="720" height="1280" aria-label="' + film.title + ' excerpt" src="assets/' + film.id + '.mp4">' +
      '<track kind="subtitles" src="assets/' + film.id + '-en.vtt" srclang="en" label="English" default></video>';
    const clip = player.firstElementChild;
    clip.textTracks[0].mode = "showing";
    offCursor();
    if (!screening.open) screening.showModal();
    screening.scrollTop = 0;
    clip.play().catch(() => { /* The visitor can still start playback with the native controls. */ });
  }
  document.addEventListener("click", event => {
    const choice = event.target.closest("[data-film]");
    if (choice) showFilm(Number(choice.dataset.film));
  });
  for (const button of $$(".cinema-nav button")) {
    button.addEventListener("click", () => showFilm(filmIndex + Number(button.dataset.filmStep)));
  }
  closeFilm.onclick = () => screening.close();
  screening.addEventListener("close", stopFilm);

  const sequence = $(".sequence");
  const frames = $(".frames");
  const pairs = $$(".pair");
  let current = 0;
  let startTouch;
  function changePair(step) {
    pairs[current].hidden = true;
    current = (current + step + pairs.length) % pairs.length;
    const pair = pairs[current];
    pair.hidden = false;
    $("#frame-count").textContent = ordinal(current + 1) + " / " + ordinal(pairs.length);
    $("#frame-label").textContent = pair.dataset.caption;
  }
  for (const arrow of $$(".switches button")) {
    arrow.addEventListener("click", () => changePair(Number(arrow.dataset.step)));
  }
  sequence.addEventListener("keydown", event => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      changePair(event.key === "ArrowRight" ? 1 : -1);
    }
  });
  frames.addEventListener("touchstart", event => {
    startTouch = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  frames.addEventListener("touchend", event => {
    if (!startTouch || event.touches.length || window.visualViewport?.scale > 1) return;
    const dx = event.changedTouches[0].clientX - startTouch.clientX;
    const dy = event.changedTouches[0].clientY - startTouch.clientY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(dy)) {
      if (event.cancelable) event.preventDefault();
      changePair(-Math.sign(dx));
    }
    startTouch = null;
  }, {passive:false});

  for (const button of $$(".modes button")) {
    button.addEventListener("click", () => {
      if (button.getAttribute("aria-pressed") === "true") return;
      grid.classList.toggle("index", button.dataset.mode === "index");
      for (const b of $$(".modes button")) b.setAttribute("aria-pressed", String(b === button));
      if (!reduce.matches) grid.animate([{opacity:.3,transform:"translateY(12px)"},{opacity:1,transform:"none"}],{duration:380,easing:"ease-out"});
    });
  }

  // An image can be opened at its own aspect ratio, independently of the page layout.
  const viewer = document.createElement("dialog");
  viewer.setAttribute("aria-label","Project images");
  viewer.innerHTML = '<div class="viewer"><div class="viewer-head"><strong></strong><button class="line" autofocus>Close</button></div>' +
    '<figure><img alt=""></figure><div class="viewer-foot"><button>Previous</button><p aria-live="polite"></p><button>Next</button></div></div>';
  document.body.append(viewer);
  let pictures = [], currentPhoto = 0, touchOrigin;
  function showPhoto(i) {
    currentPhoto = (i + pictures.length) % pictures.length;
    const [file, alt] = pictures[currentPhoto];
    $(".viewer img").src = "assets/" + file;
    $(".viewer img").alt = alt;
    $(".viewer-foot p").textContent = alt;
    if (!viewer.open) viewer.showModal();
  }
  detail.addEventListener("click", event => {
    const button = event.target.closest("[data-photo]");
    if (button) showPhoto(+button.dataset.photo);
  });
  $(".viewer-head button").onclick = () => viewer.close();
  $(".viewer-foot button:first-child").onclick = () => showPhoto(currentPhoto - 1);
  $(".viewer-foot button:last-child").onclick = () => showPhoto(currentPhoto + 1);
  viewer.onkeydown = e => {
    if (e.key === "ArrowRight") showPhoto(currentPhoto + 1);
    if (e.key === "ArrowLeft") showPhoto(currentPhoto - 1);
  };
  viewer.addEventListener("touchstart", e => {
    touchOrigin = e.touches.length === 1 ? e.touches[0].clientX : null;
  }, {passive:true});
  viewer.addEventListener("touchend", e => {
    if (touchOrigin == null || e.touches.length || window.visualViewport?.scale > 1) return;
    const distance = e.changedTouches[0].clientX - touchOrigin;
    if (Math.abs(distance) > 60) showPhoto(currentPhoto - Math.sign(distance));
    touchOrigin = null;
  });
  function makeCase(p) {
    const isFilm = p === feature;
    const next = isFilm ? null : designs[(designs.indexOf(p) + 1) % designs.length];
    const screenings = isFilm ?
      '<section class="process"><div class="notes"><h2>How I direct AI</h2><p>I approve the still frame first. Then I use Hailuo and OpenArt to direct motion one shot at a time. I keep the cuts in Premiere Pro so I can time a glance or a change of scene to a particular word in the narration.</p></div>' +
        filmSelection(true) + '</section>' : "";
    const endLinks = isFilm ?
      '<a class="line" href="' + p.channel + '" target="_blank" rel="noopener noreferrer">The series on YouTube ↗</a>' +
      '<a class="continue" href="#contact">Work with me<strong>Contact ↗</strong></a>' :
      '<a class="line" href="#graphic-design">Graphic design projects</a><a href="' + slugURL(next) +
      '" class="continue">Next project<strong>' + next.name + '</strong></a>';
    pictures = [];
    function art(pic) {
      const i = pictures.push(pic) - 1;
      return '<button class="art" type="button" aria-label="Enlarge image — ' + pic[1] + '" data-photo="' + i + '" data-cursor="Zoom">' + photo(pic, i > 0) + '</button>';
    }
    function plate(group, pic, i) {
      const caption = group.captions?.[i];
      if (!caption) return art(pic);
      return '<figure>' + art(pic) + '<figcaption><h3>' + caption[0] +
        '</h3><p>' + caption[1] + '</p></figcaption></figure>';
    }
    $(".viewer-head strong").textContent = p.name;
    detail.dataset.project = p.slug;
    detail.innerHTML = '<div class="intro"><div class="brief">' +
      '<div class="metadata"><strong>' + p.field + '</strong><span>' + type(p) + '</span></div>' +
      '<h1>' + p.name + '</h1><h2>' + p.byline + '</h2>' +
      (p === feature ? $(".cover .results").outerHTML : "") +
      p.text.map(t => '<p>' + t + '</p>').join("") + '<span class="format">' + p.format + '</span></div>' + art(p.cover) + '</div>' +
      screenings + p.groups.map(g => '<section class="process"><div class="notes"><h2>' + g.title + '</h2><p>' + g.body + '</p></div>' +
        '<div class="images ' + g.layout + '">' + g.images.map((pic,i) => plate(g,pic,i)).join("") + '</div></section>').join("") +
      '<div class="end-links">' + endLinks + '</div>';
  }

  const nav = $$("nav a");
  const bar = $("#mast");
  let active, visibleView, topOfWork = 0;
  function mark(name) {
    if (active === name) return;
    active = name;
    nav.forEach(link => {
      if (link.hash === "#" + name) link.setAttribute("aria-current","page");
      else link.removeAttribute("aria-current");
    });
  }
  function onScroll() {
    if (visibleView === "home") mark(window.scrollY >= topOfWork - 8 ? "projects" : "home");
  }
  function measure() {
    if (visibleView === "home") topOfWork = Math.max(0, work.getBoundingClientRect().top + window.scrollY - bar.offsetHeight);
    onScroll();
  }
  function navigate(hash, pop = false, initial = false) {
    let path = hash.replace(/^#\/?/, "");
    const item = projects.find(p => path === "projects/" + p.slug);
    if (!item && !["home","about","projects","graphic-design","contact"].includes(path)) path = "home";
    const view = item ? "detail" : path === "projects" ? "home" : path;
    const smooth = !initial && !pop && visibleView === "home" && view === "home" && !reduce.matches;
    if (viewer.open) viewer.close();
    if (screening.open) screening.close();
    if (item) makeCase(item);
    const changed = view !== visibleView;
    visibleView = view;
    $$("main > .view").forEach(el => { el.hidden = el.id !== view; });
    root.classList.toggle("contact", view === "contact");
    $('meta[name=theme-color]').content = view === "contact" ? "#fa3d19" : "#f6f5f1";
    document.title = path === "home" ? homeTitle :
      (item ? item.name : path === "graphic-design" ? "Graphic design projects" : path[0].toUpperCase() + path.slice(1)) + " — Aris Velonis";
    if (changed || item) resetScene();
    mark(item || path === "graphic-design" ? "projects" : path);
    measure();
    const y = pop && Number.isFinite(history.state?.y) ? history.state.y : path === "projects" ? topOfWork : 0;
    window.scrollTo({top:y,behavior:smooth ? "smooth" : "instant"});
    if (!initial) (path === "projects" ? work : $("#content")).focus({preventScroll:true});
    if (pop && history.state?.tile) {
      const previous = grid.querySelector('[data-slug="' + history.state.tile + '"]');
      previous?.focus({preventScroll:true});
    }
    offCursor();
  }
  history.scrollRestoration = "manual";
  window.addEventListener("scroll",onScroll,{passive:true});
  window.addEventListener("resize",measure);
  window.addEventListener("popstate", () => navigate(location.hash,true));
  document.addEventListener("click", e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.defaultPrevented || e.button !== 0) return;
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    if (link.hash === "#content") {
      e.preventDefault();
      $("#content").focus({preventScroll:true});
      return;
    }
    e.preventDefault();
    if (location.hash !== link.hash) {
      history.replaceState({y:window.scrollY, tile:link.dataset.slug || null},"",location.href);
      history.pushState({},"",link.hash);
    }
    navigate(link.hash);
  });

  const copy = $("#copy");
  let copyTimer;
  copy.onclick = async () => {
    const el = $(".email");
    const email = el.textContent;
    let ok = false;
    try {
      await navigator.clipboard.writeText(email);
      ok = true;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(el);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      try { ok = document.execCommand("copy"); } catch {}
      if (ok) selection.removeAllRanges();
    }
    copy.textContent = ok ? "Email copied" : "Email selected";
    clearTimeout(copyTimer);
    copyTimer = setTimeout(()=> {copy.textContent = "Copy email";},2300);
  };

  // Pointer and collage motion on Home and Contact.
  const pointer = $("#pointer"), label = pointer.firstElementChild;
  let aimX=0, aimY=0, dx=0, dy=0, scene=null, animation=0;
  function offCursor() {
    root.classList.remove("tracking");
    pointer.className = "";
    label.textContent = "";
    aimX = aimY = 0;
  }
  function follow(e) {
    if (screening.open || e.target.closest("video")) { offCursor(); return; }
    if (e.pointerType === "touch" || !fine.matches || reduce.matches || viewer.open) return;
    const x = e.clientX, y = e.clientY;
    root.classList.add("tracking");
    pointer.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    const action = e.target.closest("a,button");
    const text = action?.dataset.cursor || "";
    const shape = text ? "view" : action ? "action" : "";
    if (pointer.className !== shape) pointer.className = shape;
    if (label.textContent !== text) label.textContent = text;
    aimX = x / innerWidth - .5;
    aimY = y / innerHeight - .5;
  }
  function resetScene() {
    cancelAnimationFrame(animation);
    scene = section(visibleView).querySelector(".scene");
    if (!scene) return;
    dx = dy = aimX = aimY = 0;
    scene.removeAttribute("style");
    if (!reduce.matches) animation = requestAnimationFrame(moveScene);
  }
  function moveScene(now) {
    if (!scene || reduce.matches) return;
    if (visibleView === "contact" || scrollY < scene.parentElement.offsetHeight) {
      dx += (aimX - dx)*.07;
      dy += (aimY - dy)*.07;
      const t = now * .001;
      const direction = visibleView === "contact" ? -1 : 1;
      const x = direction * (dx*3.4 + Math.sin(t*.85)*.64);
      const y = dy * 2.4 + Math.cos(t*1.15)*.64;
      scene.style.setProperty("--move-x", x.toFixed(3) + "vw");
      scene.style.setProperty("--move-y", y.toFixed(3) + "vw");
      scene.style.setProperty("--hand-x", (-x*.26).toFixed(3) + "vw");
      scene.style.setProperty("--hand-y", (-y*.31).toFixed(3) + "vw");
    }
    animation = requestAnimationFrame(moveScene);
  }
  document.addEventListener("pointermove",follow,{passive:true});
  document.addEventListener("pointerout",e=> { if (!e.relatedTarget) offCursor(); });
  window.addEventListener("blur",offCursor);
  document.addEventListener("keydown",e=> { if(e.key === "Tab") offCursor(); });
  reduce.addEventListener("change",()=>{offCursor();resetScene()});
  navigate(location.hash, false, true);
})();
