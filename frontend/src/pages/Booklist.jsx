import React, { useEffect, useState } from "react";
import axios from "axios";
import BookHeader from "../components/BookHeader";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import { FaStar, FaShoppingCart, FaHeart } from "react-icons/fa";
import { toast } from "react-hot-toast";
// // OLD: import { getBookSummary } from "../utils/generativeAIUtils";
import { getBookSummary } from "../utils/groqAIUtils"; // <--- CHANGE THIS LINE

const mockReviews = [
  {
    _id: "1",
    user: "Alice",
    rating: 5,
    comment: "Great book, highly recommended!",
  },
  {
    _id: "2",
    user: "Bob",
    rating: 4,
    comment: "Good read, but a bit lengthy.",
  },
];

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [userId, setUserId] = useState(null);
  const [selectedBook, setSelectedBook] = useState(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart")) || [];
    } catch {
      return [];
    }
  });
  const [likedBooks, setLikedBooks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("likedBooks")) || [];
    } catch {
      return [];
    }
  });
  const [showCartModal, setShowCartModal] = useState(false);
  const [cartTab, setCartTab] = useState("cart"); // "cart" or "liked"
  const [search, setSearch] = useState("");
  const [reviewInput, setReviewInput] = useState({ rating: 0, comment: "" });
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [hoverRating, setHoverRating] = useState(0); // <-- for star hover effect
  const [showLocation, setShowLocation] = useState(false); // <-- new state
  const [showSummary, setShowSummary] = useState(false);
  const [currentSummary, setCurrentSummary] = useState("");
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [bookSummary, setBookSummary] = useState(""); // Add bookSummary state

  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      try {
        setUserId(JSON.parse(user)._id);
      } catch {
        setUserId(null);
      }
    }
    fetch("http://localhost:4000/api/books")
      .then((res) => res.json())
      .then((data) => {
        // Remove the hardcoded rating assignment
        setBooks(data.map(book => ({
          ...book,
          rating: calculateAverageRating(book)
        })));
      })
      .catch((err) => console.error("Failed to fetch books", err));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("likedBooks", JSON.stringify(likedBooks));
  }, [likedBooks]);

  const filteredBooks = books.filter(
    (book) =>
      book.title?.toLowerCase().includes(search.toLowerCase()) ||
      book.author?.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddToCart = (book) => {
    if (cart.some((b) => b._id === book._id)) {
      toast("Book already in cart.", { icon: "ℹ️" });
      return;
    }
    setCart((prev) => {
      toast.success("Book added to cart!");
      return [...prev, book];
    });
  };

  const handleRemoveFromCart = (bookId) => {
    if (!cart.some((b) => b._id === bookId)) {
      return;
    }
    setCart((prev) => {
      toast.success("Book removed from cart!");
      return prev.filter((b) => b._id !== bookId);
    });
  };

  const handleLikeBook = (book) => {
    // Toggle like/dislike with single click
    if (likedBooks.some((b) => b._id === book._id)) {
      setLikedBooks((prev) => {
        toast("Book removed from liked books!", { icon: "❌" });
        return prev.filter((b) => b._id !== book._id);
      });
    } else {
      setLikedBooks((prev) => {
        toast.success("Book added to liked books!");
        return [...prev, book];
      });
    }
  };

  const handleRemoveLikedBook = (bookId) => {
    setLikedBooks((prev) => prev.filter((b) => b._id !== bookId));
    toast.success("Book removed from liked books!");
  };

  const handleCardClick = async (book) => {
    setSelectedBook(book);
    setShowReviewModal(true);

    // Only fetch reviews
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/books/${book._id}/reviews`
      );
      setReviews(res.data || []);
    } catch (err) {
      console.error("Error fetching reviews:", err);
      setReviews([]);
    }
  };

  const handleCartIconClick = () => setShowCartModal(true);

  const closeModal = () => {
    setShowReviewModal(false);
    setSelectedBook(null);
    setShowLocation(false);
    // Remove summary reset from here
  };

  const handleLikeIconClick = (e, book) => {
    e.stopPropagation();
    handleLikeBook(book);
  };

  const handleReviewInput = (e) => {
    const { name, value } = e.target;
    setReviewInput((prev) => ({ ...prev, [name]: value }));
  };

  const handleStarClick = (val) => {
    setReviewInput((prev) => ({ ...prev, rating: val }));
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to submit a review");
      navigate('/login');
      return;
    }

    if (!reviewInput.rating || !reviewInput.comment) {
      toast.error("Please provide both rating and comment");
      return;
    }

    setSubmittingReview(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/books/${selectedBook._id}/reviews`,
        reviewInput,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (response.data) {
        toast.success("Review submitted successfully!");
        setReviews(response.data.reviews || []);
        setReviewInput({ rating: 0, comment: "" });
      }
    } catch (err) {
      console.error('Review Error:', err);
      if (err.response?.status === 401) {
        // Don't immediately log out, try to refresh or handle gracefully
        toast.error("Please log in again to continue");
        navigate('/login');
      } else {
        toast.error(err.response?.data?.msg || "Failed to submit review");
      }
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleSummaryClick = async (e, book) => {
    e.stopPropagation();
    setLoadingSummary(true);
    setShowSummary(true);
    
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/books/summary`,
        { 
          title: book.title, 
          author: book.author 
        },
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );
      
      if (response.data && response.data.summary) {
        setCurrentSummary(response.data.summary);
      } else {
        throw new Error('No summary received');
      }
    } catch (error) {
      console.error('Summary Error:', error);
      setCurrentSummary("Unable to generate summary at this time. Please try again later.");
      toast.error("Failed to load summary");
    } finally {
      setLoadingSummary(false);
    }
  };

  const calculateAverageRating = (book) => {
    if (!book.reviews || book.reviews.length === 0) return 0;
    const sum = book.reviews.reduce((acc, review) => acc + Number(review.rating), 0);
    return (sum / book.reviews.length).toFixed(1);
  };

  const totalAmount = cart.reduce((sum, b) => sum + Number(b.price || 0), 0);

  return (
    <div className="bg-gray-100 w-screen flex flex-col min-h-screen">
      <BookHeader onCartClick={handleCartIconClick} search={search} setSearch={setSearch} />

      <div className="flex flex-col md:flex-row justify-between items-center mt-8 px-6">
        <h2 className="text-4xl font-bold text-center w-full flex justify-center items-center">Buy Books</h2>
      </div>

      <section className="container mx-auto py-10 px-6 w-full flex-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredBooks.map((book, idx) => (
            <div
              key={book._id}
              className="relative flex flex-col items-center p-4 rounded-xl shadow-lg cursor-pointer 
                   transition-all duration-300 border-2 bg-gradient-to-br from-yellow-50 
                   via-pink-50 to-green-50 border-yellow-300 hover:scale-105 
                   hover:shadow-2xl group"
              onClick={() => handleCardClick(book)}
            >
              <img
                src={book.image || book.imageUrl}
                alt={book.title}
                className="w-full h-48 object-cover rounded-lg border-2 border-pink-200 
                     shadow-md group-hover:border-yellow-400 transition"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/150";
                }}
              />
              <h3 className="text-xl font-bold mt-4 text-gray-800 text-center line-clamp-2">
                {book.title}
              </h3>
              
              {/* Updated Rating Display */}
              <div className="flex items-center gap-1 mt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar
                    key={star}
                    className={`${
                      star <= Math.round(book.rating)
                        ? "text-yellow-400"
                        : "text-gray-300"
                    } w-4 h-4`}
                  />
                ))}
                <span className="text-sm text-gray-600 ml-1">
                  ({book.rating}) • {book.reviews?.length || 0} reviews
                </span>
              </div>

              <p className="text-2xl font-bold text-yellow-600 mt-2">₹{book.price}</p>
              
              {/* Action buttons */}
              <div className="flex gap-2 mt-4 w-full justify-center">
                <button
                  className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 
                   transition-all flex items-center gap-2 shadow-md"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCart(book);
                  }}
                  type="button"
                >
                  <FaShoppingCart /> Add
                </button>
                <button
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 
                   transition-all shadow-md text-sm font-medium"
                  onClick={(e) => handleSummaryClick(e, book)}
                  disabled={loadingSummary}
                  type="button"
                >
                  {loadingSummary ? "Loading..." : "Check Summary"}
                </button>
                <button
                  className="p-2"
                  onClick={(e) => handleLikeIconClick(e, book)}
                  type="button"
                >
                  <FaHeart
                    className={`text-2xl transition ${
                      likedBooks.some((b) => b._id === book._id)
                        ? "text-pink-500"
                        : "text-gray-300 hover:text-pink-400"
                    }`}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cart Modal with two tabs: My Cart and Liked Books (unchanged) */}
      {showCartModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-gradient-to-br from-yellow-100 via-pink-100 to-green-100 rounded-2xl shadow-2xl p-0 w-full max-w-xl relative border-4 border-yellow-300">
            <button
              className="absolute top-3 right-5 text-3xl text-pink-400 hover:text-red-600 font-bold"
              onClick={() => setShowCartModal(false)}
              type="button"
              aria-label="Close"
            >
              ×
            </button>
            <div className="flex mb-6 border-b-2 border-yellow-300 rounded-t-2xl overflow-hidden">
              <button
                className={`flex-1 py-3 font-bold text-lg transition-all ${
                  cartTab === "cart"
                    ? "bg-yellow-400 text-white shadow-inner"
                    : "bg-yellow-100 text-yellow-700"
                }`}
                onClick={() => setCartTab("cart")}
                type="button"
              >
                <FaShoppingCart className="inline mr-2" />
                My Cart
              </button>
              <button
                className={`flex-1 py-3 font-bold text-lg transition-all ${
                  cartTab === "liked"
                    ? "bg-pink-400 text-white shadow-inner"
                    : "bg-pink-100 text-pink-700"
                }`}
                onClick={() => setCartTab("liked")}
                type="button"
              >
                <FaHeart className="inline mr-2" />
                Liked Books
              </button>
            </div>
            <div className="px-6 pb-6 pt-2">
              {cartTab === "cart" ? (
                cart.length === 0 ? (
                  <div className="text-gray-500 text-center py-8">
                    <span className="inline-block animate-bounce text-5xl text-yellow-400 mb-2">🛒</span>
                    <div>Your cart is empty.</div>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4 max-h-64 overflow-y-auto">
                      {cart.map((book, idx) => (
                        <div
                          key={book._id}
                          className={`flex items-center gap-4 border-b border-yellow-200 pb-2 bg-white/80 rounded-lg shadow hover:shadow-lg transition relative ${
                            idx % 2 === 0 ? "bg-gradient-to-r from-yellow-50 via-pink-50 to-green-50" : ""
                          }`}
                        >
                          <span className="absolute -left-4 top-1/2 -translate-y-1/2 text-2xl select-none">{["📚","📖","📕","📗","📘","📙"][idx%6]}</span>
                          <img
                            src={book.image || book.imageUrl}
                            alt={book.title}
                            className="w-16 h-16 object-cover rounded-lg border-2 border-yellow-300 shadow-md"
                          />
                          <div className="flex-1">
                            <div className="font-bold text-yellow-700">{book.title}</div>
                            <div className="text-sm text-green-700 font-semibold">₹{book.price}</div>
                          </div>
                          <button
                            className="text-red-400 hover:text-red-700 text-2xl flex items-center justify-center rounded-full bg-red-100 p-2 transition"
                            onClick={() => handleRemoveFromCart(book._id)}
                            title="Remove"
                            type="button"
                          >
                            <FaTimes />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8 flex justify-between items-center font-bold text-xl bg-yellow-200 rounded-lg px-4 py-3 shadow-inner border-2 border-yellow-400">
                      <span className="text-yellow-800 flex items-center gap-2">
                        <span className="text-2xl">💰</span>Total:
                      </span>
                      <span className="text-green-700 flex items-center gap-2">
                        ₹{totalAmount}
                        <span className="text-2xl">🎉</span>
                      </span>
                    </div>
                    <button
                      className="w-full mt-6 bg-gradient-to-r from-green-400 via-yellow-400 to-pink-400 text-white py-3 rounded-xl font-bold text-lg shadow-lg hover:from-green-500 hover:to-yellow-500 transition border-2 border-yellow-300 animate-pulse"
                      onClick={() => {
                        toast.success("Purchase successful! (Demo)");
                        setCart([]);
                        localStorage.removeItem("cart");
                        setShowCartModal(false);
                      }}
                      type="button"
                    >
                      <span className="inline-block mr-2">🛍️</span>Purchase All Books
                    </button>
                  </>
                )
              ) : (
                likedBooks.length === 0 ? (
                  <div className="text-gray-500 text-center py-8">
                    <span className="inline-block animate-bounce text-5xl text-pink-400 mb-2">💖</span>
                    <div>No liked books.</div>
                  </div>
                ) : (
                  <div className="space-y-4 max-h-64 overflow-y-auto">
                    {likedBooks.map((book, idx) => (
                      <div
                        key={book._id}
                        className={`flex items-center gap-4 border-b border-pink-200 pb-2 bg-white/80 rounded-lg shadow hover:shadow-lg transition relative ${
                          idx % 2 === 0 ? "bg-gradient-to-r from-pink-50 via-yellow-50 to-green-50" : ""
                        }`}
                      >
                        <span className="absolute -left-4 top-1/2 -translate-y-1/2 text-2xl select-none">💖</span>
                        <img
                          src={book.image || book.imageUrl}
                          alt={book.title}
                          className="w-16 h-16 object-cover rounded-lg border-2 border-pink-300 shadow-md"
                        />
                        <div className="flex-1">
                          <div className="font-bold text-pink-700">{book.title}</div>
                          <div className="text-sm text-green-700 font-semibold">₹{book.price}</div>
                        </div>
                        <button
                          className="text-red-400 hover:text-red-700 text-2xl flex items-center justify-center rounded-full bg-red-100 p-2 transition"
                          onClick={() => handleLikeBook(book)}
                          title="Remove from liked"
                          type="button"
                        >
                          <FaTimes />
                        </button>
                      </div>
                    ))}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      )}

      {showReviewModal && selectedBook && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-2xl p-6 w-full max-w-lg relative">
            <button
              className="absolute top-2 right-4 text-2xl text-gray-500 hover:text-red-500"
              onClick={closeModal}
            >
              ×
            </button>
            <h3 className="text-2xl font-bold mb-2">{selectedBook.title}</h3>
            <div className="flex items-center mb-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <FaStar
                  key={i}
                  className={i <= Math.round(selectedBook.rating) ? "text-yellow-400" : "text-gray-300"}
                />
              ))}
              <span className="ml-2 text-sm text-gray-700">{selectedBook.rating?.toFixed(1) || "0.0"}</span>
            </div>
            <div className="mb-2 text-gray-600">Author: {selectedBook.author}</div>
            <div className="mb-4 text-blue-700 font-semibold">
              Seller: {selectedBook.seller?.name || selectedBook.seller || "Unknown"}
            </div>

            {/* Removed Book Summary section */}

            {/* Show seller message if present */}
            {selectedBook.message && (
              <div className="mb-4 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded text-yellow-800">
                <span className="font-bold">Seller's Message:</span>
                <div className="mt-1 whitespace-pre-line">{selectedBook.message}</div>
              </div>
            )}
            
            {/* Add Review Form */}
            <div className="mb-4">
              <h4 className="font-semibold mb-2">Add Your Review:</h4>
              <form onSubmit={handleReviewSubmit} className="mb-4 flex flex-col gap-2">
                <div className="flex items-center gap-2 mb-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <FaStar
                      key={i}
                      className={`cursor-pointer transition-colors duration-150 ${
                        (hoverRating || reviewInput.rating) >= i
                          ? "text-yellow-400"
                          : "text-gray-300"
                      }`}
                      onMouseEnter={() => setHoverRating(i)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => handleStarClick(i)}
                    />
                  ))}
                  <span className="ml-2 text-sm text-gray-700">{hoverRating || reviewInput.rating || ""}</span>
                </div>
                <textarea
                  name="comment"
                  value={reviewInput.comment}
                  onChange={handleReviewInput}
                  rows={2}
                  className="w-full border rounded p-2 mb-2"
                  placeholder="Write your review..."
                  required
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition"
                    disabled={submittingReview}
                  >
                    {submittingReview ? "Submitting..." : "Submit Review"}
                  </button>
                  <button
                    type="button"
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
                    onClick={() => setShowLocation((v) => !v)}
                  >
                    {showLocation ? "Hide Location" : "See Location"}
                  </button>
                </div>
              </form>
              {/* Show location/map or message if toggled */}
              {showLocation && (
                selectedBook.address ? (
                  <div className="mb-4">
                    <div className="font-bold mb-1 text-green-700">Seller's Address:</div>
                    <div className="mb-2 text-gray-700">{selectedBook.address}</div>
                    <iframe
                      title="Seller Location"
                      width="100%"
                      height="220"
                      className="rounded-lg border"
                      style={{ border: 0 }}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                      src={`https://www.google.com/maps?q=${encodeURIComponent(selectedBook.address)}&output=embed`}
                    ></iframe>
                  </div>
                ) : (
                  <div className="mb-4 text-red-600 font-semibold">Address is not available</div>
                )
              )}
              <h4 className="font-semibold mb-2">Reviews:</h4>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {reviews && reviews.length > 0 ? (
                  reviews.map((review, idx) => (
                    <div key={review._id || idx} className="border-b pb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-bold">{review.name || "User"}</span>
                        {[1, 2, 3, 4, 5].map((i) => (
                          <FaStar
                            key={i}
                            className={i <= review.rating ? "text-yellow-400 text-xs" : "text-gray-300 text-xs"}
                            size={12}
                          />
                        ))}
                        <span className="text-xs text-gray-500 ml-2">{review.rating}/5</span>
                      </div>
                      <div className="text-gray-700 text-sm">{review.comment}</div>
                    </div>
                  ))
                ) : (
                  <div className="text-gray-500 text-sm">No reviews yet.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Update Summary Modal */}
      {showSummary && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-lg w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Book Summary</h3>
              <button
                onClick={() => setShowSummary(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ×
              </button>
            </div>
            <div className="min-h-[100px] flex items-center justify-center">
              {loadingSummary ? (
                <div className="text-gray-600 animate-pulse">Generating summary...</div>
              ) : (
                <p className="text-gray-700 leading-relaxed">{currentSummary}</p>
              )}
            </div>
            <button
              className="mt-4 bg-yellow-400 text-white px-4 py-2 rounded-lg hover:bg-yellow-500 w-full"
              onClick={() => setShowSummary(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default BookList;