const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const db = new sqlite3.Database(path.join(__dirname, "../bases/chenil_v4.sqlite"), (err) => {
    if (err) {
        console.error("Erreur de connexion :", err.message);
    } else {
        console.log("Connecté à la base SQLite.");
    }
});

db.all("SELECT IdChien, NomChien, PrixVente FROM Chiens LIMIT 10", [], (err, rows) => {
    if (err) {
        console.error("Erreur de requête :", err.message);
    } else {
        console.table(rows);
    }

db.close((err) => {
    if (err) {
        console.error("Erreur de fermeture :", err.message);
    } else {
        console.log("Connexion fermée.");
    }
});
});