const express = require('express');
const axios = require("axios");
require("dotenv").config();

const app = express();
const port = 5000;
app.use(express.json());
app.use (express.urlencoded({ extended: true }));
app.set ('view engine', 'ejs');
app.set ('views', __dirname + '/views');

app.get('/', (req, res) => {
  
  res.render("text.ejs");
});
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
app.post("/emotion", async (req, res) => {
  try {
    const text = req.body.textInput;

    if (!text) {
      return res.status(400).send("Text is required");
    }

    const response = await axios.post(
      process.env.EMOTION_API_URL,
      { text },
      {
        headers: { "Content-Type": "application/json" }
      }
    );

    // 👇 Extract ML response
    const { dominant_emotion, emotion_scores } = response.data;

    // ✅ Render EJS instead of JSON
    res.render("result.ejs", {
      dominant_emotion,
      emotion_scores
    });

  } catch (error) {
    if (error.response) {
      console.error("Status:", error.response.status);
      console.error("Data:", error.response.data);
    } else {
      console.error("Axios error:", error.message);
    }

    res.status(500).send("Emotion analysis service unavailable");
  }
});
