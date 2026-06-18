
const express = require("express");
const axios = require("axios");

const app = express();



app.use(express.static("public"));


app.get("/memes/:topic", async (req, res) => {
  try {
    const response = await axios.get("https://meme-api.com/gimme/20");

    const memes = response.data.memes.map((meme) => ({
      title: meme.title,
      url: meme.url,
      author: meme.author,
      subreddit: meme.subreddit,
    }));

    res.json(memes);
  } catch (err) {
    console.log(err.message);

    res.status(500).json({
      message: err.message,
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
