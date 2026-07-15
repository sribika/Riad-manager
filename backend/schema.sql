-- ============================================
-- Riad Manager — Database Schema
-- ============================================
-- PostgreSQL 15+
-- Run: psql -U postgres -d riad_db -f schema.sql

-- Drop tables in reverse dependency order
DROP TABLE IF EXISTS reservations CASCADE;
DROP TABLE IF EXISTS chambres    CASCADE;
DROP TABLE IF EXISTS clients     CASCADE;
DROP TABLE IF EXISTS riads       CASCADE;

-- ============================================
-- 1. RIADS (Properties)
-- ============================================
CREATE TABLE riads (
    id          SERIAL       PRIMARY KEY,
    nom         VARCHAR(150) NOT NULL,
    description TEXT,
    ville       VARCHAR(100) NOT NULL,
    adresse     VARCHAR(255) NOT NULL,
    prix_nuit   DECIMAL(10,2) NOT NULL CHECK (prix_nuit > 0),
    image_url   TEXT,
    created_at  TIMESTAMP    NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);

-- ============================================
-- 2. CHAMBRES (Rooms)
-- ============================================
CREATE TABLE chambres (
    id         SERIAL       PRIMARY KEY,
    riad_id    INTEGER      NOT NULL REFERENCES riads(id) ON DELETE CASCADE,
    numero     VARCHAR(20)  NOT NULL,
    type       VARCHAR(50)  NOT NULL,
    capacite   INTEGER      NOT NULL CHECK (capacite > 0),
    prix_nuit  DECIMAL(10,2) NOT NULL CHECK (prix_nuit > 0),
    disponible BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP    NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP    NOT NULL DEFAULT NOW(),
    UNIQUE (riad_id, numero)
);

-- ============================================
-- 3. CLIENTS
-- ============================================
CREATE TABLE clients (
    id         SERIAL       PRIMARY KEY,
    nom        VARCHAR(100) NOT NULL,
    prenom     VARCHAR(100) NOT NULL,
    email      VARCHAR(255) NOT NULL UNIQUE,
    telephone  VARCHAR(30),
    created_at TIMESTAMP    NOT NULL DEFAULT NOW()
);

-- ============================================
-- 4. RESERVATIONS
-- ============================================
CREATE TABLE reservations (
    id            SERIAL       PRIMARY KEY,
    chambre_id    INTEGER      NOT NULL REFERENCES chambres(id) ON DELETE CASCADE,
    client_id     INTEGER      NOT NULL REFERENCES clients(id)  ON DELETE CASCADE,
    date_debut    DATE         NOT NULL,
    date_fin      DATE         NOT NULL,
    statut        VARCHAR(20)  NOT NULL DEFAULT 'confirmee'
                               CHECK (statut IN ('confirmee', 'annulee', 'en_attente')),
    montant_total DECIMAL(10,2) NOT NULL CHECK (montant_total >= 0),
    created_at    TIMESTAMP    NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_dates CHECK (date_fin > date_debut)
);

-- Index for fast overlap checks
CREATE INDEX idx_reservations_chambre_dates
    ON reservations (chambre_id, date_debut, date_fin);
