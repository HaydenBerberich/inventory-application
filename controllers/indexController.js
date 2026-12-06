import { getLeagues } from "../db/queries.js";

export async function getHome(req, res) {
  const leagues = await getLeagues();

  res.render("index", { leagues });
}
