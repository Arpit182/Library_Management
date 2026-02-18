const express = require("express");
const router = express.Router();
const { protect, adminOnly } = require("../middleware/authMiddleware");
const {
  addBook,
  getAllBooks,
  updateBook,
  issueBook,
  returnBook
} = require("../controllers/bookController");

router.post("/add", protect, adminOnly, addBook);
router.put("/update/:id", protect, adminOnly, updateBook);

router.get("/all", protect, getAllBooks);

router.post("/issue", protect, issueBook);
router.post("/return", protect, returnBook);
