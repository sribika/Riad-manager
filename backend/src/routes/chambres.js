const express = require("express");
const prisma = require("../lib/prisma");
const router = express.Router();

const validateChambre = ({ riad_id, numero, type, capacite, prix_nuit }) => {
  const errors = [];
  if (!riad_id || Number.isNaN(Number(riad_id))) errors.push("riad_id is required and must be a number");
  if (!numero || typeof numero !== "string") errors.push("numero is required and must be a string");
  if (!type || typeof type !== "string") errors.push("type is required and must be a string");
  if (capacite === undefined || capacite === null || Number(capacite) <= 0)
    errors.push("capacite is required and must be a positive integer");
  if (prix_nuit === undefined || prix_nuit === null || Number(prix_nuit) <= 0)
    errors.push("prix_nuit is required and must be a positive number");
  return errors;
};

router.post("/", async (req, res, next) => {
  try {
    const errors = validateChambre(req.body);
    if (errors.length) return res.status(400).json({ errors });

    const chambre = await prisma.chambre.create({
      data: {
        riad_id: Number(req.body.riad_id),
        numero: req.body.numero,
        type: req.body.type,
        capacite: Number(req.body.capacite),
        prix_nuit: Number(req.body.prix_nuit),
        disponible: req.body.disponible === undefined ? true : Boolean(req.body.disponible),
      },
    });

    res.status(201).json(chambre);
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(409).json({ error: "A chambre with this riad_id and numero already exists" });
    }
    if (err.code === "P2025") {
      return res.status(404).json({ error: "Referenced riad does not exist" });
    }
    next(err);
  }
});

module.exports = router;
