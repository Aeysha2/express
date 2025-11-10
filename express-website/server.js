const express = require("express");
const path = require("path");
const app = express();

// ✅ Middleware pour les fichiers statiques (CSS)
app.use(express.static(path.join(__dirname, "public")));

// ✅ Middleware pour vérifier l'heure
const checkWorkingHours = (req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // 0 = dimanche, 1 = lundi, ..., 6 = samedi
  const hour = now.getHours();

  const isWorkingDay = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWorkingDay && isWorkingHour) {
    next();
  } else {
    // 🔥 Afficher la page fermée
    res.sendFile(path.join(__dirname, "views", "closed.html"));
  }
};
app.use(checkWorkingHours);

// 🏠 Page d'accueil
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

// 🧰 Page services
app.get("/services", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "services.html"));
});

// ✉️ Page contact
app.get("/contact", (req, res) => {
  const filePath = path.join(__dirname, "views", "contact.html");
  res.sendFile(filePath, (err) => {
    if (err) {
      console.error("❌ Erreur lors de l’envoi de contact.html :", err);
      res.status(500).send("Erreur de chargement de la page contact");
    }
  });
});

// 🚀 Démarrage du serveur
const PORT = 3000;
app.listen(PORT, () => console.log(`Serveur démarré sur http://localhost:${PORT}`));





