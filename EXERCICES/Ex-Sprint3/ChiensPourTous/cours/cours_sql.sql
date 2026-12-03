-- Étape 1 : créer les 3 tables (Clients et Races avant Chiens)
DROP TABLE IF EXISTS Clients;
CREATE TABLE Clients (
    IdClient INTEGER PRIMARY KEY AUTOINCREMENT,
    NomClient VARCHAR(45) NOT NULL,
    PrenomClient VARCHAR(45) NOT NULL,
    AdressClient VARCHAR(45) NOT NULL,
    CpClient VARCHAR(10) NOT NULL,
    VilleClient VARCHAR(60) NOT NULL,
    PaysClient VARCHAR(45) NOT NULL,
    TelClient VARCHAR(45) DEFAULT NULL,
    EmailClient VARCHAR(45) DEFAULT NULL
);

DROP TABLE IF EXISTS Races;
CREATE TABLE Races (
    IdRace INTEGER PRIMARY KEY AUTOINCREMENT,
    NomRace VARCHAR(45) NOT NULL
);

DROP TABLE IF EXISTS Chiens;
CREATE TABLE Chiens (
    IdChien INTEGER PRIMARY KEY AUTOINCREMENT,
    NomChien VARCHAR(45) NOT NULL,
    IdRace INTEGER DEFAULT NULL,
    SexeChien INTEGER DEFAULT NULL CHECK (SexeChien IN (0, 1)),
    NumTatouageChien VARCHAR(45) DEFAULT NULL,
    DateNaissanceChien DATE DEFAULT NULL,
    CouleurPelageChien VARCHAR(45) DEFAULT NULL,
    IdClient INTEGER DEFAULT NULL,
    FOREIGN KEY (IdRace) REFERENCES Races(IdRace),
    FOREIGN KEY (IdClient) REFERENCES Clients(IdClient)
);

-- Étape 2 : ajouter les 2 oublis (prix et date de vente)
ALTER TABLE Chiens ADD COLUMN PrixVente INTEGER;
ALTER TABLE Chiens ADD COLUMN DateVente DATE;
-- Vérifier les colonnes de la table Chiens
PRAGMA table_info(Chiens);

-- Étape 3 : ajouter la race Chiwawa (elle aura l'id 1)
INSERT INTO Races (NomRace) VALUES ('Chiwawa');
SELECT * FROM Races;
-- Étape 4 : ajouter Ciboulette (CREATE)
INSERT INTO Chiens (NomChien, IdRace, SexeChien, DateNaissanceChien)
VALUES ('Ciboulette', 1, 0, '2024-02-01');
SELECT * FROM Chiens;

-- Étape 5 : Ciboulette devient Paf (UPDATE, toujours avec WHERE !)
UPDATE Chiens
SET NomChien = 'Paf', SexeChien = 1, NumTatouageChien = '256819'
WHERE IdChien = 1;
SELECT * FROM Chiens;

-- Étape 6 : Paf rentre chez ses maîtres (DELETE, toujours avec WHERE !)
DELETE FROM Chiens WHERE IdChien = 1;
SELECT * FROM Chiens;

-- Étape 7 : ajouter Terminator → id 2, AUTOINCREMENT ne réutilise jamais un id
INSERT INTO Chiens (NomChien, SexeChien, DateNaissanceChien)
VALUES ('Terminator', 1, '2024-03-03');
SELECT * FROM Chiens;
