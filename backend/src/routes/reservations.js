const express = require("express");
const prisma = require("../lib/prisma");
const router = express.Router();

const validateReservation = ({ chambre_id, client_id, date_debut, date_fin, montant_total }) => {
  const errors = [];
  if (!chambre_id || Number.isNaN(Number(chambre_id))) errors.push("chambre_id is required and must be a number");
  if (!client_id || Number.isNaN(Number(client_id))) errors.push("client_id is required and must be a number");
  if (!date_debut || isNaN(Date.parse(date_debut))) errors.push("date_debut is required and must be a valid date");
  if (!date_fin || isNaN(Date.parse(date_fin))) errors.push("date_fin is required and must be a valid date");
  if (new Date(date_fin) <= new Date(date_debut)) errors.push("date_fin must be after date_debut");
  if (montant_total === undefined || montant_total === null || Number(montant_total) < 0)
    errors.push("montant_total is required and must be a non-negative number");
  return errors;
};

router.post("/", async (req, res, next) => {
  try {
    const errors = validateReservation(req.body);
    if (errors.length) return res.status(400).json({ errors });

    const chambreId = Number(req.body.chambre_id);
    const dateDebut = new Date(req.body.date_debut);
    const dateFin = new Date(req.body.date_fin);

    const conflict = await prisma.reservation.findFirst({
      where: {
        chambre_id: chambreId,
        statut: { not: "annulee" },
        AND: [
          { date_debut: { lt: dateFin } },
          { date_fin: { gt: dateDebut } },
        ],
      },
    });

    if (conflict) {
      return res.status(409).json({ error: "Reservation conflict: the room is already booked for that date range" });
    }

    const reservation = await prisma.reservation.create({
      data: {
        chambre_id: chambreId,
        client_id: Number(req.body.client_id),
        date_debut: dateDebut,
        date_fin: dateFin,
        statut: req.body.statut || "confirmee",
        montant_total: Number(req.body.montant_total),
      },
    });

    res.status(201).json(reservation);
  } catch (err) {
    if (err.code === "P2025") {
      return res.status(404).json({ error: "Referenced chambre or client not found" });
    }
    next(err);
  }
});

module.exports = router;
