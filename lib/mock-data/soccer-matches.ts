// Mock data generator for soccer matches

export interface SoccerMatch {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  minute: number;
  status: 'scheduled' | 'live' | 'finished';
  league: string;
  country: string;
  commentary: string[];
  lastUpdated: Date;
}

const teams = {
  england: ['Manchester United', 'Liverpool', 'Chelsea', 'Arsenal', 'Manchester City', 'Tottenham', 'Newcastle', 'West Ham'],
  spain: ['Real Madrid', 'Barcelona', 'Atletico Madrid', 'Valencia', 'Sevilla', 'Real Betis', 'Villarreal', 'Real Sociedad'],
  germany: ['Bayern Munich', 'Borussia Dortmund', 'RB Leipzig', 'Bayer Leverkusen', 'Union Berlin', 'Eintracht Frankfurt', 'Wolfsburg', 'Hoffenheim'],
  italy: ['Juventus', 'Inter Milan', 'AC Milan', 'Roma', 'Napoli', 'Lazio', 'Atalanta', 'Fiorentina'],
  france: ['PSG', 'Marseille', 'Lyon', 'Monaco', 'Lille', 'Nice', 'Lens', 'Rennes']
};

const leagues = {
  england: 'Premier League',
  spain: 'La Liga',
  germany: 'Bundesliga',
  italy: 'Serie A',
  france: 'Ligue 1'
};

const commentaryTemplates = [
  'Great save by the goalkeeper!',
  'Close shot just went wide of the post',
  'Yellow card shown for a tactical foul',
  'Corner kick awarded',
  'Free kick in a dangerous position',
  'Substitution being made',
  'VAR check in progress',
  'Excellent pass splits the defense',
  'Shot blocked by the defender',
  'Player down with an injury',
  'Offside flag raised',
  'Ball possession is evenly matched',
  'Team pushing forward for an attack',
  'Defensive line holding strong',
  'Counter-attack opportunity'
];

// Store matches in memory (resets on server restart)
let matches: SoccerMatch[] = [];
let lastMatchUpdate = new Date();

function generateMatch(id: number, country: keyof typeof teams): SoccerMatch {
  const countryTeams = teams[country];
  const homeIndex = Math.floor(Math.random() * countryTeams.length);
  let awayIndex = Math.floor(Math.random() * countryTeams.length);

  // Ensure different teams
  while (awayIndex === homeIndex) {
    awayIndex = Math.floor(Math.random() * countryTeams.length);
  }

  const isLive = Math.random() > 0.3; // 70% chance of being live
  const minute = isLive ? Math.floor(Math.random() * 90) + 1 : 0;
  const status = isLive ? 'live' : (Math.random() > 0.5 ? 'scheduled' : 'finished');

  const homeScore = status === 'scheduled' ? 0 : Math.floor(Math.random() * 4);
  const awayScore = status === 'scheduled' ? 0 : Math.floor(Math.random() * 4);

  // Generate 3-5 commentary items
  const commentaryCount = Math.floor(Math.random() * 3) + 3;
  const commentary: string[] = [];
  for (let i = 0; i < commentaryCount; i++) {
    const randomCommentary = commentaryTemplates[Math.floor(Math.random() * commentaryTemplates.length)];
    const commentMinute = Math.floor(Math.random() * minute) + 1;
    commentary.push(`${commentMinute}' - ${randomCommentary}`);
  }
  commentary.sort((a, b) => {
    const minA = parseInt(a.split("'")[0]);
    const minB = parseInt(b.split("'")[0]);
    return minB - minA; // Sort descending (most recent first)
  });

  return {
    id: `match-${id}`,
    homeTeam: countryTeams[homeIndex],
    awayTeam: countryTeams[awayIndex],
    homeScore,
    awayScore,
    minute,
    status,
    league: leagues[country],
    country: country.charAt(0).toUpperCase() + country.slice(1),
    commentary: status === 'live' ? commentary : [],
    lastUpdated: new Date()
  };
}

export function initializeMatches(): SoccerMatch[] {
  matches = [];
  let matchId = 1;

  // Generate 5-6 matches per country
  Object.keys(teams).forEach((country) => {
    const matchCount = Math.floor(Math.random() * 2) + 5; // 5-6 matches
    for (let i = 0; i < matchCount; i++) {
      matches.push(generateMatch(matchId++, country as keyof typeof teams));
    }
  });

  lastMatchUpdate = new Date();
  return matches;
}

export function getMatches(): SoccerMatch[] {
  // Initialize matches if empty
  if (matches.length === 0) {
    initializeMatches();
  }

  // Simulate updates every call (scores, minute, commentary)
  const now = new Date();
  const timeDiff = now.getTime() - lastMatchUpdate.getTime();

  // Update live matches
  matches = matches.map(match => {
    if (match.status !== 'live') return match;

    // Advance minute
    const newMinute = Math.min(90, match.minute + Math.floor(timeDiff / 10000)); // Advance 1 minute per 10 seconds

    // Random chance of goal (1% per update)
    let newHomeScore = match.homeScore;
    let newAwayScore = match.awayScore;
    const newCommentary = [...match.commentary];

    if (Math.random() < 0.01) {
      if (Math.random() > 0.5) {
        newHomeScore++;
        newCommentary.unshift(`${newMinute}' - GOAL! ${match.homeTeam} scores!`);
      } else {
        newAwayScore++;
        newCommentary.unshift(`${newMinute}' - GOAL! ${match.awayTeam} scores!`);
      }
    }

    // Random chance of new commentary (10% per update)
    if (Math.random() < 0.1) {
      const randomCommentary = commentaryTemplates[Math.floor(Math.random() * commentaryTemplates.length)];
      newCommentary.unshift(`${newMinute}' - ${randomCommentary}`);
    }

    // Keep only last 10 commentary items
    const trimmedCommentary = newCommentary.slice(0, 10);

    // Check if match finished
    const newStatus = newMinute >= 90 ? 'finished' : 'live';

    return {
      ...match,
      minute: newMinute,
      homeScore: newHomeScore,
      awayScore: newAwayScore,
      commentary: newStatus === 'live' ? trimmedCommentary : [],
      status: newStatus,
      lastUpdated: now
    };
  });

  // Randomly start a scheduled match (5% chance)
  matches = matches.map(match => {
    if (match.status === 'scheduled' && Math.random() < 0.05) {
      return {
        ...match,
        status: 'live',
        minute: 1,
        commentary: [`1' - Match has kicked off!`],
        lastUpdated: now
      };
    }
    return match;
  });

  lastMatchUpdate = now;
  return matches;
}

export function updateMatches(): SoccerMatch[] {
  return getMatches();
}