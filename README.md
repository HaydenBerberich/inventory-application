# Inventory Application

A full-stack sports league and team management application built with **Node.js**, **Express**, **PostgreSQL**, and **EJS**. Organize teams by league and manage league and team records through a server-rendered web interface.

## Features

- View all leagues
- Create, edit, and delete leagues
- View the teams associated with a league
- Add teams to a specific league
- Edit and delete teams
- Store league and team data in PostgreSQL
- Automatically remove a league's associated teams when the league is deleted

## Tech Stack

- **Backend:** Node.js, Express
- **Database:** PostgreSQL, node-postgres (`pg`)
- **Templating:** EJS
- **Other:** `method-override`

## Data Model

The application uses two related tables:

- **leagues** — stores each league's ID and name.
- **teams** — stores each team's ID, city, name, and the ID of its associated league.

Each team belongs to a league through `teams.league_id`, which references `leagues.id`. The foreign key uses `ON DELETE CASCADE`, so deleting a league also deletes its teams.

## Getting Started

### Prerequisites

- Node.js and npm
- PostgreSQL
- A PostgreSQL database for the application

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/HaydenBerberich/inventory-application.git
   cd inventory-application
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a PostgreSQL database.

4. Set the `DATABASE_URL` environment variable to your PostgreSQL connection string. For example:

   ```bash
   DATABASE_URL="postgresql://username:password@localhost:5432/database_name"
   ```

   Keep your database credentials private. Do not commit them to the repository.

5. Create the application tables:

   ```bash
   node db/populatedb.js
   ```

6. Start the application:

   ```bash
   npm start
   ```

7. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string |
| `PORT` | Port used by the Express server (defaults to `3000`) |

## Project Structure

```text
.
├── app.js
├── controllers/
│   ├── indexController.js
│   ├── leagueController.js
│   └── teamController.js
├── db/
│   ├── pool.js
│   ├── queries.js
│   └── populatedb.js
├── routes/
│   ├── indexRouter.js
│   ├── leagueRouter.js
│   └── teamRouter.js
└── views/
    └── *.ejs
```

## License

No license has been specified for this project.
