import express from 'express';
const router = express.Router();
import {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  createBookReview,
  getTopBooks,
} from '../controllers/bookController.js';
import { protect, admin } from '../middleware/authMiddleware.js';
import checkObjectId from '../middleware/checkObjectId.js';

/**
 * @swagger
 * tags:
 *   name: Books
 *   description: Book management and retrieval
 */

/**
 * @swagger
 * /api/books:
 *   get:
 *     summary: Get all books
 *     tags: [Books]
 *     parameters:
 *       - in: query
 *         name: keyword
 *         schema:
 *           type: string
 *         description: Search keyword (matches title, author, or genre)
 *       - in: query
 *         name: pageNumber
 *         schema:
 *           type: integer
 *         description: Page number for pagination
 *     responses:
 *       200:
 *         description: List of books with pagination info
 *   post:
 *     summary: Create a new book (Admin only)
 *     tags: [Books]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       201:
 *         description: Book created successfully
 *       401:
 *         description: Not authorized
 */
router.route('/').get(getBooks).post(protect, admin, createBook);

/**
 * @swagger
 * /api/books/top:
 *   get:
 *     summary: Get top rated books
 *     tags: [Books]
 *     responses:
 *       200:
 *         description: List of top 3 rated books
 */
router.get('/top', getTopBooks);

/**
 * @swagger
 * /api/books/{id}/reviews:
 *   post:
 *     summary: Create a review for a book
 *     tags: [Books]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               rating:
 *                 type: number
 *               comment:
 *                 type: string
 *     responses:
 *       201:
 *         description: Review added
 *       400:
 *         description: Book already reviewed
 */
router.route('/:id/reviews').post(protect, checkObjectId, createBookReview);

/**
 * @swagger
 * /api/books/{id}:
 *   get:
 *     summary: Get a single book by ID
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Book data
 *       404:
 *         description: Book not found
 *   put:
 *     summary: Update a book (Admin only)
 *     tags: [Books]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Book updated
 *       404:
 *         description: Book not found
 *   delete:
 *     summary: Delete a book (Admin only)
 *     tags: [Books]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Book removed
 *       404:
 *         description: Book not found
 */
router
  .route('/:id')
  .get(checkObjectId, getBookById)
  .put(protect, admin, checkObjectId, updateBook)
  .delete(protect, admin, checkObjectId, deleteBook);

export default router;
