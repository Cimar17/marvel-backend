const express = require("express");
const axios = require("axios");
const router = express.Router();

// 🔗 Variables d'environnement
const BASE = process.env.MARVEL_API_BASE_URL;
const KEY = process.env.MARVEL_API_KEY;

// GET /characters — liste de personnages (avec filtres name + page)
router.get("/", async (req, res) => {
  try {
    const limit = 100; // nombre d’éléments par page max
    let queries = "";

    // 🎯 Filtre par nom (ex: /characters?name=iron)
    if (req.query.name) {
      queries += `&name=${req.query.name}`;
    }

    // 📖 Pagination (ex: /characters?page=2 → skip=100)
    if (req.query.page) {
      const skip = (Number(req.query.page) - 1) * limit;
      queries += `&skip=${skip}`;
    }

    // 📬 Construire l’URL complète
    const url = `${BASE}/characters?apiKey=${KEY}&limit=${limit}${queries}`;

    // 🔎 Appel API
    const response = await axios.get(url);

    // ✅ Réponse au client
    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// GET /characters/:id/comics — comics d’un personnage (via champ "comics")
router.get("/:id/comics", async (req, res) => {
  try {
    const { id } = req.params;

    // 1️⃣ Récupérer le personnage
    const { data: characterData } = await axios.get(`${BASE}/character/${id}`, {
      params: { apiKey: KEY },
    });

    if (!characterData.comics || characterData.comics.length === 0) {
      return res.json({ results: [] }); // aucun comics lié
    }

    // 2️⃣ Pour chaque id dans le tableau, récupérer le détail
    const comicsIds = characterData.comics;
    const promises = comicsIds.map((comicId) =>
      axios.get(`${BASE}/comic/${comicId}`, {
        params: { apiKey: KEY },
      })
    );

    const responses = await Promise.all(promises);

    // 3️⃣ Extraire les résultats
    const comicsDetails = responses.map((r) => r.data);

    res.json({ results: comicsDetails });
  } catch (error) {
    console.error("Erreur backend /characters/:id/comics:", error.message);
    res.status(error.response?.status || 500).json({ message: error.message });
  }
});

module.exports = router;
