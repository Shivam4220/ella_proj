
let memes = [];
let current = 0;

async function loadMemes() {
  const topic = document.getElementById("topic").value;

  const response = await fetch(`/memes/${topic}`);

  memes = await response.json();

  current = 0;

  showMeme();
}

function showMeme() {
  if (memes.length === 0) {
    alert("No memes found");
    return;
  }

  document.getElementById("meme").src = memes[current].url;

  document.getElementById("title").innerText = memes[current].title;

  document.getElementById("count").innerText =
    `Meme ${current + 1} of ${memes.length}`;
}
function randomMeme() {
  if (memes.length === 0) {
    alert("meme nhi mila bsdk");
    return;
  }
  current = Math.floor(Math.random() * memes.length);

  showMeme();
}

function nextMeme() {
  if (memes.length === 0) return;

  current++;

  if (current >= memes.length) {
    current = 0;
  }

  showMeme();
}

function showInfo() {
  console.log(memes[current]);

  document.getElementById("title").innerText = memes[current].title;
  document.getElementById("author").innerText =
    `Author: ${memes[current].author}`;
  document.getElementById("subreddit").innerText =
    `Subreddit : ${memes[current].subreddit}`;
}
function toggleTheme() {
  console.log("Dark mode clicked");
  document.body.classList.toggle("dark");
}
