import { useState } from 'react';
import { getBookSummary } from '../utils/groqAIUtils';

function BookDetail({ book }) {
  const [summary, setSummary] = useState('');
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  const [summaryError, setSummaryError] = useState('');

  const handleGetSummary = async () => {
    setIsLoadingSummary(true);
    setSummaryError('');
    try {
      const bookSummary = await getBookSummary(book.title, book.author);
      setSummary(bookSummary);
    } catch (error) {
      setSummaryError(error.message);
    } finally {
      setIsLoadingSummary(false);
    }
  };

  return (
    <div>
      {/* ...existing book details code... */}
      
      <div className="button-group">
        <button onClick={handleAddToCart}>Add to Cart</button>
        <button 
          onClick={handleGetSummary}
          disabled={isLoadingSummary}
        >
          {isLoadingSummary ? 'Loading...' : 'Check Summary'}
        </button>
        <button onClick={handleLike}>Like</button>
      </div>

      {summary && (
        <div className="summary-section">
          <h3>Book Summary</h3>
          <p>{summary}</p>
        </div>
      )}
      {summaryError && (
        <div className="error-message">
          {summaryError}
        </div>
      )}
      
      {/* ...rest of the component... */}
    </div>
  );
}

export default BookDetail;
