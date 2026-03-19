const Buddy = require('../models/Buddy');

exports.findAllBuddies = async () => {
  return await Buddy.find().populate('category');
};

exports.findBuddyById = async (id) => {
  return await Buddy.findById(id).populate('category');
};

exports.createBuddy = async (buddyData) => {
  const buddy = new Buddy(buddyData);
  return await buddy.save();
};

exports.updateBuddy = async (id, buddyData) => {
  return await Buddy.findByIdAndUpdate(id, buddyData, { new: true });
};

exports.deleteBuddy = async (id) => {
  return await Buddy.findByIdAndDelete(id);
};