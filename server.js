const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const morseMap = {
  A: ".-", B: "-...", C: "-.-.", D: "-..",
  E: ".", F: "..-.", G: "--.", H: "....",
  I: "..", J: ".---", K: "-.-", L: ".-..",
  M: "--", N: "-.", O: "---", P: ".--.",
  Q: "--.-", R: ".-.", S: "...", T: "-",
  U: "..-", V: "...-", W: ".--", X: "-..-",
  Y: "-.--", Z: "--..",
  0: "-----", 1: ".----", 2: "..---", 3: "...--",
  4: "....-", 5: ".....", 6: "-....", 7: "--...",
  8: "---..", 9: "----."
};

const reverseMorse = {};
for (let key in morseMap) reverseMorse[morseMap[key]] = key;

// TEXT → MORSE
app.post("/text-to-morse", (req, res) => {
  const text = req.body.text;
  if (!text) return res.status(400).json({ error: "Text is required" });

  let result = "";
  for (let ch of text.toUpperCase()) {
    if (ch === " ") result += " / ";
    else if (morseMap[ch]) result += morseMap[ch] + " ";
    else return res.status(400).json({ error: `Invalid character: ${ch}` });
  }

  res.json({ morse: result.trim() });
});

// MORSE → TEXT
app.post("/morse-to-text", (req, res) => {
  const morse = req.body.morse;
  if (!morse) return res.status(400).json({ error: "Morse is required" });

  let words = morse.split(" / ");
  let output = "";

  for (let word of words) {
    let letters = word.split(" ");
    for (let code of letters) {
      if (reverseMorse[code]) output += reverseMorse[code];
      else return res.status(400).json({ error: `Invalid Morse: ${code}` });
    }
    output += " ";
  }

  res.json({ text: output.trim() });
});

app.listen(3000, () => console.log("Morse API running on port 3000"));
