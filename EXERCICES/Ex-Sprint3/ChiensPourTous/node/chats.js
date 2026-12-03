const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const db = new sqlite3.Database(path.join(__dirname, "../bases/chenil_v4.sqlite"), (err) => {
  if (err) {
    console.error("Erreur de connexion :", err.message);
  } else {
    console.log("Connecté à la base SQLite.");
  }
});

const chats = [
  ["Minou", "Siamois", "Crème"],
  ["Félix", "Européen", "Noir et blanc"],
  ["Plume", "Persan", "Blanc"],
];

db.serialize(() => {
  // Supprimer puis recréer la table → toujours repartir de zéro (exercice uniquement)
  db.run("DROP TABLE IF EXISTS Chats");
  db.run(`CREATE TABLE Chats (
    IdChat INTEGER PRIMARY KEY AUTOINCREMENT,
    NomChat VARCHAR(45) NOT NULL,
    RaceChat VARCHAR(45) DEFAULT NULL,
    CouleurChat VARCHAR(45) DEFAULT NULL
  )`);

  db.run("BEGIN TRANSACTION");
  let erreur = false;

  chats.forEach((chat, index) => {
    db.run(
      "INSERT INTO Chats (NomChat, RaceChat, CouleurChat) VALUES (?, ?, ?)",
      chat,
      (err) => {
        if (err) {
          erreur = true;
          console.error("Erreur d'insertion :", err.message);
        }

        if (index === chats.length - 1) {
          const fin = erreur ? "ROLLBACK" : "COMMIT";
          db.run(fin, () => {
            console.log(erreur ? "Transaction annulée." : "Transaction validée.");

            db.all("SELECT * FROM Chats", [], (err, rows) => {
              if (err) {
                console.error("Erreur de lecture :", err.message);
              } else {
                console.table(rows);
              }

              db.close(() => console.log("Connexion fermée."));
            });
          });
        }
      }
    );
  });
});