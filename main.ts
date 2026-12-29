const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const inputText = fs.readFileSync("/input/" + name, "utf8");
const swapped = inputText.replace(/([^\n])([^\n])/gu, "$2$1");
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", swapped);
