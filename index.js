// 🌐 1. IMPORT DES PACKAGES (MARVEL + AUTH)
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

// 🚀 2. INITIALISATION DU SERVEUR
const app = express();

// 🧰 3. MIDDLEWARES GÉNÉRAUX
app.use(cors());
app.use(express.json());

// 🔌 4. CONNEXION À LA BASE DE DONNÉES
mongoose.connect(process.env.MONGODB_URI);

// 📦 4bis. IMPORT DES MODÈLES DE DONNÉES (User)
const User = require("./models/User");

// 🚦 5. IMPORT DES ROUTES
const charactersRoutes = require("./routes/characters");
const comicsRoutes = require("./routes/comics");
const userRoutes = require("./routes/user"); // 🔐 Sign Up / Login

// 🔀 6. MONTAGE DES ROUTES
app.use("/characters", charactersRoutes);
app.use("/comics", comicsRoutes);
app.use("/user", userRoutes); // → /user/signup, /user/login

// 📡 7. ROUTE DE TEST (accueil)
app.get("/", (req, res) => {
  res.json({ message: "Bienvenue sur l’API Marvel" });
});

// 🟢 7. LANCEMENT DU SERVEUR
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server started on port ${PORT}`);
});
