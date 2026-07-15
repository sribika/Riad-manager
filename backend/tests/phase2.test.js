const assert = require("assert");
const prisma = require("../src/lib/prisma");
const app = require("../src/server");

const json = (obj) => ({
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(obj),
});

async function request(base, path, init = {}) {
  const url = `${base}${path}`;
  const res = await fetch(url, init);
  const text = await res.text();
  let body;
  try {
    body = text ? JSON.parse(text) : null;
  } catch (err) {
    body = text;
  }
  return { res, body };
}

async function run() {
  const server = app.listen(0);
  const port = server.address().port;
  const base = `http://localhost:${port}`;

  console.log("Setting up Phase 2 tests...");

  await prisma.reservation.deleteMany();
  await prisma.chambre.deleteMany();
  await prisma.client.deleteMany();
  await prisma.riad.deleteMany();

  const riad = await prisma.riad.create({
    data: {
      nom: "Test Riad",
      description: "Test riad for Phase 2 checks",
      ville: "Marrakech",
      adresse: "1 Rue Test",
      prix_nuit: 250.0,
      image_url: null,
    },
  });

  const client = await prisma.client.create({
    data: {
      nom: "Test",
      prenom: "Client",
      email: "phase2-client@example.com",
      telephone: "+212600000000",
    },
  });

  // 1) GET /api/riads
  const listResult = await request(base, "/api/riads");
  assert.strictEqual(listResult.res.status, 200, "GET /api/riads should return 200");
  assert.ok(Array.isArray(listResult.body), "GET /api/riads should return an array");
  assert.ok(listResult.body.some((item) => item.id === riad.id), "Created riad should exist in GET /api/riads response");

  // 2) POST /api/chambres
  const chambrePayload = {
    riad_id: riad.id,
    numero: "101",
    type: "Suite",
    capacite: 2,
    prix_nuit: 320.0,
  };

  const chambreResult = await request(base, "/api/chambres", {
    method: "POST",
    ...json(chambrePayload),
  });
  assert.strictEqual(chambreResult.res.status, 201, "POST /api/chambres should return 201");
  assert.strictEqual(chambreResult.body.riad_id, riad.id,
    "Created chambre should be linked to the correct riad");

  // 3) GET /api/riads/:id/chambres
  const chambresResult = await request(base, `/api/riads/${riad.id}/chambres`);
  assert.strictEqual(chambresResult.res.status, 200, "GET /api/riads/:id/chambres should return 200");
  assert.ok(Array.isArray(chambresResult.body), "Chambres response should be an array");
  assert.strictEqual(chambresResult.body.length, 1, "Riad should have one chambre");

  // 4) POST /api/reservations
  const reservationPayload = {
    chambre_id: chambreResult.body.id,
    client_id: client.id,
    date_debut: "2026-08-10",
    date_fin: "2026-08-15",
    montant_total: 1600.0,
  };

  const reservationResult = await request(base, "/api/reservations", {
    method: "POST",
    ...json(reservationPayload),
  });
  assert.strictEqual(reservationResult.res.status, 201, "POST /api/reservations should return 201");
  assert.strictEqual(reservationResult.body.chambre_id, chambreResult.body.id,
    "Created reservation should reference the correct chambre");

  const conflictPayload = {
    chambre_id: chambreResult.body.id,
    client_id: client.id,
    date_debut: "2026-08-12",
    date_fin: "2026-08-18",
    montant_total: 1920.0,
  };

  const conflictResult = await request(base, "/api/reservations", {
    method: "POST",
    ...json(conflictPayload),
  });
  assert.strictEqual(conflictResult.res.status, 409, "OVERLAP should return 409 conflict");
  assert.ok(conflictResult.body.error, "Conflict response should include an error message");

  console.log("All Phase 2 API tests passed.");

  await prisma.$disconnect();
  server.close();
}

run().catch((error) => {
  if (error?.meta?.cause?.message?.includes("Authentication failed")) {
    console.error("Phase 2 tests failed: database authentication failed. Please verify backend/.env DATABASE_URL and ensure your local PostgreSQL credentials are correct.");
  } else {
    console.error("Phase 2 tests failed:", error);
  }
  process.exit(1);
});
