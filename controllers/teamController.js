import { addTeam, getTeam, editTeam, deleteTeam } from "../db/queries.js";

export async function getNew(req, res) {
  const leagueId = req.params.leagueId;
  res.render("teamForm", { leagueId });
}

export async function postNew(req, res) {
  const leagueId = req.params.leagueId;
  const city = req.body.city;
  const name = req.body.name;

  await addTeam(leagueId, city, name);

  res.render("teamForm", { leagueId });
}

export async function getTeamEdit(req, res) {
  const leagueId = req.params.leagueId;
  const teamId = req.params.teamId;

  const team = await getTeam(leagueId, teamId);

  res.render("teamEdit", { leagueId, team });
}

export async function postTeamEdit(req, res) {
  const leagueId = req.params.leagueId;
  const teamId = req.params.teamId;
  const city = req.body.city;
  const name = req.body.name;

  await editTeam(leagueId, teamId, city, name);

  res.redirect(`/league/${leagueId}`);
}

export async function postTeamDelete(req, res) {
  const leagueId = req.params.leagueId;
  const teamId = req.params.teamId;

  await deleteTeam(leagueId, teamId);

  res.redirect(`/league/${leagueId}`);
}
