# CyberSpace — Cybersecurity Learning Community

CyberSpace is a web application developed as a final project for a Server-Side Development course during my B.Sc. studies in Information Systems.

The project was designed to provide hands-on experience and an in-depth understanding of server-side development technologies and concepts, including Node.js, Express.js, EJS, MySQL, authentication, session management, database integration, and server-side validation.

Through the development of a cybersecurity learning community platform, the project combines academic knowledge with practical implementation, covering the full development flow from handling client requests to processing business logic and managing relational database operations.

## Highlights

- **User accounts** — registration, login, logout, and session-based authentication.
- **Password security** — passwords are hashed with `bcryptjs`; plaintext passwords are not stored.
- **Course catalog** — browse courses, view course information, and publish courses through the instructor flow.
- **Enrollment and ratings** — register for courses and submit ratings, with duplicate actions prevented by application/database checks.
- **Community chat** — authenticated users can post comments and edit their own comments. The interface distinguishes the signed-in user's comments.
- **Interactive polls** — authenticated users can vote once per poll. The selected answer is stored so it can be highlighted on later visits.
- **CSRF protection** — POST requests are checked using a session-bound CSRF token.
- **Environment-based configuration** — database credentials and the session secret are loaded from `.env`, rather than hard-coded in the application.

## Technology Stack

| Area | Technologies |
|---|---|
| Runtime | Node.js |
| Server | Express.js |
| Views | EJS |
| Database | MySQL, `mysql2` |
| Authentication | Express Session |
| Password hashing | `bcryptjs` |
| Front end | HTML, CSS, JavaScript |

## Application Structure

```text
CyberSpace/
├── app.js                  # Express application setup and middleware
├── controllers/            # Request handling and application logic
├── models/                 # MySQL queries and data access
├── routes/                 # Application routes
├── util/                   # Database, environment, and auth helpers
├── views/                  # EJS templates
├── public/                 # CSS, client-side JavaScript, and static assets
├── database/
│   ├── schema.sql          # Fresh database schema
│   └── migrations/         # Incremental schema changes
├── .env.example            # Environment variable template
├── .gitignore
└── package.json
```

## Requirements

- Node.js 18 or newer
- MySQL 8 or a compatible MySQL server
- npm (included with Node.js)

## Run Locally

### 1. Get the project

Clone the repository or download the project ZIP, then open a terminal in the `CyberSpace` project directory.

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root by copying `.env.example`.

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

On macOS/Linux:

```bash
cp .env.example .env
```

Update the values in `.env`:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_NAME=cyberchat
SESSION_SECRET=replace_with_a_random_secret_at_least_32_characters_long
PORT=3000
NODE_ENV=development
```

Use your own MySQL username and password. Set `SESSION_SECRET` to a unique, randomly generated value of at least 32 characters. Never commit `.env` or share real credentials.

### 4. Create the database

For a new local database, open `database/schema.sql` in MySQL Workbench and execute it. The script creates the `cyberchat` database and its tables.

### 5. Start the application

```bash
npm start
```

For development with Node's watch mode:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Updating an Existing Database

If the database already exists from an earlier version of CyberSpace, do **not** drop or recreate it just to apply the latest poll feature.

Run this migration once in MySQL Workbench:

```text
database/migrations/2026-12-04-add-selected-answer.sql
```

The migration adds `selectedAnswer` to `survey_votes`. Existing vote records are preserved; their new value remains `NULL` because the previous schema did not record which option each user selected. New votes store the selected option number.

Back up your database before applying schema changes. The migration is intended to be run once against the existing schema.

## Security and Deployment Notes

This project includes several baseline security measures, but it should be reviewed and configured further before public production deployment.

- Keep `.env` private. Commit `.env.example` only, with placeholder values.
- Use a strong, unique `SESSION_SECRET`.
- The application uses Express's default in-memory session store. This is suitable for local development, but a persistent session store should be configured for production.
- Production deployment should use HTTPS and appropriate secure cookie settings. Set `NODE_ENV=production` only when the application is served behind HTTPS.
- The current registration flow allows a user to select the instructor role during sign-up. For a real public deployment, instructor privileges should be granted through a trusted approval process.
- The vulnerability-report form submits to an external PHP endpoint. That endpoint is not part of this repository and must be independently reviewed, secured, and configured.
- Review dependency audit results and update packages deliberately before deployment.

## Current Scope and Limitations

- The application is designed as a learning/community project and is not presented as a production-hardened service.
- The external vulnerability-reporting PHP service is outside this codebase.
- Existing poll votes from before the `selectedAnswer` migration cannot be mapped back to a specific option; they remain preserved without a selected-answer highlight.

## Suggested Review Flow

When reviewing the project locally:

1. Register and sign in with a test account.
2. Explore the course catalog and the enrollment/rating flow.
3. Open the community chat, post a comment, and verify that only its author can edit it.
4. Open the polls, cast a vote, refresh the page, and verify that the chosen option remains highlighted.

---

**CyberSpace** — a cybersecurity learning community built with Node.js, Express, EJS, and MySQL.
