const mongoose = require("mongoose");

// 🧠 Je définis la structure d’un utilisateur
const User = mongoose.model("User", {
  email: { type: String, required: true, unique: true }, // ✉️ identifiant unique
  account: {
    username: { type: String, required: true }, // 👤 pseudo visible
    avatar: Object, // 🖼 optionnel, pour plus tard
  },

  token: String, // 🪪 identifiant unique généré avec uid2
  hash: String, // 🔐 mot de passe crypté
  salt: String, // 🧂 composant de sécurité ajouté au mot de passe
});

module.exports = User;
