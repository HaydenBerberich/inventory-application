import express from "express";
import indexRouter from "./routes/indexRouter.js";
import leagueRouter from "./routes/leagueRouter.js";
import teamRouter from "./routes/teamRouter.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use("/", indexRouter);
app.use("/league", leagueRouter);
app.use("/team", teamRouter);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
