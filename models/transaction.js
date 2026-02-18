const mongoose = require('mongoose');
const { Schema } = mongoose;

const transactionSchema = new Schema({
 
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  book: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Book"
  },
  issueDate: Date,
  returnDate: Date,
  returned: {
    type: Boolean,
    default: false
  },
  fine: {
    type: Number,
    default: 0
  },
  finePaid: {
    type: Boolean,
    default: false
  }

  })

const Transaction = mongoose.model("book",transactionSchema);

module.exports = Transaction;