export const championship = "https://www.ohsaa.org/Sports-Tournaments/Football/Football-2026/2026-OHSAA-Football-Tournament-Coverage";
const greenville = "https://www.greenvillegreenwavesports.com/";
export const highlights = [
  ["Ohio football state finals", "Dec. 3–5, 2026 · Canton · OHSAA", championship],
  ["Greenville Green Wave", "Schedules, results and school sports news", greenville],
  ["Darke County sports", "Regional coverage from the Daily Advocate", "https://www.dailyadvocate.com/category/sports/"]
];
export const sections = {
  nfl: { label: "NFL", title: "NFL Scoreboard" },
  cfb: { label: "NCAA Football", title: "NCAA Football", links: [
    ["FBS scoreboard", "Live games, results and schedule · NCAA", "https://www.ncaa.com/scoreboard/football/fbs"],
    ["FCS scoreboard", "Live games, results and schedule · NCAA", "https://www.ncaa.com/scoreboard/football/fcs"]
  ] },
  mbb: { label: "NCAA Men’s Basketball", title: "NCAA Men’s Basketball", links: [
    ["Division I scoreboard", "Live games, results and schedule · NCAA", "https://www.ncaa.com/scoreboard/basketball-men/d1"]
  ] },
  ohio: { label: "Ohio HS Football", title: "Ohio High School Football", links: [
    ...highlights.slice(0, 1),
    ["Ohio live scoreboard", "Statewide scores · OHSFB / ScoreStream", "https://ohsfb.com/live-scoreboard"],
    ["Greenville varsity football", "Green Wave schedule and scores", greenville + "sport/football/boys/?tab=schedule"],
    ["OHSAA football tournaments", "Playoff brackets and championship results", "https://www.ohsaa.org/sports/football/tournaments"]
  ] },
  guide: { label: "Watch Guide", title: "Greenville Watch Guide", links: [
    ["Greenville, OH TV listings", "Local over-the-air, cable and streaming lineups · TV Passport", "https://www.tvpassport.com/lineups/browse/us/oh/38918/greenville"],
    ["Ohio state finals on Spectrum", "Spectrum News 1 and streaming coverage · OHSAA", championship],
    ["Green Wave broadcasts", "School streaming schedule", greenville + "broadcasts"],
    ["WTGR 97.5 FM", "Local radio and regional high school play-by-play", "https://wtgr.com/"]
  ] },
  favorites: { label: "★ Favorites", title: "Favorite Teams" }
};
export const teams = {
  ARI:"Arizona Cardinals", ATL:"Atlanta Falcons", BAL:"Baltimore Ravens", BUF:"Buffalo Bills",
  CAR:"Carolina Panthers", CHI:"Chicago Bears", CIN:"Cincinnati Bengals", CLE:"Cleveland Browns",
  DAL:"Dallas Cowboys", DEN:"Denver Broncos", DET:"Detroit Lions", GB:"Green Bay Packers", HOU:"Houston Texans",
  IND:"Indianapolis Colts", JAX:"Jacksonville Jaguars", KC:"Kansas City Chiefs", LA:"Los Angeles Rams",
  LAC:"Los Angeles Chargers", LV:"Las Vegas Raiders", MIA:"Miami Dolphins", MIN:"Minnesota Vikings",
  NE:"New England Patriots", NO:"New Orleans Saints", NYG:"New York Giants", NYJ:"New York Jets",
  PHI:"Philadelphia Eagles", PIT:"Pittsburgh Steelers", SEA:"Seattle Seahawks", SF:"San Francisco 49ers",
  TB:"Tampa Bay Buccaneers", TEN:"Tennessee Titans", WAS:"Washington Commanders"
};
