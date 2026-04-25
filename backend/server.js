const express = require("express");
const cors = require("cors");
const session = require("express-session");

const app = express();

// middleware
app.use(
  cors({
    origin: "https://xf7jk3-3000.csb.app",
    credentials: true,
  })
);

app.use(express.json());

app.use(
  session({
    secret: "secret_key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false,
      sameSite: "lax",
    },
  })
);

const users = [{ id: 1, username: "admin", password: "123" }];

let posts = [
  {
    id: 1,
    slug: "first-post",
    title: "First Post",
    description: "Hello world",
  },
];

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    req.session.userId = user.id;
    res.json({ message: "Login success" });
  } else {
    res.status(401).json({ message: "Invalid" });
  }
});

function auth(req, res, next) {
  if (req.session.userId) next();
  else res.status(401).json({ message: "Unauthorized" });
}

app.get("/posts", (req, res) => {
  res.json(posts);
});

app.get("/posts/:slug", (req, res) => {
  const post = posts.find((p) => p.slug === req.params.slug);
  res.json(post);
});

app.post("/posts", auth, (req, res) => {
  const newPost = {
    id: posts.length + 1,
    ...req.body,
  };

  posts.push(newPost);
  res.json(newPost);
});

app.listen(8080, () => {
  console.log("Server running");
});
