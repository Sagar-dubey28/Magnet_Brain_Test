This is my simple project for a small shop app.

I worked on the client and server parts. The client runs with Vite and the server is an Express app.

To run the server:

1. Open a terminal in the `server` folder.
2. Install dependencies: `npm install`
3. Start in dev mode: `npm run dev`

Make sure these environment variables are set in `server/.env`:

- `MONGO_URI` — your MongoDB connection string
- `CLIENT_URL` — e.g. `http://localhost:5173`
- `STRIPE_SECRET_KEY` — your Stripe test key

If something breaks, check the server logs for errors and the `.env` values.

— Me

Frontend (client) run steps:

1. Open a terminal in the `client` folder.
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`

The client typically runs at `http://localhost:5173` when Vite starts.

— Me
