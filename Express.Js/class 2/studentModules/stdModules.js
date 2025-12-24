const mongoose = require("mongoose");

const schema = new mongoose.Schema( {
    firstName: String,
    lastName: String,
    enrollment: Number,
    sem: Number,
    branch: String,
});

module.exports = mongoose.model("Students", schema);