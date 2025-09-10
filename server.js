import express from "express";
import bodyParser from "body-parser";
import Joi from "joi";

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());

// In-memory storage
let ships = [];
let idCounter = 1;

// Validation schema
const shipSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
});

// Routes

// GET all ships
app.get("/ships", (req, res) => {
  res.status(200).json(ships);
});

// POST add a new ship
app.post("/ships", (req, res) => {
  const { error } = shipSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  const newShip = {
    id: idCounter++,
    name: req.body.name,
    email: req.body.email,
    createdAt: new Date(),
  };

  ships.push(newShip);
  res.status(201).json(newShip);
});

// GET a ship by ID
app.get("/ships/:id", (req, res) => {
  const ship = ships.find((s) => s.id === parseInt(req.params.id));
  if (!ship) {
    return res.status(404).json({ error: "Ship not found" });
  }
  res.status(200).json(ship);
});

// PUT update a ship
app.put("/ships/:id", (req, res) => {
  const ship = ships.find((s) => s.id === parseInt(req.params.id));
  if (!ship) {
    return res.status(404).json({ error: "Ship not found" });
  }

  const { error } = shipSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  ship.name = req.body.name;
  ship.email = req.body.email;
  res.status(200).json(ship);
});

// DELETE a ship
app.delete("/ships/:id", (req, res) => {
  const index = ships.findIndex((s) => s.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: "Ship not found" });
  }

  const deleted = ships.splice(index, 1);
  res.status(200).json({ message: "Ship deleted", deleted });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});