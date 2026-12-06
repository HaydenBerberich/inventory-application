import { Router } from "express";
import {
  getNew,
  postNew,
  getId,
  getLeagueEdit,
  putLeagueEdit,
  postLeagueDelete,
} from "../controllers/leagueController.js";

const leagueRouter = Router();

leagueRouter.get("/new", getNew);

leagueRouter.post("/new", postNew);

leagueRouter.get("/:id", getId);

leagueRouter.get("/:id/edit", getLeagueEdit);

leagueRouter.post("/:id/edit", putLeagueEdit);

leagueRouter.post("/:id/delete", postLeagueDelete);

export default leagueRouter;
