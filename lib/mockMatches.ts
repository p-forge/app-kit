export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  league: string;
  country: string;
  status: 'live' | 'finished';
  minute: number;
  commentary: string[];
}

const leagues = [
  { name: 'Premier League', country: 'England' },
  { name: 'La Liga', country: 'Spain' },
  { name: 'Serie A', country: 'Italy' },
  { name: 'Bundesliga', country: 'Germany' },
  { name: 'Ligue 1', country: 'France' },
];

const teams: Record<string, string[]> = {
  'Premier League': ['Arsenal', 'Chelsea', 'Liverpool', 'Man City', 'Man United', 'Tottenham'],
  'La Liga': ['Barcelona', 'Real Madrid', 'Atletico Madrid', 'Sevilla', 'Valencia', 'Villarreal'],
  'Serie A': ['Juventus', 'AC Milan', 'Inter Milan', 'Napoli', 'Roma', 'Lazio'],
  'Bundesliga': ['Bayern Munich', 'Borussia Dortmund', 'RB Leipzig', 'Leverkusen', 'Frankfurt', 'Wolfsburg'],
  'Ligue 1': ['PSG', 'Marseille', 'Lyon', 'Monaco', 'Nice', 'Lille'],
};

const commentaryTemplates = [
  'Great save by the goalkeeper!',
  'Close chance but goes wide',
  'Corner kick awarded',
  'Yellow card shown',
  'Substitution being made',
  'Free kick in dangerous position',
  'Shot blocked by defender',
  'Offside call',
  'Strong tackle in midfield',
  'Counter attack developing',
];

let matches: Match[] = [];

function generateInitialMatches(): Match[] {
  const initialMatches: Match[] = [];

  leagues.forEach((league, idx) => {
    const leagueTeams = teams[league.name];
    // Generate 2 matches per league
    for (let i = 0; i < 2; i++) {
      const homeIdx = i * 2;
      const awayIdx = i * 2 + 1;

      initialMatches.push({
        id: `match-${idx}-${i}`,
        homeTeam: leagueTeams[homeIdx],
        awayTeam: leagueTeams[awayIdx],
        homeScore: Math.floor(Math.random() * 3),
        awayScore: Math.floor(Math.random() * 3),
        league: league.name,
        country: league.country,
        status: 'live',
        minute: 15 + Math.floor(Math.random() * 60),
        commentary: [
          commentaryTemplates[Math.floor(Math.random() * commentaryTemplates.length)],
          commentaryTemplates[Math.floor(Math.random() * commentaryTemplates.length)],
        ],
      });
    }
  });

  return initialMatches;
}

export function getMatches(): Match[] {
  if (matches.length === 0) {
    matches = generateInitialMatches();
  }
  return matches;
}

export function updateMatches(): Match[] {
  matches = matches.map(match => {
    const updatedMatch = { ...match };

    // Randomly update score (10% chance)
    if (Math.random() < 0.1) {
      if (Math.random() < 0.5) {
        updatedMatch.homeScore += 1;
        updatedMatch.commentary = [
          `GOAL! ${match.homeTeam} scores! ${updatedMatch.homeScore}-${updatedMatch.awayScore}`,
          ...match.commentary.slice(0, 2),
        ];
      } else {
        updatedMatch.awayScore += 1;
        updatedMatch.commentary = [
          `GOAL! ${match.awayTeam} scores! ${updatedMatch.homeScore}-${updatedMatch.awayScore}`,
          ...match.commentary.slice(0, 2),
        ];
      }
    } else {
      // Add random commentary (30% chance)
      if (Math.random() < 0.3) {
        updatedMatch.commentary = [
          commentaryTemplates[Math.floor(Math.random() * commentaryTemplates.length)],
          ...match.commentary.slice(0, 2),
        ];
      }
    }

    // Update minute
    if (updatedMatch.status === 'live' && updatedMatch.minute < 90) {
      updatedMatch.minute += 1;
    } else if (updatedMatch.minute >= 90) {
      updatedMatch.status = 'finished';
      updatedMatch.minute = 90;
    }

    return updatedMatch;
  });

  return matches;
}
