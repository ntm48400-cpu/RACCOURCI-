
const tools = [
 ["🔗","URL Shortener","Raccourcir les liens","web","https://tinyurl.com"],
 ["📄","PDF Tools","Modifier les PDF","pdf","https://www.ilovepdf.com/fr"],
 ["🗜️","PDF Compressor","Compresser les PDF","pdf","https://www.ilovepdf.com/compress_pdf"],
 ["🖼️","Image Compressor","Compresser les images","web","https://tinypng.com"],
 ["📦","ZIP Extractor","Extraire des archives","web","https://extract.me"],
 ["💻","CodePen","Tester du code","dev","https://codepen.io"],
 ["🐙","GitHub","Gérer tes projets","dev","https://github.com"],
 ["🎨","CSS Gradient","Créer des dégradés","dev","https://cssgradient.io"],
 ["🧪","Regex Tester","Tester des regex","dev","https://regex101.com"],
 ["📚","MDN","Documentation web","dev","https://developer.mozilla.org"],
 ["🔐","Password Generator","Générer des mots de passe","security","https://bitwarden.com/password-generator/"],
 ["🛡️","VirusTotal","Analyser des fichiers et URL","security","https://www.virustotal.com"],
 ["🔍","Google","Recherche internet","web","https://google.com"],
 ["📷","QR Code","Créer un QR code","web","https://www.qrcode-monkey.com"],
 ["📝","Text Compare","Comparer des textes","dev","https://www.diffchecker.com"],
 ["🎨","Photopea","Éditeur photo","web","https://www.photopea.com"],
 ["📊","JSON Formatter","Formater du JSON","dev","https://jsonformatter.org"],
 ["🌐","DNS Checker","Vérifier des DNS publics","security","https://dnschecker.org"]
];

const container = document.getElementById("tools");
const search = document.getElementById("search");
const counter = document.getElementById("counter");
const buttons = document.querySelectorAll("nav button");

let category = "all";

function displayTools(){

 const query = search.value.toLowerCase();

 const filtered = tools.filter(tool => {
   const matchesSearch = tool.join(" ").toLowerCase().includes(query);
   const matchesCategory = category === "all" || tool[3] === category;
   return matchesSearch && matchesCategory;
 });

 counter.textContent = filtered.length;

 container.innerHTML = "";

 filtered.forEach(tool => {

   const card = document.createElement("article");
   card.className = "tool";

   const icon = document.createElement("div");
   icon.className = "tool-icon";
   icon.textContent = tool[0];

   const title = document.createElement("h3");
   title.textContent = tool[1];

   const description = document.createElement("p");
   description.textContent = tool[2];

   const link = document.createElement("a");
   link.textContent = "OPEN TOOL ↗";
   link.href = tool[4];
   link.target = "_blank";
   link.rel = "noopener noreferrer";

   card.append(icon,title,description,link);
   container.appendChild(card);
 });
}

search.addEventListener("input",displayTools);

buttons.forEach(button => {
 button.addEventListener("click",() => {

   buttons.forEach(b => b.classList.remove("active"));

   button.classList.add("active");

   category = button.dataset.category;

   displayTools();
 });
});

displayTools();
