const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let crises = []; // in-memory storage
let idCounter = 1;

// CREATE
app.post("/crises", (req, res) => {
  const { title, description } = req.body;

  const newCrisis = {
    id: idCounter++,
    title,
    description,
  };

  crises.push(newCrisis);
  res.json(newCrisis);
});

// GET ALL
app.get("/crises", (req, res) => {
  res.json(crises);
});

// GET SINGLE
app.get("/crises/:id", (req, res) => {
  const crisis = crises.find(c => c.id == req.params.id);
  res.json(crisis);
});

// UPDATE
app.put("/crises/:id", (req, res) => {
  const crisis = crises.find(c => c.id == req.params.id);

  if (crisis) {
    crisis.title = req.body.title;
    crisis.description = req.body.description;
    res.json(crisis);
  } else {
    res.status(404).json({ message: "Not found" });
  }
});

// DELETE
app.delete("/crises/:id", (req, res) => {
  crises = crises.filter(c => c.id != req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(5000, () => console.log("Server running on port 5000"));