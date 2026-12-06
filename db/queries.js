import pool from "./pool.js";

export async function addLeague(name) {
  await pool.query("INSERT INTO leagues (name) VALUES ($1);", [name]);
}

export async function getLeagues() {
  const { rows } = await pool.query("SELECT * FROM leagues;");

  return rows;
}

export async function getLeagueName(id) {
  const { rows } = await pool.query("SELECT * FROM leagues WHERE id=$1", [id]);

  return rows[0];
}

export async function addTeam(leagueId, city, name) {
  await pool.query(
    "INSERT INTO teams (league_id, city, name) VALUES ($1, $2, $3)",
    [leagueId, city, name],
  );
}

export async function getTeams(id) {
  const { rows } = await pool.query(
    "SELECT * FROM teams WHERE league_id = $1",
    [id],
  );

  return rows;
}

export async function editLeagueName(id, name) {
  await pool.query("UPDATE leagues SET name = $1 WHERE id = $2", [name, id]);
}

export async function deleteLeague(id) {
  await pool.query("DELETE FROM leagues WHERE id = $1", [id]);
}

export async function getTeam(leagueId, teamId) {
  const { rows } = await pool.query(
    "SELECT * FROM teams WHERE league_id = $1 AND id = $2",
    [leagueId, teamId],
  );

  return rows[0];
}

export async function editTeam(leagueId, teamId, city, name) {
  await pool.query(
    "UPDATE teams SET city = $1, name = $2 WHERE league_id = $3 AND id = $4",
    [city, name, leagueId, teamId],
  );
}

export async function deleteTeam(leagueId, teamId) {
  await pool.query("DELETE FROM teams WHERE league_id = $1 AND id = $2", [
    leagueId,
    teamId,
  ]);
}
