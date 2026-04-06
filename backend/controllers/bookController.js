import asyncHandler from '../middleware/asyncHandler.js';
import Book from '../models/bookModel.js';

// @desc    Fetch all books
// @route   GET /api/books
// @access  Public
const getBooks = asyncHandler(async (req, res) => {
  const pageSize = process.env.PAGINATION_LIMIT;
  const page = Number(req.query.pageNumber) || 1;

  const query = {};

  if (req.query.keyword) {
    query.$or = [
      { title: { $regex: req.query.keyword, $options: 'i' } },
      { author: { $regex: req.query.keyword, $options: 'i' } },
      { genre: { $regex: req.query.keyword, $options: 'i' } },
    ];
  }

  if (req.query.title) {
    query.title = { $regex: req.query.title, $options: 'i' };
  }
  if (req.query.author) {
    query.author = { $regex: req.query.author, $options: 'i' };
  }
  if (req.query.genre) {
    query.genre = { $regex: req.query.genre, $options: 'i' };
  }

  const count = await Book.countDocuments(query);
  const books = await Book.find(query)
    .limit(pageSize)
    .skip(pageSize * (page - 1));

  res.json({ books, page, pages: Math.ceil(count / pageSize) });
});

// @desc    Fetch single book
// @route   GET /api/books/:id
// @access  Public
const getBookById = asyncHandler(async (req, res) => {
  // NOTE: checking for valid ObjectId to prevent CastError moved to separate
  // middleware. See README for more info.

  const book = await Book.findById(req.params.id);
  if (book) {
    return res.json(book);
  } else {
    // NOTE: this will run if a valid ObjectId but no book was found
    // i.e. book may be null
    res.status(404);
    throw new Error('Book not found');
  }
});

// @desc    Create a book
// @route   POST /api/books
// @access  Private/Admin
const createBook = asyncHandler(async (req, res) => {
  const book = new Book({
    title: 'Sample title',
    price: 0,
    user: req.user._id,
    bookCoverImage: '/images/sample.jpg',
    author: 'Sample author',
    genre: 'Sample genre',
    countInStock: 0,
    numReviews: 0,
    description: 'Sample description',
    ISBN: '0000000000000',
    publisher: 'Sample Publisher',
    publishedDate: '2023-01-01',
    language: 'English',
    pages: 100,
  });

  const createdBook = await book.save();
  res.status(201).json(createdBook);
});

// @desc    Update a book
// @route   PUT /api/books/:id
// @access  Private/Admin
const updateBook = asyncHandler(async (req, res) => {
  const { title, price, description, bookCoverImage, author, genre, countInStock, ISBN, publisher, publishedDate, language, pages } =
    req.body;

  const book = await Book.findById(req.params.id);

  if (book) {
    book.title = title;
    book.price = price;
    book.description = description;
    book.bookCoverImage = bookCoverImage;
    book.author = author;
    book.genre = genre;
    book.countInStock = countInStock;
    book.ISBN = ISBN;
    book.publisher = publisher;
    book.publishedDate = publishedDate;
    book.language = language;
    book.pages = pages;

    const updatedBook = await book.save();
    res.json(updatedBook);
  } else {
    res.status(404);
    throw new Error('Book not found');
  }
});

// @desc    Delete a book
// @route   DELETE /api/books/:id
// @access  Private/Admin
const deleteBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (book) {
    await Book.deleteOne({ _id: book._id });
    res.json({ message: 'Book removed' });
  } else {
    res.status(404);
    throw new Error('Book not found');
  }
});

// @desc    Create new review
// @route   POST /api/books/:id/reviews
// @access  Private
const createBookReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;

  const book = await Book.findById(req.params.id);

  if (book) {
    const alreadyReviewed = book.reviews.find(
      (r) => r.user.toString() === req.user._id.toString()
    );

    if (alreadyReviewed) {
      res.status(400);
      throw new Error('Book already reviewed');
    }

    const review = {
      name: req.user.name,
      rating: Number(rating),
      comment,
      user: req.user._id,
    };

    book.reviews.push(review);

    book.numReviews = book.reviews.length;

    book.rating =
      book.reviews.reduce((acc, item) => item.rating + acc, 0) /
      book.reviews.length;

    await book.save();
    res.status(201).json({ message: 'Review added' });
  } else {
    res.status(404);
    throw new Error('Book not found');
  }
});

// @desc    Get top rated books
// @route   GET /api/books/top
// @access  Public
const getTopBooks = asyncHandler(async (req, res) => {
  const books = await Book.find({}).sort({ rating: -1 }).limit(3);

  res.json(books);
});

export {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  createBookReview,
  getTopBooks,
};
