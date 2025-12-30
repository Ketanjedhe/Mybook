const express = require('express');
const { addBook, getBooks, addReview, getReviews } = require('../controllers/bookController');
const auth = require('../middleware/authMiddleware');
const upload = require('../middleware/multer');
const { getBookSummary } = require('../utils/bookSummaries');

const router = express.Router();

// Add a new book (Protected + File Upload)
router.post('/', auth, upload.single('image'), addBook);

// Get all books (Public)
router.get('/', getBooks);

// Add a review to a book
router.post('/:bookId/reviews', auth, addReview);
// Get all reviews for a book
router.get('/:bookId/reviews', getReviews);

// Update the summary route to use the predefined summaries
router.post('/summary', async (req, res) => {
  try {
    const { title, author } = req.body;
    
    if (!title || !author) {
      return res.status(400).json({ error: 'Title and author are required' });
    }

    const summary = getBookSummary(title, author);
    res.json({ 
      summary,
      source: 'local-database',
      title,
      author
    });
  } catch (error) {
    console.error('Summary generation error:', error);
    res.status(500).json({ error: 'Failed to generate summary' });
  }
});

module.exports = router;
