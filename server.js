import express from "express";

const app = express();

// Serve current folder
app.use(express.static("."));

// Default route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(3000, () => {
  console.log("Server is running on PORT : 3000");
});
