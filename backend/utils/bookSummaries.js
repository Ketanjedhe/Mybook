const bookSummaries = {
  "Let Us C": "Let Us C by Yashwant Kanitkar is a comprehensive guide to C programming language, perfect for beginners. The book covers fundamental concepts, control structures, functions, arrays, and pointers with practical examples and exercises. It's widely used in academic institutions for its clear explanations and structured approach to learning C programming.",
  // Add more predefined summaries as needed
};

const getBookSummary = (title, author) => {
  // Check for exact title match
  if (bookSummaries[title]) {
    return bookSummaries[title];
  }

  // Generic summary if no predefined summary exists
  return `${title} by ${author} is a notable work in its field. While we don't have a detailed summary available at the moment, the book has contributed significantly to its genre. For more specific details, please check back later.`;
};

module.exports = { getBookSummary };
