# Project

This README provides setup instructions for the project.

## Prerequisites
- Node.js (v18 or higher recommended)
- npm (comes with Node.js)

## Project Structure
```
src/            # Source code
prisma/         # Prisma schema and migrations
dockerfiles/    # Docker configuration
```

## Setup Instructions

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd erp-system
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory and add your environment variables as needed. Example:
```
PORT=3000
DATABASE_URL="mysql://usrname:password@localhost:3307/erp_db"
JWT_SECRET=61e1be01cf72300ba2511b954cce853581337d037feec4a8fffc9a9ca328260
JWT_EXPIRES_IN=1h
```


### 4. Set Up the Database
It is recommended to use the npm scripts defined in `package.json` for database setup:

- Generate Prisma client:
	```bash
	npm run prisma:generate
	```
- Run migrations:
	```bash
	npm run prisma:migrate
	```
- Deploy migrations (for production):
	```bash
	npm run prisma:deploy
	```
- Seed the database:
	```bash
	npm run prisma:seed
	```

You can also use the equivalent `npx` commands, but using npm scripts is simpler and ensures consistency.

### 5. Start the Application
```bash
npm run dev
```

## Scripts
- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm start` — Start production server

## Useful Links
- [Prisma Documentation](https://www.prisma.io/docs/)
- [Express Documentation](https://expressjs.com/)
