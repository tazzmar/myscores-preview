import { championship, divisions, highlights, ohioFinals, sections, teams } from "./sources.js";

const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const obs = params.has("obs");
const eastern = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", dateStyle: "short" });
const shortDate = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric" });
const checkedTime = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", dateStyle: "medium", timeStyle: "short" });
const today = () => eastern.format(new Date());
const shift = (day, days) => {
  const date = new Date(day + "T12:00:00Z");
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};
const weekStart = day => shift(day, -((new Date(day + "T12:00:00Z").getUTCDay() + 6) % 7));
function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem("myscores." + key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem("myscores." + key, JSON.stringify(value)); }
  catch { /* Preferences remain available for this session. */ }
}
let favorites = load("favorites", []);
let snapshot;
let busy = false;
let fault = false;
let renderedSection;
let theme = load("theme", matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
const sectionKey = () => Object.hasOwn(sections, location.hash.slice(1)) ? location.hash.slice(1) : "nfl";

function tag(name, value, className) {
  const node = document.createElement(name);
  if (value != null) node.textContent = value;
  if (className) node.className = className;
  return node;
}
function link(label, href, className) {
  const node = tag("a", label, className);
  node.href = href;
  return node;
}
function sourceLink([title, detail, url]) {
  const node = link(null, url, "source-link");
  node.append(tag("strong", title), tag("small", detail));
  return node;
}
function sourceWidget(widgets) {
  const panel = tag("section", null, "widget-panel");
  const frame = tag("iframe", null, "source-widget");
  frame.loading = "lazy";
  const setWidget = index => {
    const [title, url] = widgets[index];
    frame.title = title + " · SportBusy";
    frame.src = url;
  };
  if (widgets.length > 1) {
    const label = tag("label", "Show ", "widget-choice");
    const select = tag("select");
    for (const [title] of widgets) select.append(tag("option", title));
    select.onchange = () => setWidget(select.selectedIndex);
    label.append(select);
    panel.append(label);
  }
  setWidget(0);
  const credit = tag("p", "Scores and schedules by ", "muted");
  credit.append(link("SportBusy", "https://www.sportbusy.com/"));
  panel.append(frame, credit);
  return panel;
}
function standingsBoard(games, season) {
  const grid = tag("div", null, "games");
  const records = new Map(Object.keys(teams).map(code => [code, { code, w: 0, l: 0, t: 0 }]));
  for (const { away, home, awayScore, homeScore } of games) {
    if (!records.has(away) || !records.has(home)) continue;
    const awayResult = awayScore === homeScore ? "t" : awayScore > homeScore ? "w" : "l";
    const homeResult = awayResult === "t" ? "t" : awayResult === "w" ? "l" : "w";
    records.get(away)[awayResult]++;
    records.get(home)[homeResult]++;
  }
  const percentage = ({ w, l, t }) => (w + t / 2) / (w + l + t || 1);
  for (const [division, codes] of Object.entries(divisions)) {
    const table = tag("table", null, "standings-table");
    table.append(tag("caption", division));
    const header = table.createTHead().insertRow();
    for (const label of ["Team", "W", "L", "T", "Pct"]) {
      const cell = tag("th", label);
      cell.scope = "col";
      header.append(cell);
    }
    const body = table.createTBody();
    const entries = codes.map(code => records.get(code)).sort((a, b) =>
      percentage(b) - percentage(a) || teams[a.code].localeCompare(teams[b.code]));
    for (const entry of entries) {
      const row = body.insertRow();
      const team = tag("th", teams[entry.code]);
      team.scope = "row";
      row.append(team);
      for (const value of [entry.w, entry.l, entry.t, percentage(entry).toFixed(3)]) row.append(tag("td", value));
    }
    grid.append(table);
  }
  return [
    tag("p", season + " regular season · Sorted by win percentage, then team name.", "standings-note muted"),
    grid,
    sourceLink(["Official NFL standings", "League tiebreakers and playoff seeding", "https://www.nfl.com/standings/"])
  ];
}
function finalsSchedule() {
  const panel = tag("section", null, "panel finals");
  panel.append(tag("h2", "2026 State Championships"),
    tag("p", "Canton, Ohio · Snapshot verified Dec. 3, 2026 · All times Eastern", "muted"));
  const list = tag("ul");
  for (const [division, time, matchup, final] of ohioFinals) {
    const row = tag("li");
    row.append(tag("strong", "Division " + division + " · " + time),
      tag("span", (final ? "Final · " : "") + matchup));
    list.append(row);
  }
  panel.append(list, link("Official pairings and updated results ↗", championship));
  return panel;
}
function gameState(game) {
  if (game.state) return game.state;
  if (game.date > today() || (game.date === today() && (!game.time || game.time >
      new Intl.DateTimeFormat("en-GB", { timeZone: "America/New_York", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date())))) return "Upcoming";
  return "Awaiting result";
}
function gameTime(game) {
  const day = shortDate.format(new Date(game.date + "T12:00Z"));
  if (!/^\d{2}:\d{2}$/.test(game.time ?? "")) return day;
  const [hour, minute] = game.time.split(":").map(Number);
  return day + " · " + (hour % 12 || 12) + ":" + String(minute).padStart(2, "0") + (hour < 12 ? " AM" : " PM");
}
function toggleTeam(name) {
  favorites = favorites.includes(name) ? favorites.filter(team => team !== name) : [...favorites, name];
  save("favorites", favorites);
  renderFavorites();
  render();
}
function gameCard(game) {
  const card = tag("article", null, "game");
  const state = gameState(game);
  const top = tag("div", null, "game-top");
  top.append(tag("span", state, "status " + state.toLowerCase().replaceAll(" ", "-")), tag("time", gameTime(game), "game-meta"));
  card.append(top);
  for (const side of ["away", "home"]) {
    const code = game[side];
    const name = teams[code] ?? code;
    const row = tag("div", null, "team-row");
    row.append(tag("span", code, "team-code"), tag("span", name, "team-name"));
    if (!obs) {
      const star = tag("button", favorites.includes(name) ? "★" : "☆");
      star.setAttribute("aria-label", "Follow " + name);
      star.setAttribute("aria-pressed", favorites.includes(name));
      star.onclick = () => {
        const starIndex = Array.from($("content").querySelectorAll("button")).indexOf(star);
        toggleTeam(name);
        $("content").querySelectorAll("button")[starIndex]?.focus();
      };
      row.append(star);
    }
    row.append(tag("strong", game[side + "Score"] ?? "–", "score"));
    card.append(row);
  }
  const foot = tag("div", null, "game-foot");
  foot.append(link("nflverse", "https://github.com/nflverse/nflverse-data"));
  if (!obs) foot.append(link("OBS view ↗", "?obs=" + encodeURIComponent(game.id)));
  else if (snapshot.updatedAt) foot.append(tag("span", "Source " + checkedTime.format(new Date(snapshot.updatedAt)) + " ET"));
  card.append(foot);
  return card;
}
function renderFavorites() {
  $("favorites").replaceChildren(...favorites.map(name => {
    const button = tag("button", name + " ×");
    button.setAttribute("aria-label", "Remove " + name);
    button.onclick = () => { toggleTeam(name); $("team").focus(); };
    return button;
  }));
}
function render() {
  if (obs) {
    const id = params.get("obs");
    const game = snapshot?.games.find(item => item.id === id);
    const nodes = [game ? gameCard(game) : tag("div", busy ? "Loading scoreboard…" : "Scoreboard unavailable", "game")];
    if (game && fault) nodes.push(tag("p", "Showing last available snapshot", "game"));
    $("overlay-content").replaceChildren(...nodes);
    return;
  }
  const key = sectionKey();
  const section = sections[key];
  for (const button of $("nav").children) button.setAttribute("aria-current", String(button.dataset.section === key));
  $("title").textContent = section.title;
  $("refresh").hidden = Boolean(section.links);
  $("filters").hidden = Boolean(section.links) || key === "standings";
  if (section.links) {
    $("freshness").textContent = key === "guide" ? "Find game times here and confirm Greenville-area channels and streaming availability with your provider." :
      section.widgets ? "Scores and times update in the provider’s widget." : "Open a source for current scores and schedules.";
    if (renderedSection !== key) {
      const nodes = section.links.map(sourceLink);
      if (key === "ohio") nodes.unshift(finalsSchedule());
      if (section.widgets) nodes.splice(key === "guide" ? 2 : 0, 0, sourceWidget(section.widgets));
      $("content").replaceChildren(...nodes);
    }
    renderedSection = key;
    return;
  }
  renderedSection = key;
  const stamp = snapshot?.updatedAt ?? snapshot?.checkedAt;
  const freshness = stamp ? (snapshot.updatedAt ? "Source updated " : "Snapshot checked ") + checkedTime.format(new Date(stamp)) + " ET" : "";
  $("freshness").textContent = fault ? "Refresh unavailable. " + (stamp ? "Showing last snapshot · " + freshness : "Try again shortly.") :
    freshness ? freshness + " · nflverse schedules and final scores" : "Loading NFL schedule…";
  if (key === "standings") {
    const regularSeason = (snapshot?.games ?? []).filter(game => game.type === "REG");
    const season = Math.max(...regularSeason.map(game => game.season));
    const finals = regularSeason.filter(game => game.season === season && game.state === "Final");
    $("content").replaceChildren(...(Number.isFinite(season) ? standingsBoard(finals, season) :
      [tag("p", fault ? "NFL standings are unavailable." : snapshot ?
        "Standings will appear with the next NFL snapshot." : "Loading NFL standings…", "empty")]));
    return;
  }
  const start = weekStart($("date").value || today());
  const end = shift(start, 7);
  const selectedState = $("state").value;
  const games = (snapshot?.games ?? []).filter(game => game.date >= start && game.date < end &&
    (key !== "favorites" || [game.away, game.home].some(code => favorites.includes(teams[code] ?? code))) &&
    (!selectedState || gameState(game) === selectedState));
  if (!games.length) {
    const message = !snapshot ? (fault ? "NFL data is unavailable." : "Loading games…") :
      key === "favorites" && !favorites.length ? "Add a team to follow its NFL games." :
      ["Live", "Postponed"].includes(selectedState) ? "The nflverse schedule feed does not report live or postponed states." :
      "No matching games this week.";
    const elements = [tag("p", message, "empty")];
    if (key === "favorites" && favorites.length) elements.push(tag("p", "For college and high school favorites, use the source links in their respective tabs.", "muted"));
    $("content").replaceChildren(...elements);
    return;
  }
  games.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const grid = tag("div", null, "games");
  grid.append(...games.map(gameCard));
  $("content").replaceChildren(grid);
}
async function refresh() {
  if (busy) return;
  busy = true;
  $("refresh").disabled = true;
  $("refresh").textContent = "Refreshing…";
  try {
    const response = await fetch("./nfl.json", { cache: "no-cache", signal: AbortSignal.timeout(12000) });
    if (!response.ok) throw new Error("Snapshot HTTP " + response.status);
    const data = await response.json();
    if (!Array.isArray(data.games) || !data.games.length || !Number.isFinite(Date.parse(data.checkedAt)) ||
        (data.updatedAt && !Number.isFinite(Date.parse(data.updatedAt)))) throw new Error("Invalid snapshot");
    snapshot = data;
    fault = false;
  } catch {
    fault = true;
  } finally {
    busy = false;
    $("refresh").disabled = false;
    $("refresh").textContent = "↻ Refresh";
    render();
  }
}
function applyTheme() {
  document.documentElement.dataset.theme = theme;
  $("theme").textContent = theme === "dark" ? "Light mode" : "Dark mode";
}
document.body.classList.toggle("obs", obs);
applyTheme();
if (!obs) {
  for (const [key, section] of Object.entries(sections)) {
    const button = tag("button", section.label);
    button.dataset.section = key;
    button.onclick = () => { location.hash = key; };
    $("nav").append(button);
  }
  $("highlights").append(...highlights.map(sourceLink));
  $("team-list").append(...Object.values(teams).sort().map(team => { const option = tag("option"); option.value = team; return option; }));
  $("date").value = weekStart(today());
  $("date").onchange = render;
  $("state").onchange = render;
  $("previous").onclick = () => { $("date").value = shift(weekStart($("date").value || today()), -7); render(); };
  $("next").onclick = () => { $("date").value = shift(weekStart($("date").value || today()), 7); render(); };
  $("theme").onclick = () => { theme = theme === "dark" ? "light" : "dark"; save("theme", theme); applyTheme(); };
  $("favorite-form").onsubmit = event => {
    event.preventDefault();
    const entry = $("team").value.trim();
    const name = teams[entry.toUpperCase()] ?? Object.values(teams).find(team => team.toLowerCase() === entry.toLowerCase()) ?? entry;
    if (name && !favorites.some(team => team.toLowerCase() === name.toLowerCase())) toggleTeam(name);
    $("team").value = "";
  };
  $("refresh").onclick = refresh;
  addEventListener("hashchange", render);
  renderFavorites();
}
render();
refresh();
setInterval(() => { if (obs || !document.hidden) refresh(); }, 60000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });
