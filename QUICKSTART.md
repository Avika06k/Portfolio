# 🚀 Quick Start Guide

## Get Started in 3 Steps!

### Step 1: Set Up MongoDB

You need a MongoDB database. Choose the easiest option:

#### ⭐ Recommended: MongoDB Atlas (Free Cloud Database)

1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Try Free" and create an account
3. Create a free cluster (M0 - Free tier)
4. Click "Connect" → "Connect your application"
5. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)
6. Edit `backend/.env` and replace the MONGODB_URI with your connection string:
   ```
   MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/movie-watchlist
   ```

**Important**: 
- Replace `YOUR_USERNAME`, `YOUR_PASSWORD`, and `YOUR_CLUSTER` with your actual values
- In MongoDB Atlas, go to "Network Access" and add your IP address (or use 0.0.0.0/0 for testing)

### Step 2: Start the Backend

Open a terminal and run:

```bash
cd backend
npm start
```

You should see:
```
✅ Connected to MongoDB successfully!
🚀 Server is running on http://localhost:5000
```

**Keep this terminal open!**

### Step 3: Open the Frontend

Open a **new terminal** and run:

```bash
cd frontend
python3 -m http.server 8000
```

Or if you prefer Node.js:
```bash
npx http-server -p 8000
```

Then open your browser and go to:
```
http://localhost:8000
```

## 🎉 That's it!

You should now see the Movie Watchlist app. Try adding a movie!

## ❌ Troubleshooting

### "MongoDB connection error"

**Solution**: 
- Make sure you've set up MongoDB Atlas and updated the `.env` file
- Check that your IP is whitelisted in MongoDB Atlas (Network Access)
- Verify your username and password are correct

### "Unable to connect to the server"

**Solution**:
- Make sure the backend is running (Step 2)
- Check that it's running on port 5000
- Try restarting the backend

### Still having issues?

Check the full README.md for detailed troubleshooting steps.

## 📚 Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Explore the API endpoints
- Customize the styling in `frontend/styles.css`
- Add new features!

---

**Need help?** Check the README.md or the code comments for more details.
