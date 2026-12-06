import {
  addLeague,
  getLeagueName,
  getTeams,
  editLeagueName,
  deleteLeague,
} from "../db/queries.js";

export async function getNew(req, res) {
  res.render("leagueForm");
}

export async function postNew(req, res) {
  await addLeague(req.body.name);

  res.render("leagueForm");
}

export async function getId(req, res) {
  const league = await getLeagueName(req.params.id);
  const teams = await getTeams(req.params.id);

  res.render("league", { league, teams });
}

export async function getLeagueEdit(req, res) {
  const leagueId = req.params.id;
  const league = await getLeagueName(req.params.id);

  res.render("editLeague", { leagueId, league });
}

export async function putLeagueEdit(req, res) {
  const name = req.body.name;
  const id = req.params.id;

  await editLeagueName(id, name);

  res.redirect("/");
}

export async function postLeagueDelete(req, res) {
  const id = req.params.id;

  await deleteLeague(id);

  res.redirect("/");
}
