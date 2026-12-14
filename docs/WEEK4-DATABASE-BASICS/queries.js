
use("blogDB");

// INSERT
db.users.insertOne({
  username: "Arun",
  email: "arun@gmail.com",
  createdAt: new Date()
});

db.posts.insertOne({
  userId: ObjectId("650000000000000000000001"),
  title: "Introduction to MongoDB",
  content: "MongoDB is a NoSQL database.",
  createdAt: new Date()
});

db.comments.insertOne({
  postId: ObjectId("660000000000000000000001"),
  userId: ObjectId("650000000000000000000001"),
  commentText: "Very useful article!",
  createdAt: new Date()
});

// READ
db.users.find();
db.posts.find();
db.comments.find();

// UPDATE
db.posts.updateOne(
  { title: "Introduction to MongoDB" },
  { $set: { title: "MongoDB Basics" } }
);

// DELETE
db.comments.deleteOne({
  commentText: "Very useful article!"
});

// JOIN using lookup
db.posts.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "userId",
      foreignField: "_id",
      as: "author"
    }
  }
]);
