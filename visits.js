/* Counts visits for Tuhin's private dashboard: the city, the device, where the
   visit came from and which films were opened. No cookies, no names, no IP
   addresses kept. The browser remembers only that it has been here before, so
   people can be counted as well as visits. ?for=NAME on a link says who it was sent to; ?me stops
   counting this browser, ?me=off starts again. */
(() => {
  const TO = "https://subhratuhin-site.tuhin-visits.workers.dev/hi", q = new URLSearchParams(location.search);
  /* Some in-app browsers switch storage off: count the visit anyway */
  const box = n => { try { window[n].setItem("t", 1); window[n].removeItem("t"); return window[n]; } catch { return { setItem(k, v) { this[k] = v; }, removeItem(k) { delete this[k]; } }; } };
  const s = box("sessionStorage"), l = box("localStorage"), ready = f => document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", f) : f();
  const to = s.visitsTo || (location.hostname === "subhratuhinn.github.io" ? TO : "");
  if (q.has("me")) {
    const off = q.get("me") === "off", note = document.createElement("p");
    off ? l.removeItem("mine") : l.setItem("mine", 1);
    note.className = "toast"; note.setAttribute("role", "status");
    note.textContent = off ? "Visits from this browser are counted again." : "Visits from this browser are no longer counted.";
    ready(() => { document.body.append(note); setTimeout(() => note.remove(), 6000); });
  }
  if (q.has("for")) s.tag = q.get("for").slice(0, 40);
  if (q.has("me") || q.has("for")) { q.delete("me"); q.delete("for"); history.replaceState(null, "", location.pathname + (`${q}` ? `?${q}` : "") + location.hash); }
  if (!to || l.mine || navigator.webdriver) return;

  /* One visit lasts until half an hour has gone by without it */
  if (!s.visit || Date.now() - s.last > 18e5) { s.visit = crypto.randomUUID ? crypto.randomUUID() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)); s.active = 0; s.been = "[]"; s.fresh = l instanceof Storage ? +!l.known : ""; l.known = 1; }
  let ref = ""; try { ref = new URL(document.referrer).hostname; } catch {}
  if (ref === location.hostname) ref = "";
  let section = "Opening films", acts = [], moved = Date.now(), mark = Date.now(), soon;
  const been = new Set(JSON.parse(s.been));
  const send = away => {
    const now = Date.now();
    s.active = +s.active + Math.min(20, (now - mark) / 1000); mark = s.last = now;
    const body = JSON.stringify({ id: s.visit, ref, tag: s.tag || "", fresh: s.fresh, touch: navigator.maxTouchPoints, section, active: Math.round(s.active), away, acts: acts.splice(0, 20) });
    if (!navigator.sendBeacon?.(to, body)) fetch(to, { method: "POST", body, mode: "no-cors", keepalive: true }).catch(() => {});
  };
  const later = () => { clearTimeout(soon); soon = setTimeout(send, 900, 0); };
  const did = (kind, what) => { if (what) { acts.push([kind, what]); later(); } };

  /* Which part of the page is in the middle of the screen */
  const parts = { hero: "Opening films", who: "Who am I", experience: "Work experience", what: "Mini-documentaries", brands: "Films for brands", localhost: "Localhost", school: "Dhandha School", resources: "Playlists and records", contact: "Contact" };
  const eye = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    section = parts[e.target.id];
    if (been.has(section)) return later();
    been.add(section); s.been = JSON.stringify([...been]); did("section", section);
  }), { rootMargin: "-49% 0px -49% 0px" });
  ready(() => Object.keys(parts).forEach(id => { const el = document.getElementById(id); if (el) eye.observe(el); }));

  document.addEventListener("click", e => {
    const film = e.target.closest("[data-film]"), list = e.target.closest("[data-list]"), a = e.target.closest("a[href^=http]");
    if (film) did("film", FILMS[film.dataset.film]?.name);
    else if (list) did("list", PLAYLISTS[list.dataset.list]?.name);
    else if (a) did("link", a.getAttribute("aria-label") || a.innerText.trim().split("\n")[0] || a.hostname);
    else if (e.target.closest("#play, #start, #platter, #skip, #back")) setTimeout(() => { if (document.getElementById("play").getAttribute("aria-label") === "Pause") did("song", document.getElementById("song-title").textContent); }, 700);
  }, true);

  ["pointermove", "pointerdown", "keydown", "scroll", "touchstart"].forEach(n => addEventListener(n, () => { moved = Date.now(); }, { passive: true }));
  document.addEventListener("visibilitychange", () => { if (document.hidden) send(1); else { mark = moved = Date.now(); send(0); } });
  addEventListener("pagehide", () => { if (!document.hidden) send(1); });
  /* Every 15 seconds while the page is in view, until ten minutes pass with no movement */
  setInterval(() => { if (!document.hidden && Date.now() - moved < 6e5) send(0); else mark = Date.now(); }, 15000);
  /* The first count goes out at once, before the films load */
  send(0);
})();
