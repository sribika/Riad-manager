require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");
const { Pool } = require("pg");

const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding database...\n");

  // Clear existing data in reverse dependency order
  await prisma.reservation.deleteMany();
  await prisma.chambre.deleteMany();
  await prisma.client.deleteMany();
  await prisma.riad.deleteMany();

  // ── Riads ──────────────────────────────────────────────
  const riad1 = await prisma.riad.create({
    data: {
      nom: "Riad Jardin des Roses",
      description:
        "Un riad traditionnel niché au cœur de la médina de Marrakech, avec un magnifique jardin intérieur orné de roses et une fontaine centrale. Architecture authentique et hospitalité marocaine.",
      ville: "Marrakech",
      adresse: "12 Derb Sidi Bouloukat, Médina",
      prix_nuit: 850.0,
      image_url: "/images/riads/riad-roses.jpg",
    },
  });

  const riad2 = await prisma.riad.create({
    data: {
      nom: "Riad Bleu de Fès",
      description:
        "Élégant riad aux mosaïques bleues caractéristiques de Fès, offrant une vue panoramique sur la médina depuis sa terrasse. Décoration raffinée mêlant artisanat fassi et confort moderne.",
      ville: "Fès",
      adresse: "8 Zkak Roumane, Fès el-Bali",
      prix_nuit: 720.0,
      image_url: "/images/riads/riad-bleu.jpg",
    },
  });

  const riad3 = await prisma.riad.create({
    data: {
      nom: "Riad Palais Andalou",
      description:
        "Ancien palais reconverti en maison d'hôtes de luxe, ce riad séduit par ses plafonds en cèdre sculpté, ses zellige multicolores et son hammam privé. Une expérience royale à Essaouira.",
      ville: "Essaouira",
      adresse: "5 Rue Ibn Rochd, Médina",
      prix_nuit: 1100.0,
      image_url: "/images/riads/riad-andalou.jpg",
    },
  });

  console.log(`✅ Created ${3} riads`);

  // ── Chambres ───────────────────────────────────────────
  const chambres = await Promise.all([
    // Riad Jardin des Roses
    prisma.chambre.create({
      data: {
        riad_id: riad1.id,
        numero: "101",
        type: "Suite",
        capacite: 3,
        prix_nuit: 850.0,
        disponible: true,
      },
    }),
    prisma.chambre.create({
      data: {
        riad_id: riad1.id,
        numero: "102",
        type: "Double",
        capacite: 2,
        prix_nuit: 550.0,
        disponible: true,
      },
    }),
    // Riad Bleu de Fès
    prisma.chambre.create({
      data: {
        riad_id: riad2.id,
        numero: "201",
        type: "Suite",
        capacite: 4,
        prix_nuit: 720.0,
        disponible: true,
      },
    }),
    prisma.chambre.create({
      data: {
        riad_id: riad2.id,
        numero: "202",
        type: "Single",
        capacite: 1,
        prix_nuit: 380.0,
        disponible: true,
      },
    }),
    // Riad Palais Andalou
    prisma.chambre.create({
      data: {
        riad_id: riad3.id,
        numero: "301",
        type: "Royale",
        capacite: 2,
        prix_nuit: 1100.0,
        disponible: true,
      },
    }),
    prisma.chambre.create({
      data: {
        riad_id: riad3.id,
        numero: "302",
        type: "Double",
        capacite: 2,
        prix_nuit: 700.0,
        disponible: true,
      },
    }),
  ]);

  console.log(`✅ Created ${chambres.length} chambres`);

  // ── Clients ────────────────────────────────────────────
  const client1 = await prisma.client.create({
    data: {
      nom: "Benali",
      prenom: "Youssef",
      email: "youssef.benali@email.com",
      telephone: "+212 6 12 34 56 78",
    },
  });

  const client2 = await prisma.client.create({
    data: {
      nom: "Dupont",
      prenom: "Marie",
      email: "marie.dupont@email.com",
      telephone: "+33 6 98 76 54 32",
    },
  });

  console.log(`✅ Created 2 clients`);

  // ── Reservations ───────────────────────────────────────
  await prisma.reservation.create({
    data: {
      chambre_id: chambres[0].id, // Suite 101
      client_id: client1.id,
      date_debut: new Date("2026-07-20"),
      date_fin: new Date("2026-07-25"),
      statut: "confirmee",
      montant_total: 4250.0, // 5 nights × 850
    },
  });

  await prisma.reservation.create({
    data: {
      chambre_id: chambres[3].id, // Single 202
      client_id: client2.id,
      date_debut: new Date("2026-08-01"),
      date_fin: new Date("2026-08-04"),
      statut: "en_attente",
      montant_total: 1140.0, // 3 nights × 380
    },
  });

  console.log(`✅ Created 2 reservations`);
  console.log("\n🎉 Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
