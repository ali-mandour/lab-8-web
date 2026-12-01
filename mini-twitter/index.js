import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json()); 


const posts = [];
let nextPostId = 1;
let nextCommentId = 1;

function findPost(id) {
  return posts.find((p) => p.id === Number(id));
}

// read all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// read one post
app.get("/posts/:id", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "post not found" });
  }
  res.json(post);
});

// upload a post
app.post("/posts", (req, res) => {
  const { name, content } = req.body;
  if (!content) {
    return res.status(400).json({ error: "content is required" });
  }
  const post = {
    id: nextPostId++,
    name: name || "Anonymous",
    content,
    comments: [],
  };
  posts.push(post);
  res.status(201).json(post);
});

// edit a post
app.put("/posts/:id", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "post not found" });
  }
  const { content } = req.body;
  if (!content) {
    return res.status(400).json({ error: "content is required" });
  }
  post.content = content;
  res.json(post);
});

// delete a post
app.delete("/posts/:id", (req, res) => {
  const index = posts.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: "post not found" });
  }
  const [deleted] = posts.splice(index, 1);
  res.json(deleted);
});

// add a comment to a post
app.post("/posts/:id/comments", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "post not found" });
  }
  const { comment: text } = req.body;
  if (!text) {
    return res.status(400).json({ error: "comment is required" });
  }
  const comment = { id: nextCommentId++, comment: text };
  post.comments.push(comment);
  res.status(201).json(comment);
});

// read a post's comments
app.get("/posts/:id/comments", (req, res) => {
  const post = findPost(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "post not found" });
  }
  res.json(post.comments);
});

app.listen(3000, () => console.log("Server listening on port 3000"));