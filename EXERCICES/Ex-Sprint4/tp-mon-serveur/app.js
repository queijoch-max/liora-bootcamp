const http = require("http");
const serveur = http.createServer((req, res) => {
    console.log("Quelqu'un est arrivé !");
    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end("<h1>Bienvenue sur l'accueil</h1>");
    } else if (req.url === "/contact") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end("<h1>Page contact</h1>");
    } else {
        res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
        res.end("<h1>Oups, cette page n'existe pas</h1>");
    }
});

serveur.listen(3000, () => {
    console.log("Serveur allumé");
});
