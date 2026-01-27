const express = require("express");
const path = require("path");
const { v4: uuidv4 } = require("uuid"); // Unique ID ke liye
const methodOverride = require("method-override"); // Delete/Patch ke liye
const app = express();

app.use(express.urlencoded({ extended: true })); // Form data read karne ke liye
app.use(methodOverride("_method"));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

let posts = [
    { id: uuidv4(), username: "Hamdan_Zangi", content: "Hard work pays off!", image: "/images/post1.jpg" },
    { id: uuidv4(), username: "Junaid_Alam", content: "Mera naya project!", image: "/images/post2.jpg" }
];

// 1. Saari posts dikhane ke liye
app.get("/posts", (req, res) => {
    res.render("index", { posts });
});

// 2. Nayi post ka form
app.get("/posts/new", (req, res) => {
    res.render("new");
});

// 3. Nayi post save karne ke liye
app.post("/posts", (req, res) => {
    let { username, content, image } = req.body;
    posts.push({ id: uuidv4(), username, content, image: image || "/images/default.jpg" });
    res.redirect("/posts");
});

// 4. Edit karne ka form
app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit", { post });
});

// 5. Post update karne ke liye
app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let newContent = req.body.content;
    let post = posts.find((p) => id === p.id);
    post.content = newContent;
    res.redirect("/posts");
});

// 6. Post delete karne ke liye
app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;
    posts = posts.filter((p) => id !== p.id);
    res.redirect("/posts");
});

app.listen(8080, () => console.log("Server running on http://localhost:8080/posts"));