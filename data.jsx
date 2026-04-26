// data.jsx — fixtures for Pickr prototype

const MEMBERS = [
  { id: 'yo', initials: 'YO', name: 'You',    color: '#ff8a5b', ready: true  },
  { id: 'cb', initials: 'CB', name: 'Casey',  color: '#7ec8ff', ready: false },
  { id: 'mg', initials: 'MG', name: 'Maya',   color: '#b196ff', ready: false },
  { id: 'jp', initials: 'JP', name: 'Jordan', color: '#7be0b3', ready: false },
];

// Per-content-type vocabularies
const GENRES_BY_TYPE = {
  Movies:        ['Comedy', 'Thriller', 'Drama', 'Action', 'Horror', 'Romance', 'Sci-Fi', 'Animation', 'Documentary'],
  'TV Shows':    ['Comedy', 'Drama', 'Thriller', 'Reality', 'Sci-Fi', 'Animation', 'Crime', 'Sitcom', 'Mini-series'],
  Music:         ['Pop', 'Indie', 'Hip-Hop', 'R&B', 'Rock', 'Electronic', 'Jazz', 'Folk', 'Classical'],
  Documentaries: ['Nature', 'True Crime', 'History', 'Science', 'Music', 'Sports', 'Politics', 'Food', 'Art'],
};
const DEALBREAKERS_BY_TYPE = {
  Movies:        ['Horror', 'Subtitles', 'Heavy Violence', 'Strong Language', 'Sexual Content', 'Animals in Peril'],
  'TV Shows':    ['Horror', 'Subtitles', 'Heavy Violence', 'Strong Language', 'Cliffhangers', 'Reality TV'],
  Music:         ['Explicit lyrics', 'Slow tempo', 'Loud / abrasive', 'Sad themes', 'Holiday tracks'],
  Documentaries: ['Animal cruelty', 'Graphic violence', 'Strong Language', 'Conspiracy framing', 'Re-enactments'],
};
const SERVICES_BY_TYPE = {
  Movies:        ['Netflix', 'Hulu', 'HBO Max', 'Disney+', 'Prime Video', 'Apple TV+', 'Peacock'],
  'TV Shows':    ['Netflix', 'Hulu', 'HBO Max', 'Disney+', 'Prime Video', 'Apple TV+', 'Peacock'],
  Music:         ['Spotify', 'Apple Music', 'YouTube Music', 'Tidal', 'Amazon Music', 'SoundCloud'],
  Documentaries: ['Netflix', 'HBO Max', 'Prime Video', 'Apple TV+', 'PBS', 'Curiosity Stream', 'YouTube'],
};
const RATINGS_BY_TYPE = {
  Movies:        ['G / PG', 'PG-13', 'R', 'NC-17'],
  'TV Shows':    ['TV-G', 'TV-PG', 'TV-14', 'TV-MA'],
  Music:         ['Clean', 'Explicit OK'],
  Documentaries: ['G / PG', 'PG-13', 'R'],
};

// Defaults so any old refs still resolve (Movies vocabulary)
const GENRES = GENRES_BY_TYPE.Movies;
const DEALBREAKERS = DEALBREAKERS_BY_TYPE.Movies;
const SERVICES = SERVICES_BY_TYPE.Movies;
const RATINGS = RATINGS_BY_TYPE.Movies;

// Made-up titles to avoid recreating real branded artwork
const RECS_BY_TYPE = {
  Movies: [
    { id: 'm1', title: 'The Quiet Atlas',  year: 2023, runtime: '1h 48m', rating: 'PG-13',
      genres: ['Comedy', 'Drama'], match: 92, services: ['Netflix'], posterHue: 18,
      why: 'Matches Casey & Maya\'s comedy mood, on Netflix, under 2hr.' },
    { id: 'm2', title: 'Ember & Iron',     year: 2021, runtime: '2h 04m', rating: 'R',
      genres: ['Thriller'], match: 78, services: ['Hulu'], posterHue: 220,
      why: 'High intensity match — Jordan\'s pick of the bunch.' },
    { id: 'm3', title: 'Slow Sunday',      year: 2023, runtime: '1h 31m', rating: 'PG-13',
      genres: ['Comedy'], match: 71, services: ['Netflix'], posterHue: 140,
      why: 'Light & fun — fits the group\'s mood intensity (4/10).' },
    { id: 'm4', title: 'Northwind',        year: 2019, runtime: '1h 55m', rating: 'R',
      genres: ['Drama'], match: 63, services: ['Prime Video'], posterHue: 280,
      why: 'Drama lean from Maya. Skips Casey\'s "heavy" deal-breaker.' },
    { id: 'm5', title: 'Paper Lanterns',   year: 2022, runtime: '1h 22m', rating: 'PG',
      genres: ['Animation'], match: 55, services: ['Disney+'], posterHue: 50,
      why: 'Animation wildcard — gentle, broadly liked.' },
  ],
  'TV Shows': [
    { id: 't1', title: 'Field & Static',   year: 2024, runtime: '4 seasons', rating: 'TV-14',
      genres: ['Drama', 'Comedy'], match: 94, services: ['HBO Max'], posterHue: 200,
      why: 'Comedy-drama hybrid that fits the group\'s mood + binge-friendly.' },
    { id: 't2', title: 'Glass House Rules',year: 2023, runtime: '2 seasons', rating: 'TV-MA',
      genres: ['Thriller', 'Drama'], match: 81, services: ['Netflix'], posterHue: 340,
      why: 'Tense ensemble — Jordan\'s thriller lean, no horror.' },
    { id: 't3', title: 'Lemon Pepper',     year: 2024, runtime: '1 season', rating: 'TV-PG',
      genres: ['Sitcom', 'Comedy'], match: 73, services: ['Hulu'], posterHue: 50,
      why: '22-min episodes — easy night, light tone.' },
    { id: 't4', title: 'The Mendel Line',  year: 2022, runtime: '6 episodes', rating: 'TV-MA',
      genres: ['Sci-Fi', 'Mini-series'], match: 66, services: ['Apple TV+'], posterHue: 250,
      why: 'Limited series — good for one-night commitment.' },
    { id: 't5', title: 'After Hours, OK',  year: 2021, runtime: '3 seasons', rating: 'TV-14',
      genres: ['Drama'], match: 58, services: ['Prime Video'], posterHue: 10,
      why: 'Slower drama — comfort rewatch energy.' },
  ],
  Music: [
    { id: 's1', title: 'Salt & Citrus',    year: 2024, runtime: '47 min', rating: 'Clean',
      genres: ['Indie', 'Pop'], match: 90, services: ['Spotify'], posterHue: 30,
      why: 'Upbeat indie — light mood, group consensus on Spotify.' },
    { id: 's2', title: 'Velvet Static',    year: 2023, runtime: '38 min', rating: 'Explicit OK',
      genres: ['R&B'], match: 82, services: ['Apple Music'], posterHue: 320,
      why: 'Smooth R&B — Maya\'s pick, mid-tempo.' },
    { id: 's3', title: 'Slow Highway',     year: 2024, runtime: '52 min', rating: 'Clean',
      genres: ['Folk', 'Indie'], match: 74, services: ['Spotify'], posterHue: 130,
      why: 'Folk wind-down — fits the calm mood intensity.' },
    { id: 's4', title: 'Paperback Pulse',  year: 2022, runtime: '41 min', rating: 'Explicit OK',
      genres: ['Hip-Hop'], match: 65, services: ['Tidal'], posterHue: 270,
      why: 'Hip-hop wildcard — Jordan\'s contribution.' },
    { id: 's5', title: 'Cobalt Hour',      year: 2024, runtime: '34 min', rating: 'Clean',
      genres: ['Electronic'], match: 58, services: ['YouTube Music'], posterHue: 220,
      why: 'Ambient electronic — background-friendly.' },
  ],
  Documentaries: [
    { id: 'd1', title: 'The Salt Coast',   year: 2024, runtime: '1h 36m', rating: 'PG',
      genres: ['Nature'], match: 89, services: ['Netflix'], posterHue: 195,
      why: 'Nature doc — broad appeal, no graphic content.' },
    { id: 'd2', title: 'Quiet Engines',    year: 2023, runtime: '1h 52m', rating: 'PG-13',
      genres: ['Science', 'History'], match: 79, services: ['Apple TV+'], posterHue: 30,
      why: 'Science + history blend — Casey & Maya\'s overlap.' },
    { id: 'd3', title: 'Mile Marker 4',    year: 2024, runtime: '4 episodes', rating: 'PG-13',
      genres: ['True Crime'], match: 72, services: ['HBO Max'], posterHue: 0,
      why: 'True crime — Jordan\'s pick, no re-enactments.' },
    { id: 'd4', title: 'Ferment',          year: 2022, runtime: '1h 28m', rating: 'PG',
      genres: ['Food'], match: 64, services: ['Prime Video'], posterHue: 60,
      why: 'Food doc — light, non-violent, easy watch.' },
    { id: 'd5', title: 'After the Bell',   year: 2023, runtime: '1h 44m', rating: 'PG-13',
      genres: ['Sports'], match: 56, services: ['Peacock'], posterHue: 145,
      why: 'Sports profile — group split but worth a try.' },
  ],
};

const RECS = RECS_BY_TYPE.Movies;

Object.assign(window, {
  MEMBERS,
  GENRES, DEALBREAKERS, SERVICES, RATINGS, RECS,
  GENRES_BY_TYPE, DEALBREAKERS_BY_TYPE, SERVICES_BY_TYPE, RATINGS_BY_TYPE, RECS_BY_TYPE,
});
