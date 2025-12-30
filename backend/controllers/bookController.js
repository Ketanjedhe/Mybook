const Book = require('../models/Book');
const { cloudinary } = require('../config/cloudinary');

exports.addBook = async (req, res) => {
    const { title, author, price, condition, description, seller, message, address } = req.body;
    let image = req.file?.path;

    try {
      // If image is not uploaded via multipart but sent as base64 in req.body.image
      if (!image && req.body.image) {
        // Upload base64 image to Cloudinary
        const uploadRes = await cloudinary.uploader.upload(req.body.image, {
          folder: 'mybook-books',
        });
        image = uploadRes.secure_url;
      }

      const book = await Book.create({
        title,
        author,
        price,
        image,
        description,
        seller, // Save seller id
        message, // Save seller message if provided
        address, // Save address if provided
      });

      res.status(201).json(book);
    } catch (err) {
      res.status(500).json({ msg: err.message });
    }
  };

exports.getBooks = async (req, res) => {
    try {
      const books = await Book.find().populate('seller', 'name email'); // populate seller with name and email
      res.json(books);
    } catch (err) {
      res.status(500).json({ msg: err.message });
    }
  };

// Add a review to a book
exports.addReview = async (req, res) => {
  try {
    const { bookId } = req.params;
    const { rating, comment } = req.body;
    const userId = req.user;

    console.log('Review Data:', { bookId, rating, comment, userId }); // Debug log

    if (!bookId || !rating || !comment) {
      return res.status(400).json({ msg: "Missing required fields" });
    }

    if (!userId) {
      return res.status(401).json({ msg: "User not authenticated" });
    }

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ msg: "Book not found" });
    }

    // Add the review
    const newReview = {
      user: userId,
      rating: Number(rating),
      comment,
      createdAt: new Date()
    };

    book.reviews.push(newReview);
    await book.save();

    res.status(201).json({ 
      msg: "Review added successfully",
      reviews: book.reviews 
    });
  } catch (err) {
    console.error('Add Review Error:', err);
    res.status(500).json({ msg: err.message });
  }
};

// Get reviews for a book
exports.getReviews = async (req, res) => {
  const { bookId } = req.params;
  try {
    const book = await Book.findById(bookId).select('reviews');
    if (!book) return res.status(404).json({ msg: "Book not found" });
    res.json(book.reviews);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

