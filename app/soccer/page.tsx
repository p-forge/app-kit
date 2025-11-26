"use client";

import { useEffect, useState } from 'react';
import { SoccerMatch } from '@/lib/mock-data/soccer-matches';

export default function SoccerPage() {
  const [matches, setMatches] = useState<SoccerMatch[]>([]);
  const [followedMatchIds, setFollowedMatchIds] = useState<Set<string>>(new Set());
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [isLoading, setIsLoading] = useState(true);

  // Fetch matches from API
  const fetchMatches = async () => {
    try {
      const response = await fetch('/api/matches');
      const data = await response.json();
      setMatches(data.matches);
      setLastUpdate(new Date());
      setIsLoading(false);
    } catch (error) {
      console.log('Error fetching matches:', error);
      setIsLoading(false);
    }
  };

  // Set up polling every 30 seconds
  useEffect(() => {
    fetchMatches(); // Initial fetch

    const interval = setInterval(() => {
      fetchMatches();
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, []);

  // Toggle follow/unfollow match
  const toggleFollow = (matchId: string) => {
    setFollowedMatchIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(matchId)) {
        newSet.delete(matchId);
      } else {
        newSet.add(matchId);
      }
      return newSet;
    });
  };

  // Get unique countries/leagues for filter
  const getFilterOptions = () => {
    const countries = new Set(matches.map(m => m.country));
    return Array.from(countries).sort();
  };

  // Filter matches based on selection
  const getFilteredMatches = () => {
    if (selectedFilter === 'all') {
      return matches;
    }
    return matches.filter(m => m.country === selectedFilter);
  };

  // Get followed matches
  const getFollowedMatches = () => {
    return matches.filter(m => followedMatchIds.has(m.id));
  };

  const filteredMatches = getFilteredMatches();
  const followedMatches = getFollowedMatches();

  if (isLoading) {
    return <div style={{ padding: '20px' }}>Loading matches...</div>;
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '24px', marginBottom: '20px' }}>Live Soccer Scores</h1>

      {/* Update info and manual refresh */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '20px', alignItems: 'center' }}>
        <span style={{ fontSize: '14px', color: '#666' }}>
          Last updated: {lastUpdate.toLocaleTimeString()}
        </span>
        <button onClick={fetchMatches} style={{ padding: '5px 10px', cursor: 'pointer' }}>
          Refresh Now
        </button>
        <span style={{ fontSize: '14px', color: '#666' }}>
          (Auto-refreshes every 30 seconds)
        </span>
      </div>

      {/* Filter controls */}
      <div style={{ marginBottom: '20px' }}>
        <label htmlFor="filter" style={{ marginRight: '10px' }}>Filter by country:</label>
        <select
          id="filter"
          value={selectedFilter}
          onChange={(e) => setSelectedFilter(e.target.value)}
          style={{ padding: '5px' }}
        >
          <option value="all">All Countries</option>
          {getFilterOptions().map(country => (
            <option key={country} value={country}>{country}</option>
          ))}
        </select>
      </div>

      {/* My Matches Section */}
      {followedMatches.length > 0 && (
        <div style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '20px', marginBottom: '15px' }}>My Matches ({followedMatches.length})</h2>
          <div style={{ display: 'grid', gap: '15px' }}>
            {followedMatches.map(match => (
              <MatchCard
                key={match.id}
                match={match}
                isFollowing={true}
                onToggleFollow={() => toggleFollow(match.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* All Matches Section */}
      <div>
        <h2 style={{ fontSize: '20px', marginBottom: '15px' }}>
          All Matches ({filteredMatches.length})
        </h2>
        <div style={{ display: 'grid', gap: '15px' }}>
          {filteredMatches.map(match => (
            <MatchCard
              key={match.id}
              match={match}
              isFollowing={followedMatchIds.has(match.id)}
              onToggleFollow={() => toggleFollow(match.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Match Card Component
function MatchCard({
  match,
  isFollowing,
  onToggleFollow
}: {
  match: SoccerMatch;
  isFollowing: boolean;
  onToggleFollow: () => void;
}) {
  const getStatusColor = () => {
    switch (match.status) {
      case 'live': return '#00ff00';
      case 'finished': return '#999';
      case 'scheduled': return '#666';
      default: return '#666';
    }
  };

  const getStatusText = () => {
    switch (match.status) {
      case 'live': return `LIVE ${match.minute}'`;
      case 'finished': return 'FT';
      case 'scheduled': return 'Scheduled';
      default: return match.status;
    }
  };

  return (
    <div style={{
      border: '1px solid #ccc',
      padding: '15px',
      borderRadius: '4px',
      backgroundColor: isFollowing ? '#f0f8ff' : 'white'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>
            {match.league} - {match.country}
          </div>
          <div style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '5px' }}>
            {match.homeTeam} {match.homeScore} - {match.awayScore} {match.awayTeam}
          </div>
          <div style={{ fontSize: '14px', color: getStatusColor(), fontWeight: 'bold' }}>
            {getStatusText()}
          </div>
        </div>
        <div>
          <button
            onClick={onToggleFollow}
            style={{
              padding: '5px 10px',
              cursor: 'pointer',
              backgroundColor: isFollowing ? '#ff4444' : '#4444ff',
              color: 'white',
              border: 'none',
              borderRadius: '3px'
            }}
          >
            {isFollowing ? 'Unfollow' : 'Follow'}
          </button>
        </div>
      </div>

      {/* Commentary section for live matches */}
      {match.status === 'live' && match.commentary.length > 0 && (
        <div style={{
          marginTop: '10px',
          paddingTop: '10px',
          borderTop: '1px solid #eee'
        }}>
          <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '5px' }}>
            Latest Commentary:
          </div>
          <div style={{ fontSize: '12px', color: '#666', maxHeight: '100px', overflow: 'auto' }}>
            {match.commentary.slice(0, 3).map((comment, index) => (
              <div key={index} style={{ marginBottom: '3px' }}>
                {comment}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}