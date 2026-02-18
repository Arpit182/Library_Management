const mongoose = require('mongoose');
const { Schema } = mongoose;

const membershipSchema = new Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  startDate: Date,
  endDate: Date,
  status: {
    type: String,
    enum: ["active", "expired", "cancelled"],
    default: "active"
  }
 })

const Membership = mongoose.model("book",membershipSchema);

module.exports = Membership;