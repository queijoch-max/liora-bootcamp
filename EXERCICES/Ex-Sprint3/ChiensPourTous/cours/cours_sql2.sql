SELECT * FROM Chiens;

-- Ex 1 : projection, seulement 2 colonnes
SELECT NomChien, SexeChien
FROM Chiens;
-- Ex 2 : DISTINCT retire les doublons
SELECT DISTINCT NomChien
FROM Chiens;
-- Ex 3 : WHERE avec AND et !=
SELECT PrenomClient, NomClient
FROM Clients
WHERE VilleClient = 'Paris' AND CpClient != '75020';
-- Ex 4a : avec OR (long à écrire)
SELECT NomClient, PrenomClient, VilleClient
FROM Clients
WHERE VilleClient = 'Lyon' OR VilleClient = 'Donzy' OR VilleClient = 'Nice';
-- Ex 4b : avec IN (même résultat, plus simple)
SELECT NomClient, PrenomClient, VilleClient
FROM Clients
WHERE VilleClient IN ('Lyon', 'Donzy', 'Nice');
-- Ex 5a : avec IN → correct
SELECT PrenomClient, NomClient, VilleClient
FROM Clients
WHERE VilleClient IN ('Toulouse', 'Donzy', 'Nice') AND NomClient != 'Hernandez';
-- Ex 5b : avec OR sans parenthèses → FAUX
SELECT PrenomClient, NomClient, VilleClient
FROM Clients
WHERE VilleClient = 'Toulouse' OR VilleClient = 'Donzy' OR VilleClient = 'Nice' AND NomClient != 'Hernandez';
-- Ex 5c : OR avec parenthèses → correct
SELECT PrenomClient, NomClient, VilleClient
FROM Clients
WHERE (VilleClient = 'Toulouse' OR VilleClient = 'Donzy' OR VilleClient = 'Nice') AND NomClient != 'Hernandez';
-- Ex 6a : '' = chaîne vide → ne trouve rien
SELECT IdChien, NomChien
FROM Chiens
WHERE IdClient = '';
-- Ex 6b : IS NULL = vraiment rien → correct
SELECT IdChien, NomChien
FROM Chiens
WHERE IdClient IS NULL;
-- Ex 6b : IS NULL = vraiment rien → correct
SELECT IdChien, NomChien
FROM Chiens
WHERE IdClient IS NULL;
-- Ex 7 : trouver chien avec id client
SELECT NomChien, SexeChien, NumTatouageChien
FROM Chiens
WHERE IdClient IS NOT NULL;
-- Ex 8a : comparaison de prix <= a
SELECT IdChien, NomChien, PrixVente
FROM Chiens
WHERE PrixVente <= 500;
-- Ex 8b : comparaison de prix BETWEEN 400 AND 800
SELECT IdChien, NomChien, PrixVente
FROM Chiens
WHERE PrixVente BETWEEN 400 AND 800;
-- Ex 9 : les dates. Les chiens nés avant le 10 mai 2018.
SELECT IdChien, NomChien, DateNaissanceChien
FROM Chiens
WHERE DateNaissanceChien < '2018-05-10';
-- Ex 10 : strftime extrait l'année d'une date (EXTRACT n'existe pas en SQLite)
SELECT IdChien, NomChien, DateVente, PrixVente
FROM Chiens
WHERE strftime('%Y', DateVente) = '2020';
-- Ex 11a : LIMIT = nombre max de lignes
SELECT IdChien, NomChien
FROM Chiens
LIMIT 10;
-- Ex 11b : OFFSET = sauter les 6 premières lignes
SELECT IdChien, NomChien
FROM Chiens
LIMIT 5 OFFSET 6;
-- Ex 12a : LIKE 'M%' = commence par M
SELECT *
FROM Chiens
WHERE NomChien LIKE 'M%';
-- Ex 12b : 5 tirets bas = exactement 5 caractères
SELECT *
FROM Chiens
WHERE NomChien LIKE '_____';
-- Ex 12c : moins de 6 caractères → LENGTH compte les lettres
SELECT NomChien
FROM Chiens
WHERE LENGTH(NomChien) < 6;
-- Ex 13a : ORDER BY = tri alphabétique (ASC par défaut)
SELECT NomClient
FROM Clients
ORDER BY NomClient;
-- Ex 13b : DISTINCT élimine les homonymes
SELECT DISTINCT NomClient
FROM Clients
ORDER BY NomClient;
-- Ex 14 : les 5 chiens les plus chers (on écarte les NULL)
SELECT NomChien, PrixVente
FROM Chiens
WHERE PrixVente IS NOT NULL
ORDER BY PrixVente DESC
LIMIT 5;