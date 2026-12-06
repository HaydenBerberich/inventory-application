import { Router } from "express";
import {
  getNew,
  postNew,
  getTeamEdit,
  postTeamEdit,
  postTeamDelete,
} from "../controllers/teamController.js";

const teamRouter = Router();

teamRouter.get("/:leagueId/new", getNew);

teamRouter.post("/:leagueId/new", postNew);

teamRouter.get("/:leagueId/:teamId/edit", getTeamEdit);

teamRouter.post("/:leagueId/:teamId/edit", postTeamEdit);

teamRouter.post("/:leagueId/:teamId/delete", postTeamDelete);

export default teamRouter;
