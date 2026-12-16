// Example queries for the homepage SQL box. Tables come from chess-lakehouse.
export const EXAMPLES = [
  {
    id: 'about',
    label: 'About me',
    sql: `SELECT name, role, stack
FROM engineers
WHERE name = 'Aidan Mathew';`,
  },
  {
    id: 'bullet',
    label: 'Bullet vs rapid',
    sql: `-- Share of Lichess games by speed, each January
SELECT substr(source_month, 1, 4) AS year,
  ROUND(100.0 * SUM(CASE WHEN speed = 'bullet' THEN games END)
    / SUM(games), 1) AS bullet_pct,
  ROUND(100.0 * SUM(CASE WHEN speed = 'rapid' THEN games END)
    / SUM(games), 1) AS rapid_pct
FROM gold_speed_trends
WHERE source_month LIKE '%-01'
GROUP BY year
ORDER BY year;`,
  },
  {
    id: 'clock',
    label: 'Lost on time',
    sql: `-- How often the clock ends the game
SELECT speed,
  SUM(games) AS games,
  ROUND(100.0 * SUM(games * time_forfeit_rate)
    / SUM(games), 1) AS lost_on_time_pct
FROM gold_speed_trends
GROUP BY speed
ORDER BY lost_on_time_pct DESC;`,
  },
  {
    id: 'upsets',
    label: 'Upsets',
    sql: `-- White's score when rated 300 points below Black
SELECT speed, games,
  actual_white_score AS actual,
  expected_white_score AS elo_expects
FROM gold_rating_gap
WHERE rating_diff_bucket = -300
ORDER BY games DESC;`,
  },
  {
    id: 'openings',
    label: 'Openings',
    sql: `-- Best openings for White: blitz, rated 1400-1599
SELECT opening_family,
  SUM(games) AS games,
  ROUND((SUM(white_wins) + 0.5 * SUM(draws))
    / SUM(games), 3) AS white_score
FROM gold_opening_stats
WHERE speed = 'blitz' AND rating_band = '1400-1599'
GROUP BY opening_family
HAVING SUM(games) >= 2000
ORDER BY white_score DESC
LIMIT 10;`,
  },
]
