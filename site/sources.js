export const championship = "https://www.ohsaa.org/Sports-Tournaments/Football/Football-2026/2026-OHSAA-Football-Tournament-Coverage";
export const ohioFinals = [
  ["II", "Dec. 3 · 7:00 PM", "Bishop Watterson 54 · Cincinnati Anderson 20", true],
  ["V", "Dec. 4 · 10:30 AM", "Ironton vs. Perry"],
  ["III", "Dec. 4 · 3:00 PM", "Tipp City Tippecanoe vs. Youngstown Ursuline"],
  ["I", "Dec. 4 · 7:30 PM", "Cincinnati Princeton vs. Lakewood St. Edward"],
  ["VII", "Dec. 5 · 10:30 AM", "Marion Local vs. Danville"],
  ["VI", "Dec. 5 · 3:00 PM", "Canfield South Range vs. Liberty Center"],
  ["IV", "Dec. 5 · 7:30 PM", "Gnadenhutten Indian Valley vs. Shelby"]
];
const greenville = "https://www.greenvillegreenwavesports.com/";
const sportBusy = "https://www.sportbusy.com";
const daily = league => sportBusy + "/embed?hideEvents=1&league=" + league;
const season = league => sportBusy + "/embed/season?tz=America%2FNew_York&league=" + league;
export const highlights = [
  ["Ohio football state finals", "Dec. 3–5, 2026 · Canton · OHSAA", championship],
  ["Greenville Green Wave", "Schedules, results and school sports news", greenville],
  ["Darke County sports", "Regional coverage from the Daily Advocate", "https://www.dailyadvocate.com/category/sports/"]
];
export const sections = {
  nfl: { label: "NFL", title: "NFL Scoreboard" },
  "nfl-status": { label: "NFL Game Day", title: "NFL Game Day", widgets: [
    ["Scores and game status", daily("nfl")]
  ], links: [
    ["Official NFL scoreboard", "Game status and schedule changes", "https://www.nfl.com/scores/"]
  ] },
  standings: { label: "NFL Standings", title: "NFL Standings" },
  cfb: { label: "NCAA Football", title: "NCAA Football", widgets: [
    ["FBS season schedule", season("cfb")],
    ["FBS scores and game status", daily("ncaaf")],
    ["FCS season schedule", season("fcs")]
  ], links: [
    ["FBS scoreboard", "Live games, results and schedule · NCAA", "https://www.ncaa.com/scoreboard/football/fbs"],
    ["FCS scoreboard", "Live games, results and schedule · NCAA", "https://www.ncaa.com/scoreboard/football/fcs"],
    ["FBS conference standings", "Conference and overall records · NCAA", "https://www.ncaa.com/standings/football/fbs"],
    ["FCS conference standings", "Conference and overall records · NCAA", "https://www.ncaa.com/standings/football/fcs"]
  ] },
  mbb: { label: "NCAA Men’s Basketball", title: "NCAA Men’s Basketball", widgets: [
    ["Division I scores and game status", daily("ncaam")],
    ["Division I season schedule", season("ncaab")]
  ], links: [
    ["Division I scoreboard", "Live games, results and schedule · NCAA", "https://www.ncaa.com/scoreboard/basketball-men/d1"],
    ["Division I conference standings", "Conference and overall records · NCAA", "https://www.ncaa.com/standings/basketball-men/d1"]
  ] },
  ohio: { label: "Ohio HS Football", title: "Ohio High School Football", links: [
    ["Official live championship scoreboard", "OHSAA live game status and results · GameDay Preps", "https://www.gamedaypreps.com/live/index.php?tournid=e9eebcef-d7c3-11f1-913c-06d927c09c2b"],
    ["Ohio live scoreboard", "Statewide scores · OHSFB / ScoreStream", "https://ohsfb.com/live-scoreboard"],
    ["Greenville varsity football", "Green Wave schedule and scores", greenville + "sport/football/boys/?tab=schedule"],
    ["OHSAA football tournaments", "Playoff brackets and championship results", "https://www.ohsaa.org/sports/football/tournaments"]
  ] },
  guide: { label: "Watch Guide", title: "Greenville Watch Guide", widgets: [
    ["Today’s sports schedule", sportBusy + "/embed?hideEvents=1"],
    ["NFL schedule", daily("nfl")],
    ["College football schedule", season("cfb")],
    ["Men’s college basketball schedule", daily("ncaam")]
  ], links: [
    ["Greenville, OH TV listings", "Local over-the-air, cable and streaming lineups · TV Passport", "https://www.tvpassport.com/lineups/browse/us/oh/38918/greenville"],
    ["Weekly NFL TV coverage maps", "Check the Dayton market for Sunday CBS and FOX assignments · 506 Sports", "https://506sports.com/"],
    ["Sports on TV today", "National channel and streaming information · SportBusy", sportBusy + "/sports-on-tv-today/"],
    ["NFL TV and streaming", "League viewing options and local coverage information", "https://www.nfl.com/ways-to-watch/"],
    ["Ohio state finals on Spectrum", "Spectrum News 1 and streaming coverage · OHSAA", championship],
    ["OHSAA.tv", "Ohio postseason streaming", "https://ohsaa.tv/"],
    ["Green Wave broadcasts", "School streaming schedule", greenville + "broadcasts"],
    ["WTGR 97.5 FM", "Local radio and regional high school play-by-play", "https://wtgr.com/"]
  ] },
  live: { label: "Live Now", title: "Live Scores", widgets: [["Games in progress", sportBusy + "/embed/live"]], links: [
    ["NFL live scores", "NFL scoreboard and current game status", "https://www.nfl.com/scores/"],
    ["Ohio championship live scores", "OHSAA coverage and official live statistics", championship]
  ] },
  favorites: { label: "★ Favorites", title: "Favorite Teams" }
};
export const divisions = {
  "AFC East": ["BUF", "MIA", "NE", "NYJ"], "AFC North": ["BAL", "CIN", "CLE", "PIT"],
  "AFC South": ["HOU", "IND", "JAX", "TEN"], "AFC West": ["DEN", "KC", "LAC", "LV"],
  "NFC East": ["DAL", "NYG", "PHI", "WAS"], "NFC North": ["CHI", "DET", "GB", "MIN"],
  "NFC South": ["ATL", "CAR", "NO", "TB"], "NFC West": ["ARI", "LA", "SEA", "SF"]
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
