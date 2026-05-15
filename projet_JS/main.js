import fs from "node:fs";
import { tokenize } from "./src/tokenize.js";
import { buildModel } from "./src/model.js";
import { generateSentence } from "./src/generate.js";

const rawData = fs.readFileSync("./data/lyrics.txt", "utf-8");
const words = tokenize(rawData);
const model = buildModel(words);

console.log("Mots suivant 'avant' :", generateSentence(model, "avant"));
console.log("Mots suivant 'tu' :", generateSentence(model, "tu"));
console.log("Mots suivant 'écrit' :", generateSentence(model, "écrit"));