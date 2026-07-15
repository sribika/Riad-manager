const express = require("express");
const prisma = require("../lib/prisma");
const router = express.Router();

const validateRiad = ({ nom, ville, adresse, prix_nuit }) => {
  const errors = [];
  if (!nom || typeof nom !== "string") errors.push("nom is required and must be a string");
  if (!ville || typeof ville !== "string") errors.push("ville is required and must be a string");
  if (!adresse || typeof adresse !== "string") errors.push("adresse is required and must be a string");
  if (prix_nuit === undefined || prix_nuit === null || Number(prix_nuit) <= 0)
    errors.push("prix_nuit is required and must be a positive number");
  return errors;
};

router.get("/", async (req, res, next) => {
  try {
    const riads = await prisma.riad.findMany({
      orderBy: { created_at: "desc" },
    });
    res.json(riads);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid riad id" });

    const riad = await prisma.riad.findUnique({
      where: { id },
      include: { chambres: true },
    });

    if (!riad) return res.status(404).json({ error: "Riad not found" });
    res.json(riad);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const errors = validateRiad(req.body);
    if (errors.length) return res.status(400).json({ errors });

    const riad = await prisma.riad.create({
      data: {
        nom: req.body.nom,
        description: req.body.description || null,
        ville: req.body.ville,
        adresse: req.body.adresse,
        prix_nuit: Number(req.body.prix_nuit),
        image_url: req.body.image_url || null,
      },
    });

    res.status(201).json(riad);
  } catch (err) {
    next(err);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid riad id" });

    const errors = validateRiad(req.body);
    if (errors.length) return res.status(400).json({ errors });

    const riad = await prisma.riad.update({
      where: { id },
      data: {
        nom: req.body.nom,
        description: req.body.description || null,
        ville: req.body.ville,
        adresse: req.body.adresse,
        prix_nuit: Number(req.body.prix_nuit),
        image_url: req.body.image_url || null,
      },
    });

    res.json(riad);
  } catch (err) {
    if (err.code === "P2025") return res.status(404).json({ error: "Riad not found" });
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid riad id" });

    await prisma.riad.delete({ where: { id } });
    res.status(204).end();
  } catch (err) {
    if (err.code === "P2025") return res.status(404).json({ error: "Riad not found" });
    next(err);
  }
});

router.get("/:id/chambres", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid riad id" });

    const riad = await prisma.riad.findUnique({
      where: { id },
      include: { chambres: true },
    });

    if (!riad) return res.status(404).json({ error: "Riad not found" });
    res.json(riad.chambres);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
