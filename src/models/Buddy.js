const mongoose = require('mongoose');

const buddySchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  age: { type: Number, required: true },
  gender: { type: String, enum: ['Đực', 'Cái'], required: true },
  breed: { type: String, required: true },
  image: { type: String, required: true },
  description: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Buddy', buddySchema);