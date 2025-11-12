# 🎬 Movie Watchlist Web App

A complete full-stack web application for managing your movie watchlist. Built with HTML, CSS, JavaScript, Node.js, Express, and MongoDB.

## ✨ Features

- ➕ **Add Movies**: Add movies with title, genre, and release year
- 📋 **View Movies**: Display all movies in a beautiful, responsive card layout
- 🗑️ **Delete Movies**: Remove movies from your watchlist
- 💾 **Persistent Storage**: All data stored in MongoDB database
- 🎨 **Modern UI**: Colorful, gradient-based design with smooth animations
- 📱 **Responsive**: Works perfectly on desktop, tablet, and mobile devices

## 📁 Project Structure

```
movie-watchlist/
├── backend/
│   ├── models/
│   │   └── Movie.js          # Mongoose schema for movies
│   ├── routes/
│   │   └── movies.js         # API routes (GET, POST, DELETE)
│   ├── server.js             # Express server setup
│   ├── package.json          # Backend dependencies
│   └── .env.example          # Environment variables template
├── frontend/
│   ├── index.html            # Main HTML file
│   ├── styles.css            # CSS styling
│   └── script.js             # Frontend JavaScript logic
└── README.md                 # This file
```

## 🚀 Installation & Setup

### Prerequisites

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - Choose one option:
  - **Option 1**: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (Free cloud database - Recommended)
  - **Option 2**: [Local MongoDB](https://www.mongodb.com/try/download/community) (Install on your machine)

### Step 1: Clone or Download the Project

```bash
cd /vercel/sandbox
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

This will install:
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `cors` - Enable cross-origin requests
- `dotenv` - Environment variable management

### Step 3: Configure MongoDB Connection

#### Option A: Using MongoDB Atlas (Cloud - Recommended)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string
5. Create a `.env` file in the `backend` folder:

```bash
cd backend
cp .env.example .env
```

6. Edit `.env` and add your connection string:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/movie-watchlist
PORT=5000
```

Replace `username`, `password`, and `cluster` with your actual values.

#### Option B: Using Local MongoDB

1. Install MongoDB on your system
2. Start MongoDB service:

```bash
# On Linux/Mac
sudo systemctl start mongod

# On Windows
net start MongoDB
```

3. Create a `.env` file in the `backend` folder:

```bash
cd backend
cp .env.example .env
```

4. The default local connection should work:

```env
MONGODB_URI=mongodb://localhost:27017/movie-watchlist
PORT=5000
```

### Step 4: Start the Backend Server

```bash
cd backend
npm start
```

You should see:
```
✅ Connected to MongoDB successfully!
📊 Database: movie-watchlist
🚀 Server is running on http://localhost:5000
📡 API endpoints available at http://localhost:5000/api/movies
```

### Step 5: Open the Frontend

1. Open a new terminal window
2. Navigate to the frontend folder:

```bash
cd /vercel/sandbox/frontend
```

3. Open `index.html` in your browser:

**Option A: Using a simple HTTP server (Recommended)**

```bash
# If you have Python installed
python3 -m http.server 8000

# Or using Node.js
npx http-server -p 8000
```

Then open: `http://localhost:8000`

**Option B: Direct file opening**

Simply double-click `index.html` or open it in your browser:
```bash
# On Linux
xdg-open index.html

# On Mac
open index.html

# On Windows
start index.html
```

## 🎯 Usage

1. **Add a Movie**:
   - Fill in the movie title, genre, and release year
   - Click "➕ Add Movie"
   - The movie will appear in the list below

2. **View Movies**:
   - All movies are displayed as cards
   - Each card shows the title, genre, and release year

3. **Delete a Movie**:
   - Click the "🗑️ Delete" button on any movie card
   - Confirm the deletion
   - The movie will be removed from the database

## 🔧 API Endpoints

The backend provides the following REST API endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/movies` | Get all movies |
| POST | `/api/movies` | Add a new movie |
| DELETE | `/api/movies/:id` | Delete a movie by ID |

### Example API Requests

**Get all movies:**
```bash
curl http://localhost:5000/api/movies
```

**Add a movie:**
```bash
curl -X POST http://localhost:5000/api/movies \
  -H "Content-Type: application/json" \
  -d '{"title":"Inception","genre":"Sci-Fi","releaseYear":2010}'
```

**Delete a movie:**
```bash
curl -X DELETE http://localhost:5000/api/movies/MOVIE_ID
```

## 🎨 Technologies Used

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with gradients and animations
- **JavaScript (ES6+)** - Frontend logic and API calls
- **Fetch API** - HTTP requests

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin resource sharing

## 🐛 Troubleshooting

### Backend won't start

**Problem**: `MongoDB connection error`

**Solution**:
- Check if MongoDB is running (for local setup)
- Verify your connection string in `.env`
- Ensure your IP is whitelisted in MongoDB Atlas
- Check if the username/password is correct

### Frontend can't connect to backend

**Problem**: `Unable to connect to the server`

**Solution**:
- Ensure the backend is running on `http://localhost:5000`
- Check if CORS is enabled (it should be by default)
- Verify the API_URL in `frontend/script.js` matches your backend URL

### Movies not appearing

**Problem**: Movies added but not showing

**Solution**:
- Check browser console for errors (F12)
- Verify the backend is connected to MongoDB
- Try refreshing the page
- Check if data exists in MongoDB:
  ```bash
  # Using MongoDB shell
  mongosh
  use movie-watchlist
  db.movies.find()
  ```

## 📝 Development Notes

### Adding New Features

To add new fields to movies (e.g., director, rating):

1. Update the Mongoose schema in `backend/models/Movie.js`
2. Update the API routes in `backend/routes/movies.js`
3. Update the frontend form in `frontend/index.html`
4. Update the display logic in `frontend/script.js`

### Customizing Styles

All styles are in `frontend/styles.css`. Key sections:
- Color gradients: Lines 7-8 (body background)
- Form styling: Lines 40-80
- Movie cards: Lines 150-180

## 🔒 Security Notes

- Never commit `.env` files to version control
- Use environment variables for sensitive data
- Validate all user inputs on both frontend and backend
- Use HTTPS in production
- Implement authentication for production use

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and add your own features!

## 📧 Support

If you encounter any issues, please check the troubleshooting section above or create an issue in the repository.

---

**Enjoy managing your movie watchlist! 🎬🍿**
