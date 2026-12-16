// ---------- Data ----------
// lat/lon are approximate and only used to place pins on the schematic map.
const places = [
  { id:"mos-espa", name:"Mos Espa film set", where:"Between Chott el Jerid and Chott el Gharsa, near Nefta", kind:"Film-set ruins",
    eps:["I","II"], scene:"The Mos Espa marketplace and the podrace arena.",
    text:"A whole spaceport town built in the dunes for The Phantom Menace. Around twenty domed buildings remain, slowly covered by sand and damaged over the years. Fans have campaigned to save it.",
    tip:"Tours leave from Tozeur and Nefta, and usually include Ong Jemel on the same day.",
    file:"mos-espa", credit:"", lat:33.95, lon:7.86, lab:[12,20,"start"] },
  { id:"ong-jemel", name:"Ong Jemel", where:"Chott el Gharsa salt flats, next to the Mos Espa set", kind:"Natural rock formation",
    eps:["I"], scene:"The Sith ship lands on this mesa, and the rock marks the dune turn of the podrace circuit.",
    text:"The name means \"neck of the camel\" in Arabic, after the shape of the rock. It is a short drive from Mos Espa.",
    tip:"It needs a 4x4 and is not reachable by public transport.",
    file:"ong-jemel", credit:"", lat:33.99, lon:7.89, lab:[12,-2,"start"] },
  { id:"sidi-bouhlel", name:"Sidi Bouhlel canyon", where:"Dghoumès National Park, near Tozeur", kind:"Canyon",
    eps:["IV","I"], scene:"Luke meets Ben Kenobi in the Jundland Wastes.",
    text:"Known as the Star Wars Canyon. For A New Hope, the Tunisian footage was combined with second-unit shots from Death Valley. The same canyon also appears in Raiders of the Lost Ark and The English Patient.",
    tip:"It is named after the nearby shrine, the Sidi Bouhlel marabout.",
    file:"sidi-bouhlel", credit:"", lat:34.06, lon:8.0, lab:[12,-14,"start"] },
  { id:"chott-el-jerid", name:"Chott el Jerid", where:"Salt flats between Tozeur and Kebili", kind:"Salt lake",
    eps:["IV","II","III"], scene:"The outside of the Lars homestead, Luke's home.",
    text:"A huge dry salt lake. A white dome stands alone on the flats and is now one of the most photographed spots of the trip.",
    tip:"Tours from Tozeur usually combine it with Mos Espa and Ong Jemel.",
    file:"chott-el-jerid", credit:"", lat:33.72, lon:8.45, lab:[12,4,"start"] },
  { id:"sidi-driss", name:"Hotel Sidi Driss", where:"Matmata", kind:"Troglodyte house, now a hotel",
    eps:["IV","II"], scene:"The inside of the Lars homestead: the courtyard and the dining room.",
    text:"A Berber home dug into the ground around a central pit. It still works as a basic hotel, so visitors can eat in the dining room and sleep in a cave-style room.",
    tip:"The hotel is open to guests, and many visitors only stop for a meal or a visit.",
    file:"sidi-driss", credit:"", lat:33.54, lon:9.97, lab:[-12,4,"end"] },
  { id:"ksar-hadada", name:"Ksar Hadada", where:"Near Ghomrassen, Tataouine Governorate", kind:"Ksar (fortified granary)",
    eps:["I"], scene:"The slave quarters of Mos Espa, where Anakin and Shmi live.",
    text:"An Amazigh granary village from the middle of the 19th century, made of stacked vaulted cells. It has been heavily restored, and a sign on site says it starred in The Phantom Menace.",
    tip:"It can be reached by car, unlike the dune sites.",
    file:"ksar-hadada", credit:"", lat:32.95, lon:10.4, lab:[-12,-2,"end"] },
  { id:"ksar-ouled-soltane", name:"Ksar Ouled Soltane", where:"Near Tataouine", kind:"Ksar (fortified granary)",
    eps:["I"], scene:"Another part of the Mos Espa slave quarters.",
    text:"A granary with multi-storey ghorfas around courtyards. The production used it together with Ksar Hadada to build the quarters seen on screen.",
    tip:"It is close to Ksar Hadada, so both fit in a single visit.",
    file:"ksar-ouled-soltane", credit:"", lat:32.87, lon:10.46, lab:[-12,18,"end"] },
  { id:"ksar-medenine", name:"Ksar Medenine", where:"Medenine", kind:"Ksar (fortified granary)",
    eps:["I"], scene:"A third location used for the Mos Espa slave quarters.",
    text:"Its ghorfa architecture, rows of small vaulted storage rooms, was part of the look of Mos Espa.",
    tip:"Medenine is a logical stop between Matmata and Tataouine.",
    file:"ksar-medenine", credit:"", lat:33.35, lon:10.5, lab:[-12,4,"end"] }
];

const timeline = [
  ["1977","A New Hope (Episode IV)","Matmata, Chott el Jerid and Sidi Bouhlel make up Luke's world."],
  ["1998","The crews return","New sets are built for the prequels, including the Mos Espa town near Ong Jemel."],
  ["1999","The Phantom Menace (Episode I)","Mos Espa, the ksour of Tataouine and Medenine, and Ong Jemel."],
  ["2002","Attack of the Clones (Episode II)","Mos Espa again, the Hotel Sidi Driss interiors, and the Lars homestead exterior."],
  ["2005","Revenge of the Sith (Episode III)","The Lars homestead exterior on Chott el Jerid closes the saga's Tunisian chapter."]
];

const quiz = [
  { q:"What does \"Ong Jemel\" mean in Arabic?", a:["The camel's neck","The sand gate","The two suns","The salt road"], c:0,
    e:"The rock is named after its shape, the neck of a camel." },
  { q:"Which Tunisian town gave its name to Tatooine?", a:["Tozeur","Tataouine","Matmata","Nefta"], c:1,
    e:"Tataouine is in the south, close to Ksar Hadada and Ksar Ouled Soltane." },
  { q:"Which building was used for the inside of the Lars homestead?", a:["Ksar Hadada","Hotel Sidi Driss","Mos Espa town hall","Ksar Medenine"], c:1,
    e:"The Hotel Sidi Driss in Matmata is a troglodyte house that still takes guests." },
  { q:"Which location was used for the outside of the Lars homestead?", a:["Chott el Jerid","Sidi Bouhlel","Ong Jemel","Medenine"], c:0,
    e:"The exterior was filmed on the Chott el Jerid salt flats." },
  { q:"Where does Luke meet Ben Kenobi in A New Hope?", a:["Chott el Jerid","Mos Espa","Sidi Bouhlel canyon","Ksar Hadada"], c:2,
    e:"The Star Wars Canyon near Tozeur stands in for the Jundland Wastes." }
];

// ---------- Locations ----------
const list = document.getElementById("list");
const exts = ["jpg","jpeg","png","webp"];

places.forEach(p => {
  const el = document.createElement("article");
  el.className = "place";
  el.id = p.id;
  el.dataset.eps = p.eps.join(" ");
  el.innerHTML = `
    <div>
      <button class="shot" data-file="images/${p.file}.jpg" aria-label="Enlarge photo of ${p.name}">
        <img src="images/${p.file}.jpg" alt="${p.name}, ${p.where}" loading="lazy">
      </button>
      ${p.credit ? `<p class="credit">${p.credit}</p>` : ""}
    </div>
    <div>
      <p class="kind">${p.kind}</p>
      <h3>${p.name}</h3>
      <p class="where">${p.where}</p>
      <p>${p.text}</p>
      <p class="scene"><b>Scene:</b> ${p.scene}</p>
      <p class="tip"><b>Good to know:</b> ${p.tip}</p>
      <div class="eps">${p.eps.map(e => `<span>Episode ${e}</span>`).join("")}</div>
    </div>`;
  const shot = el.querySelector(".shot");
  const img = el.querySelector("img");
  let tried = 0;
  img.addEventListener("error", () => {
    tried++;
    if (tried < exts.length) img.src = `images/${p.file}.${exts[tried]}`;
    else shot.classList.add("missing");
  });
  shot.addEventListener("click", () => {
    if (shot.classList.contains("missing")) return;
    const lb = document.getElementById("lb");
    lb.querySelector("img").src = img.src;
    lb.querySelector("img").alt = img.alt;
    lb.querySelector("p").textContent = `${p.name}, ${p.where}`;
    lb.showModal();
  });
  list.appendChild(el);
});

const lb = document.getElementById("lb");
document.getElementById("lbclose").addEventListener("click", () => lb.close());
lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });

// Filter
const buttons = document.querySelectorAll(".filters button");
const count = document.getElementById("count");
function applyFilter(ep){
  buttons.forEach(b => b.setAttribute("aria-pressed", b.dataset.ep === ep));
  let n = 0;
  document.querySelectorAll(".place").forEach(el => {
    const show = ep === "all" || el.dataset.eps.split(" ").includes(ep);
    el.classList.toggle("hidden", !show);
    if (show) n++;
  });
  count.textContent = ep === "all" ? `Showing all ${n} locations.` : `Showing ${n} locations used in Episode ${ep}.`;
}
buttons.forEach(btn => btn.addEventListener("click", () => applyFilter(btn.dataset.ep)));
applyFilter("all");

// ---------- Map ----------
const svg = document.getElementById("mapsvg");
const NS = "http://www.w3.org/2000/svg";
const X = lon => (lon - 7.6) / 3.2 * 540 + 30;
const Y = lat => (34.2 - lat) / 1.6 * 330 + 40;
function mk(tag, attrs, text){
  const n = document.createElementNS(NS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (text) n.textContent = text;
  return n;
}
svg.appendChild(mk("ellipse", { class:"lake", cx:190, cy:150, rx:95, ry:24 }));
svg.appendChild(mk("text", { class:"lakename", x:190, y:190, "text-anchor":"middle" }, "Chott el Jerid"));
svg.appendChild(mk("text", { class:"title", x:30, y:408 }, "Southern Tunisia, schematic and not to scale"));
places.forEach(p => {
  const g = mk("g", { class:"pin-g", tabindex:0, role:"link", "aria-label":`Go to ${p.name}` });
  g.appendChild(mk("circle", { class:"pin", cx:X(p.lon), cy:Y(p.lat), r:6 }));
  g.appendChild(mk("text", { class:"lab", x:X(p.lon)+p.lab[0], y:Y(p.lat)+p.lab[1], "text-anchor":p.lab[2] }, p.name));
  const go = () => {
    applyFilter("all");
    const el = document.getElementById(p.id);
    el.scrollIntoView({ behavior:"smooth", block:"start" });
    el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
  };
  g.addEventListener("click", go);
  g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
  svg.appendChild(g);
});

// ---------- Timeline ----------
document.getElementById("tl").innerHTML = timeline.map(t =>
  `<li><span class="yr">${t[0]}</span><div><b>${t[1]}</b><br>${t[2]}</div></li>`).join("");

// ---------- Quiz ----------
const box = document.getElementById("quizbox");
let qi = 0, score = 0;
function renderQ(){
  if (qi >= quiz.length){
    box.innerHTML = `<h3 class="q">Score: ${score} out of ${quiz.length}</h3>
      <p>${score === quiz.length ? "Perfect. You could guide the tour." : "Read the locations again and try once more."}</p>
      <p style="margin-top:1rem"><button class="next" id="again">Play again</button></p>`;
    document.getElementById("again").addEventListener("click", () => { qi = 0; score = 0; renderQ(); });
    return;
  }
  const q = quiz[qi];
  box.innerHTML = `<p class="prog">Question ${qi + 1} of ${quiz.length}</p>
    <div class="q"><h3>${q.q}</h3><div class="opts">${q.a.map((o,i) => `<button data-i="${i}">${o}</button>`).join("")}</div></div>
    <p class="fb" aria-live="polite"></p>`;
  box.querySelectorAll(".opts button").forEach(b => b.addEventListener("click", () => {
    const i = +b.dataset.i;
    box.querySelectorAll(".opts button").forEach(x => x.disabled = true);
    box.querySelectorAll(".opts button")[q.c].classList.add("ok");
    if (i === q.c) score++; else b.classList.add("no");
    box.querySelector(".fb").innerHTML = `${i === q.c ? "Correct." : "Not quite."} ${q.e}<br><br><button class="next">${qi + 1 < quiz.length ? "Next question" : "See score"}</button>`;
    box.querySelector(".next").addEventListener("click", () => { qi++; renderQ(); });
  }));
}
renderQ();
