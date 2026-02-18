const mongoose = require('mongoose');
const { Schema } = mongoose;

const bookSchema = new Schema({
    title: {
      type: String,
      required: true
    },
    author: {
      type: String,
      required: true
    },
    category: {
      type: String
    },
    totalCopies: {
      type: Number,
      required: true
    },
    availableCopies: {
      type: Number,
      required: true
    }
  },
  { timestamps: true }
);



const Book = mongoose.model("book",bookSchema);

module.exports = Book;