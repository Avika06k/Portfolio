# 🧪 Testing Guide

This document explains how to test the Movie Watchlist application.

## Prerequisites

Before testing, ensure:
1. ✅ Backend dependencies are installed (`npm install` in backend folder)
2. ✅ MongoDB is set up (Atlas or local)
3. ✅ `.env` file is configured with correct MongoDB URI

## Backend Testing

### 1. Test Server Startup

```bash
cd backend
npm start
```

**Expected Output:**
```
✅ Connected to MongoDB successfully!
📊 Database: movie-watchlist
🚀 Server is running on http://localhost:5000
📡 API endpoints available at http://localhost:5000/api/movies
```

**If you see errors:**
- Check MongoDB connection string in `.env`
- Verify MongoDB is running (for local setup)
- Check if port 5000 is available

### 2. Test API Endpoints

Keep the server running and open a new terminal.

#### Test GET (Fetch all movies)

```bash
curl http://localhost:5000/api/movies
```

**Expected:** `[]` (empty array if no movies yet)

#### Test POST (Add a movie)

```bash
curl -X POST http://localhost:5000/api/movies \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Shawshank Redemption",
    "genre": "Drama",
    "releaseYear": 1994
  }'
```

**Expected:** JSON object with the created movie including `_id` field

#### Test GET again (Should show the movie)

```bash
curl http://localhost:5000/api/movies
```

**Expected:** Array with one movie object

#### Test DELETE (Remove a movie)

First, get the movie ID from the previous GET request, then:

```bash
curl -X DELETE http://localhost:5000/api/movies/MOVIE_ID_HERE
```

Replace `MOVIE_ID_HERE` with the actual `_id` from the movie.

**Expected:** Success message with deleted movie data

### 3. Test Error Handling

#### Test with missing fields:

```bash
curl -X POST http://localhost:5000/api/movies \
  -H "Content-Type: application/json" \
  -d '{"title": "Incomplete Movie"}'
```

**Expected:** 400 error with message about required fields

#### Test with invalid year:

```bash
curl -X POST http://localhost:5000/api/movies \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Future Movie",
    "genre": "Sci-Fi",
    "releaseYear": 3000
  }'
```

**Expected:** 400 error about invalid year

## Frontend Testing

### 1. Start Frontend Server

```bash
cd frontend
python3 -m http.server 8000
```

Or:
```bash
npx http-server -p 8000
```

### 2. Open in Browser

Navigate to: `http://localhost:8000`

### 3. Visual Tests

#### Test Page Load
- ✅ Page loads without errors
- ✅ Header displays "🎬 Movie Watchlist"
- ✅ Form is visible with three input fields
- ✅ "My Movies" section is visible
- ✅ Shows "0 movies" initially

#### Test Add Movie Functionality

1. Fill in the form:
   - Title: "Inception"
   - Genre: "Sci-Fi"
   - Release Year: 2010

2. Click "➕ Add Movie"

**Expected Results:**
- ✅ Success message appears (green notification)
- ✅ Form clears automatically
- ✅ Movie appears in the list below
- ✅ Movie count updates to "1 movie"
- ✅ Movie card shows correct title, genre, and year

#### Test Multiple Movies

Add several more movies:

```
Title: The Dark Knight | Genre: Action | Year: 2008
Title: Pulp Fiction | Genre: Crime | Year: 1994
Title: Forrest Gump | Genre: Drama | Year: 1994
```

**Expected Results:**
- ✅ All movies appear in the list
- ✅ Movie count updates correctly
- ✅ Movies are displayed in cards
- ✅ Each card has a delete button

#### Test Delete Functionality

1. Click "🗑️ Delete" on any movie
2. Confirm the deletion in the popup

**Expected Results:**
- ✅ Confirmation dialog appears
- ✅ Movie is removed from the list
- ✅ Success message appears
- ✅ Movie count decreases
- ✅ Movie is removed from database (verify by refreshing page)

#### Test Form Validation

1. Try to submit empty form

**Expected:** Browser validation prevents submission

2. Try to submit with only title filled

**Expected:** Browser validation requires all fields

3. Try to enter invalid year (e.g., 1500 or 3000)

**Expected:** Browser validation or error message

### 4. Responsive Design Tests

#### Desktop View (1920x1080)
- ✅ Movies display in grid (multiple columns)
- ✅ Form is centered and readable
- ✅ All elements are properly spaced

#### Tablet View (768x1024)
- ✅ Layout adjusts appropriately
- ✅ Movies still in grid but fewer columns
- ✅ Form remains usable

#### Mobile View (375x667)
- ✅ Movies display in single column
- ✅ Form is full width
- ✅ All buttons are easily tappable
- ✅ Text is readable

### 5. Browser Console Tests

Open browser DevTools (F12) and check:

#### Console Tab
- ✅ No JavaScript errors
- ✅ API calls are successful (200 status codes)

#### Network Tab
- ✅ GET request to `/api/movies` succeeds
- ✅ POST request to `/api/movies` succeeds
- ✅ DELETE request to `/api/movies/:id` succeeds

## Integration Tests

### Test Data Persistence

1. Add several movies
2. Close the browser
3. Stop the backend server
4. Restart the backend server
5. Open the frontend again

**Expected:** All movies are still there (data persisted in MongoDB)

### Test Error Scenarios

#### Backend Down
1. Stop the backend server
2. Try to add a movie in the frontend

**Expected:** Error message appears: "Unable to connect to the server"

#### Network Issues
1. In browser DevTools, go to Network tab
2. Enable "Offline" mode
3. Try to add a movie

**Expected:** Error message or alert about connection failure

## Performance Tests

### Load Test
1. Add 20+ movies
2. Check page performance

**Expected:**
- ✅ Page loads quickly
- ✅ Scrolling is smooth
- ✅ No lag when adding/deleting movies

## Security Tests

### XSS Prevention
1. Try to add a movie with HTML/JavaScript in the title:
   ```
   Title: <script>alert('XSS')</script>
   Genre: Test
   Year: 2024
   ```

**Expected:** Script should not execute, displays as plain text

### SQL Injection (NoSQL)
1. Try to add a movie with special characters:
   ```
   Title: '; DROP TABLE movies; --
   Genre: Test
   Year: 2024
   ```

**Expected:** Treated as normal text, no database issues

## Automated Testing Checklist

- ✅ All backend files exist and are valid JavaScript
- ✅ All frontend files exist and are valid HTML/CSS/JS
- ✅ Dependencies are installed correctly
- ✅ Server starts without errors (with valid MongoDB)
- ✅ API endpoints respond correctly
- ✅ Frontend connects to backend
- ✅ CRUD operations work (Create, Read, Delete)
- ✅ Data persists in MongoDB
- ✅ Error handling works
- ✅ UI is responsive
- ✅ No console errors

## Test Results Template

Use this template to document your test results:

```
Date: ___________
Tester: ___________

Backend Tests:
[ ] Server starts successfully
[ ] GET /api/movies works
[ ] POST /api/movies works
[ ] DELETE /api/movies/:id works
[ ] Error handling works

Frontend Tests:
[ ] Page loads correctly
[ ] Add movie works
[ ] View movies works
[ ] Delete movie works
[ ] Form validation works
[ ] Responsive design works

Integration Tests:
[ ] Data persists after restart
[ ] Error messages display correctly

Issues Found:
_________________________________
_________________________________

Notes:
_________________________________
_________________________________
```

## Troubleshooting Common Test Failures

### "Cannot connect to MongoDB"
- Check `.env` file configuration
- Verify MongoDB is running
- Check network connectivity (for Atlas)

### "CORS error in browser"
- Ensure backend has CORS enabled (it should be)
- Check if backend is running on correct port

### "Movies not appearing"
- Check browser console for errors
- Verify API_URL in `script.js` matches backend URL
- Check if backend is connected to MongoDB

### "Form not submitting"
- Check browser console for JavaScript errors
- Verify all required fields are filled
- Check if backend is running

---

**Happy Testing! 🧪✅**
