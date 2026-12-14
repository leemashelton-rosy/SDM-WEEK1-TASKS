
// BLOG DATABASE SCHEMA

// Users collection
const users = {
  _id: ObjectId,
  username: String,
  email: String,
  createdAt: Date
};

// Posts collection
const posts = {
  _id: ObjectId,
  userId: ObjectId,
  title: String,
  content: String,
  createdAt: Date
};

// Comments collection
const comments = {
  _id: ObjectId,
  postId: ObjectId,
  userId: ObjectId,
  commentText: String,
  createdAt: Date
};
