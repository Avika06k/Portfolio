# Movie Watchlist Web App

A complete Movie Watchlist application built with a Node.js/Express backend, MongoDB for storage, and a frontend powered by vanilla HTML, CSS, and JavaScript. Users can add movies with title, genre, and release year, view the styled list, and remove entries. All data is persisted in MongoDB so the watchlist remains intact between sessions.

## Features

- Add movies with `title`, `genre`, and `year`.
- View all movies in a responsive, modern UI with colorful styling.
- Delete movies from the list.
- RESTful API built with Express and Mongoose.
- MongoDB for persistent storage.

## Folder Structure

```
movie-watchlist/
├── client/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── app.js
│   └── index.html
├── server/
│   ├── node_modules/
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) running locally or accessible via connection string

## Installation & Setup

1. **Clone or copy the project**
   ```bash
   git clone <repository-url>
   cd movie-watchlist
   ```

2. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Configure environment variables**

   Copy `.env` (already present for local MongoDB). Update `MONGO_URI` if using a remote cluster.

   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/movie_watchlist
   PORT=5000
   ```

4. **Run the backend server**
   ```bash
   npm start
   ```

   The API will be available at `http://localhost:5000`.

5. **Serve the frontend**

   Open `client/index.html` directly in your browser, or serve `client/` via a simple static server (e.g., VS Code Live Server, `npx serve`).

   Ensure the frontend is accessible at `file:///.../client/index.html` or `http://localhost:<static-port>/`.

6. **Using the App**

   - With both frontend and backend running, add movies via the form.
   - The UI will display the watchlist fetched from MongoDB.
   - Use the **Remove** button to delete entries.

## API Endpoints

- `GET /api/movies` – Fetch all movies.
- `POST /api/movies` – Add a new movie.
- `DELETE /api/movies/:id` – Delete a movie by ID.

## Notes

- Ensure MongoDB is running before starting the backend server.
- The backend automatically creates the `movie_watchlist` database and `movies` collection if they don't exist.
- Adjust `API_BASE_URL` in `client/js/app.js` if the backend runs on a different host or port.

Enjoy managing your movie watchlist! 🎬
