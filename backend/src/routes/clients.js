const express = require("express");
const prisma = require("../lib/prisma");
const router = express.Router();

const validateClient = ({ nom, prenom, email }) => {
  const errors = [];
  if (!nom || typeof nom !== "string") errors.push("nom is required and must be a string");
  if (!prenom || typeof prenom !== "string") errors.push("prenom is required and must be a string");
  if (!email || typeof email !== "string") errors.push("email is required and must be a string");
  return errors;
};

router.get("/", async (req, res, next) => {
  try {
    const clients = await prisma.client.findMany({ orderBy: { created_at: "desc" } });
    res.json(clients);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const errors = validateClient(req.body);
    if (errors.length) return res.status(400).json({ errors });

    const client = await prisma.client.create({
      data: {
        nom: req.body.nom,
        prenom: req.body.prenom,
        email: req.body.email,
        telephone: req.body.telephone || null,
      },
    });

    res.status(201).json(client);
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(409).json({ error: "A client with this email already exists" });
    }
    next(err);
  }
});

module.exports = router;
