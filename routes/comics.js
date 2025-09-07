const express = require("express");
const axios = require("axios");
const router = express.Router();

// 🔗 Variables d'environnement
const BASE = process.env.MARVEL_API_BASE_URL;
const KEY = process.env.MARVEL_API_KEY;

// GET /comics — liste de comics (avec filtres title + page)
router.get("/", async (req, res) => {
  try {
    const limit = 100; // nombre d’éléments max par page
    let queries = "";

    // 🎯 Filtre par titre (ex: /comics?title=avengers)
    if (req.query.title) {
      queries += `&title=${req.query.title}`;
    }

    // 📖 Pagination (ex: /comics?page=2 → skip=100)
    if (req.query.page) {
      const skip = (Number(req.query.page) - 1) * limit;
      queries += `&skip=${skip}`;
    }

    // 📬 Construire l’URL complète
    const url = `${BASE}/comics?apiKey=${KEY}&limit=${limit}${queries}`;

    // 🔎 Appel API
    const response = await axios.get(url);

    // ✅ Réponse au client
    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// GET /comics/:characterId — comics liés à un personnage
router.get("/:characterId", async (req, res) => {
  try {
    // 📬 Construire l’URL avec l’id du personnage
    const url = `${BASE}/comics/${req.params.characterId}?apiKey=${KEY}`;

    // 🔎 Appel API
    const response = await axios.get(url);

    // ✅ Réponse au client
    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

module.exports = router;
