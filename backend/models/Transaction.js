const mongoose = require("mongoose");
const transactionSchema =  require("../schemas/transactionSchema.js");

const Transaction = mongoose.model("Transaction", transactionSchema);

module.exports = Transaction;