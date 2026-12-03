-- Ex 1 : produit cartésion (sans jointure) -> trop de lignes
SELECT COUNT(*)
FROM Chiens, Clients;
-- Ex : ajouter un propect (client sans chien)
INSERT INTO Clients (NomClient, PrenomClient, AdresseClient, CpClient, VilleClient, PaysClient)
VALUES ('Drier', 'Vincent', '10 impasse des Pigeons', '58000', 'Mesvres', 'France');
SELECT * FROM Clients;
-- Correction : supprimer le doublon -- je me trompais et faisait run query au lieu de query selector
DELETE FROM Clients WHERE IdClient = 14;
SELECT * FROM Clients;
DELETE FROM Clients WHERE IdClient = 15;
SELECT * FROM Clients;
-- Ex 3 : INNER JOIN -> seulement les chiens qui ont un popriétaire
SELECT Chiens.NomChien, Clients.PrenomClient, Clients.NomClient
FROM Chiens
INNER JOIN Clients ON Chiens.IdClient = Clients.IdClient;
-- Ex 4 : quelle jointure pour voir la race des chiens
SELECT Chiens.NomChien, Races.NomRace
FROM Chiens
INNER JOIN Races ON Chiens.IdRace = Races.IdRace;
-- Ex 4b : 2 jointures → propriétaire ET race
SELECT Chiens.NomChien, Clients.PrenomClient, Clients.NomClient, Races.NomRace
FROM Chiens
INNER JOIN Clients ON Chiens.IdClient = Clients.IdClient
INNER JOIN Races ON Chiens.IdRace = Races.IdRace;
-- Ex 5 : utilisation left join
SELECT Chiens.NomChien, Clients.PrenomClient, Clients.NomClient
FROM Chiens
LEFT JOIN Clients ON Chiens.IdClient = Clients.IdClient;
-- Ex 6 : LEFT JOIN depuis Clients → tous les clients, même sans chien
SELECT Chiens.NomChien, Clients.PrenomClient, Clients.NomClient
FROM Clients
LEFT JOIN Chiens ON Chiens.IdClient = Clients.IdClient;
-- Ex 7 : alias de table (cl, ch, r) + alias de colonne (as) + concaténation (||)
SELECT cl.PrenomClient || ' ' || cl.NomClient AS Client,
    ch.NomChien AS Chien,
    r.NomRace AS Race
FROM Clients cl
LEFT JOIN Chiens ch ON ch.IdClient = cl.IdClient
LEFT JOIN Races r ON ch.IdRace = r.IdRace;
-- Ex 8 : COUNT + 2 conditions
SELECT COUNT(*)
FROM Chiens
WHERE IdClient IS NULL
AND strftime('%Y', DateNaissanceChien) = '2020';
-- Ex 8b : quel est ce chien ?
SELECT NomChien
FROM Chiens
WHERE IdClient IS NULL
AND strftime('%Y', DateNaissanceChien) = '2020';
-- Ex 9 : COUNT(colonne) ignore les NULL
SELECT COUNT(*) AS "Nombre de chiens",
    COUNT(NumTatouageChien) AS "Nombre de chiens tatoués"
FROM Chiens;
-- Ex 10 : chiffre d'affaires, prix moyen, min et max en 2023
SELECT SUM(PrixVente) AS "CA 2023",
    AVG(PrixVente) AS "Prix moyen",
    MIN(PrixVente) AS "Plus petite vente",
    MAX(PrixVente) AS "Meilleure vente"
FROM Chiens
WHERE strftime('%Y', DateVente) = '2023';
-- Ex 10b : prix moyen des mâles vendus en 2023, avec AVG
SELECT AVG(PrixVente) AS "Prix moyen mâles 2023"
FROM Chiens
WHERE SexeChien = 1
AND strftime('%Y', DateVente) = '2023';
-- Ex 11a : MAX marche aussi sur les dates → le chien le plus jeune
SELECT MAX(DateNaissanceChien) AS "Naissance la plus récente"
FROM Chiens;
-- Ex 11b : simulation du CA 2023 avec prix doublés, puis avec +300 €
SELECT SUM(PrixVente * 2) AS "CA si prix doublés",
       SUM(PrixVente + 300) AS "CA si +300 €"
FROM Chiens
WHERE strftime('%Y', DateVente) = '2023';
-- Ex 12 : nombre de chiens par sexe (un "tas" par sexe)
SELECT SexeChien AS Sexe,
       COUNT(*) AS "Nombre de chiens"
FROM Chiens
GROUP BY SexeChien;
-- Ex 13 : GROUP BY client + tri décroissant
SELECT IdClient,
       COUNT(*) AS "Nombre de chiens achetés"
FROM Chiens
WHERE IdClient IS NOT NULL
GROUP BY IdClient
ORDER BY COUNT(*) DESC;
-- Ex 14 : HAVING filtre les tas APRÈS le regroupement
SELECT IdClient,
       COUNT(*) AS "Nombre de chiens achetés"
FROM Chiens
WHERE IdClient IS NOT NULL
GROUP BY IdClient
HAVING COUNT(*) > 1
ORDER BY COUNT(*) DESC;
-- Ex 15 : CA par année, filtré (> 200 €) et trié
SELECT strftime('%Y', DateVente) AS Annee,
       SUM(PrixVente) AS "Chiffre d'affaires"
FROM Chiens
WHERE DateVente IS NOT NULL
GROUP BY Annee
HAVING SUM(PrixVente) > 200
ORDER BY SUM(PrixVente) DESC;