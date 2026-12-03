-- Ex 1 : sous-requête scalaire -> la même moyenne affichée sur chaque ligne
SELECT NomChien,
    (SELECT AVG(PrixVente) FROM Chiens) AS PrixMoyenVente
FROM Chiens;
-- Ex 2a : sous-requête de ligne → même race ET même sexe que le chien n°1 (Wouf)
SELECT Chiens.NomChien, r.NomRace
FROM Chiens
JOIN (SELECT IdRace, NomRace FROM Races) r ON Chiens.IdRace = r.IdRace;
-- Ex 3a : créer une vue = enregistrer une requête sous un nom
CREATE VIEW VueChiensVendus2023 AS
SELECT NomChien, DateVente, PrixVente
FROM Chiens
WHERE strftime('%Y', DateVente) = '2023';
-- Ex 3b : utiliser la vue comme une table
SELECT * FROM VueChiensVendus2023;
-- Ex 4a : CASE crée une colonne calculée (1 si prix > 600, sinon 0)
SELECT NomChien, PrixVente,
    CASE
        WHEN PrixVente > 600 THEN 1
        ELSE 0
    END AS superieur_a_600
FROM Chiens
-- Ex 4b : -10 % sur les chiens non vendus nés avant le mois actuel
SELECT NomChien, PrixVente,
       strftime('%m', DateNaissanceChien) AS "Mois de naissance",
       CASE
           WHEN CAST(strftime('%m', DateNaissanceChien) AS INTEGER) < CAST(strftime('%m', 'now') AS INTEGER)
           THEN PrixVente * 0.9
           ELSE PrixVente
       END AS PrixFinal
FROM Chiens
WHERE IdClient IS NULL;
-- Ex 4c : note de fidélité selon le total dépensé par client
SELECT cl.PrenomClient || ' ' || cl.NomClient AS Client,
    SUM(ch.PrixVente) AS "Total dépensé",
    CASE
        WHEN SUM(ch.PrixVente) > 1500 THEN 'Excellent'
        WHEN SUM(ch.PrixVente) > 1000 THEN 'Bon'
        ELSE 'MOYEN'
    END AS Fidelite
FROM Clients cl 
INNER JOIN Chiens ch ON ch.IdClient = cl.IdClient
GROUP BY cl.IdClient
ORDER BY SUM(ch.PrixVente) DESC;
-- Ex 5a : EXISTS → clients ayant au moins 1 chien vendu > 500 €
SELECT cl.IdClient, cl.PrenomClient, cl.NomClient
FROM Clients cl 
WHERE EXISTS (
    SELECT 1
    FROM Chiens Ch 
    WHERE ch.IdClient = cl.IdClient
    AND ch.PrixVente > 500
);
-- Ex 5b : EXISTS → clients ayant au moins 1 chien né en 2023
SELECT cl.IdClient, cl.PrenomClient, cl.NomClient
FROM Clients cl 
WHERE EXISTS (
    SELECT 1
    FROM Chiens ch 
    WHERE ch.IdClient = cl.IdClient
    AND strftime('%Y', ch.DateNaissanceChien) = '2023'
);
-- Ex 6a : table d'audit (historique des modifications)
DROP TABLE IF EXISTS AuditChiens;
CREATE TABLE AuditChiens (
    IdAudit INTEGER PRIMARY KEY AUTOINCREMENT,
    IdChien INTEGER,
    NomChien VARCHAR(45) NOT NULL,
    IdRace INTEGER DEFAULT NULL,
    SexeChien INTEGER DEFAULT NULL,
    NumTatouageChien VARCHAR(45) DEFAULT NULL,
    DateNaissanceChien DATE DEFAULT NULL,
    CouleurPelageChien VARCHAR(45) DEFAULT NULL,
    IdClient INTEGER DEFAULT NULL,
    PrixVente INTEGER DEFAULT NULL,
    DateVente DATE DEFAULT NULL,
    DateModification DATETIME
);
-- Ex 6b : trigger → après chaque UPDATE sur Chiens, copie l'ANCIENNE ligne dans l'audit
CREATE TRIGGER audit_chien_update
AFTER UPDATE ON Chiens
FOR EACH ROW
BEGIN
    INSERT INTO AuditChiens (
        IdChien, NomChien, IdRace, SexeChien, NumTatouageChien, DateNaissanceChien,
        CouleurPelageChien, IdClient, PrixVente, DateVente, DateModification
    ) VALUES (
        OLD.IdChien, OLD.NomChien, OLD.IdRace, OLD.SexeChien, OLD.NumTatouageChien, OLD.DateNaissanceChien,
        OLD.CouleurPelageChien, OLD.IdClient, OLD.PrixVente, OLD.DateVente, datetime('now')
    );
END;
-- Ex 6c : on modifie Wouf → le trigger se déclenche tout seul
UPDATE Chiens SET PrixVente = 999 WHERE IdChien = 1;

SELECT * FROM AuditChiens;
-- Ex 6d : remettre Wouf à 980 → le trigger note l'ancien prix (999)
UPDATE Chiens SET PrixVente = 980 WHERE IdChien = 1;

SELECT * FROM AuditChiens;
