-- ============================================
-- Riad Manager — Seed Data
-- ============================================
-- Run: psql -U postgres -d riad_db -f seed.sql

-- Clear existing data
TRUNCATE reservations, chambres, clients, riads RESTART IDENTITY CASCADE;

-- ============================================
-- RIADS (3 properties)
-- ============================================
INSERT INTO riads (nom, description, ville, adresse, prix_nuit, image_url) VALUES
(
    'Riad Jardin des Roses',
    'Un riad traditionnel niché au cœur de la médina de Marrakech, avec un magnifique jardin intérieur orné de roses et une fontaine centrale. Architecture authentique et hospitalité marocaine.',
    'Marrakech',
    '12 Derb Sidi Bouloukat, Médina',
    850.00,
    '/images/riads/riad-roses.jpg'
),
(
    'Riad Bleu de Fès',
    'Élégant riad aux mosaïques bleues caractéristiques de Fès, offrant une vue panoramique sur la médina depuis sa terrasse. Décoration raffinée mêlant artisanat fassi et confort moderne.',
    'Fès',
    '8 Zkak Roumane, Fès el-Bali',
    720.00,
    '/images/riads/riad-bleu.jpg'
),
(
    'Riad Palais Andalou',
    'Ancien palais reconverti en maison d''hôtes de luxe, ce riad séduit par ses plafonds en cèdre sculpté, ses zellige multicolores et son hammam privé. Une expérience royale à Essaouira.',
    'Essaouira',
    '5 Rue Ibn Rochd, Médina',
    1100.00,
    '/images/riads/riad-andalou.jpg'
);

-- ============================================
-- CHAMBRES (6 rooms: 2 per riad)
-- ============================================
INSERT INTO chambres (riad_id, numero, type, capacite, prix_nuit, disponible) VALUES
-- Riad Jardin des Roses (id=1)
(1, '101', 'Suite',   3, 850.00,  TRUE),
(1, '102', 'Double',  2, 550.00,  TRUE),

-- Riad Bleu de Fès (id=2)
(2, '201', 'Suite',   4, 720.00,  TRUE),
(2, '202', 'Single',  1, 380.00,  TRUE),

-- Riad Palais Andalou (id=3)
(3, '301', 'Royale',  2, 1100.00, TRUE),
(3, '302', 'Double',  2, 700.00,  TRUE);

-- ============================================
-- CLIENTS (2 sample clients)
-- ============================================
INSERT INTO clients (nom, prenom, email, telephone) VALUES
('Benali',   'Youssef', 'youssef.benali@email.com',  '+212 6 12 34 56 78'),
('Dupont',   'Marie',   'marie.dupont@email.com',     '+33 6 98 76 54 32');

-- ============================================
-- RESERVATIONS (2 sample bookings)
-- ============================================
INSERT INTO reservations (chambre_id, client_id, date_debut, date_fin, statut, montant_total) VALUES
(1, 1, '2026-07-20', '2026-07-25', 'confirmee',  4250.00),  -- 5 nights × 850
(4, 2, '2026-08-01', '2026-08-04', 'en_attente', 1140.00);  -- 3 nights × 380
