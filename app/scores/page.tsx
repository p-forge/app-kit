"use client";

import { useState, useEffect } from "react";

interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  league: string;
  country: string;
  status: "live" | "finished";
  minute: number;
  commentary: string[];
}

export default function ScoresPage() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [followedMatchIds, setFollowedMatchIds] = useState<Set<string>>(new Set());
  const [selectedLeague, setSelectedLeague] = useState<string>("all");
  const [selectedCountry, setSelectedCountry] = useState<string>("all");

  // Fetch matches
  const fetchMatches = async () => {
    try {
      const response = await fetch("/api/matches");
      const data = await response.json();
      setMatches(data.matches);
    } catch (error) {
      console.error("Failed to fetch matches:", error);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchMatches();
  }, []);

  // Poll every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchMatches();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // Toggle follow
  const toggleFollow = (matchId: string) => {
    setFollowedMatchIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(matchId)) {
        newSet.delete(matchId);
      } else {
        newSet.add(matchId);
      }
      return newSet;
    });
  };

  // Get unique leagues and countries
  const leagues = Array.from(new Set(matches.map((m) => m.league)));
  const countries = Array.from(new Set(matches.map((m) => m.country)));

  // Filter matches
  const filteredMatches = matches.filter((match) => {
    const leagueMatch = selectedLeague === "all" || match.league === selectedLeague;
    const countryMatch = selectedCountry === "all" || match.country === selectedCountry;
    return leagueMatch && countryMatch;
  });

  // Get followed matches
  const followedMatches = filteredMatches.filter((match) =>
    followedMatchIds.has(match.id)
  );

  // Get other matches
  const otherMatches = filteredMatches.filter(
    (match) => !followedMatchIds.has(match.id)
  );

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1>Soccer Scores MVP</h1>

      {/* Filters */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <div>
          <label htmlFor="league-filter">League: </label>
          <select
            id="league-filter"
            value={selectedLeague}
            onChange={(e) => setSelectedLeague(e.target.value)}
          >
            <option value="all">All Leagues</option>
            {leagues.map((league) => (
              <option key={league} value={league}>
                {league}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="country-filter">Country: </label>
          <select
            id="country-filter"
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
          >
            <option value="all">All Countries</option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        <button onClick={fetchMatches}>Refresh Now</button>
      </div>

      {/* Followed Matches Section */}
      {followedMatches.length > 0 && (
        <div style={{ marginBottom: "40px" }}>
          <h2>My Matches</h2>
          <div>
            {followedMatches.map((match) => (
              <MatchCard
                key={match.id}
                match={match}
                isFollowed={true}
                onToggleFollow={toggleFollow}
              />
            ))}
          </div>
        </div>
      )}

      {/* All Matches Section */}
      <div>
        <h2>All Matches</h2>
        {otherMatches.length === 0 ? (
          <p>No matches found</p>
        ) : (
          <div>
            {otherMatches.map((match) => (
              <MatchCard
                key={match.id}
                match={match}
                isFollowed={false}
                onToggleFollow={toggleFollow}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function MatchCard({
  match,
  isFollowed,
  onToggleFollow,
}: {
  match: Match;
  isFollowed: boolean;
  onToggleFollow: (matchId: string) => void;
}) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        marginBottom: "10px",
        backgroundColor: "#f9f9f9",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: "12px", color: "#666", marginBottom: "5px" }}>
            {match.league} ({match.country}) - {match.status === "live" ? `${match.minute}'` : "FT"}
          </div>
          <div style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "10px" }}>
            {match.homeTeam} {match.homeScore} - {match.awayScore} {match.awayTeam}
          </div>
        </div>
        <button onClick={() => onToggleFollow(match.id)}>
          {isFollowed ? "Unfollow" : "Follow"}
        </button>
      </div>

      {/* Commentary */}
      <div style={{ marginTop: "10px", fontSize: "14px", color: "#333" }}>
        <strong>Commentary:</strong>
        <ul style={{ margin: "5px 0", paddingLeft: "20px" }}>
          {match.commentary.map((comment, idx) => (
            <li key={idx}>{comment}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
