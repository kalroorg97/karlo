const slides = [
  {
    title: "From Struggling through Drought to Thriving:",
    text: "How KALRO's Molasses-Urea Feed Blocks are Giving Livestock Farmers New Hope",
    image: "https://kalro.org/wp-content/uploads/elementor/thumbs/molasses-rqzfwej3etdo7ckxpzov5joxfjash4vvhpucx0gs28.jpg"
  },
  {
    title: "KALRO e-library platforms",
    text: "KALRO E-Library and Information Portal empowers farmers, agro-dealers, and technology developers with knowledge to transform agriculture, livelihoods, and the national economy.",
    image: "https://kalro.org/wp-content/uploads/elementor/thumbs/Gemini_Generated_Image_mtuhbumtuhbumtuh-rsf2129aigdxtn9fkplvlf12fpwb343sdn1v7a1xjk.jpeg"
  },
  {
    title: "IMPROVED INDIGENOUS CHICKEN",
    text: "Chicken varieties: Improved chicken varieties, or improved Kienyeji, are crossbred, high-yielding,",
    image: "https://kalro.org/wp-content/uploads/elementor/thumbs/chicken-1-r9f4idtd349uibxr5do97zag1hv9242jub2d1qmiog.jpg"
  },
  {
    title: "Dairy Goat Milk Production",
    text: "KALRO in strengthening dairy goat research and development for improved productivity and livelihoods",
    image: "https://kalro.org/wp-content/uploads/elementor/thumbs/560089374_4289684808024286_9123511988403949020_n-e1784206280510-rqhqyc2441uee9sa7ucmndbh88otm53okeyc1h3v9s.jpg"
  }
];

let slideIndex = 0;
const hero = document.querySelector(".hero");
const heroTrack = hero.querySelector(".hero-track");
const heroDots = hero.querySelector(".hero-dots");
let heroTimer = null;

slides.forEach((data, index) => {
  const slideElement = document.createElement("article");
  slideElement.className = "slide";
  slideElement.classList.toggle("active", index === 0);
  slideElement.setAttribute("aria-hidden", String(index !== 0));

  const image = document.createElement("img");
  image.src = data.image;
  image.alt = "";
  image.loading = index === 0 ? "eager" : "lazy";
  image.decoding = "async";
  if (index === 0) image.fetchPriority = "high";

  const copy = document.createElement("div");
  copy.className = "hero-copy";
  const title = document.createElement("h1");
  title.textContent = data.title;
  const text = document.createElement("p");
  text.textContent = data.text;
  const link = document.createElement("a");
  link.className = "gold-button";
  link.href = "#";
  link.textContent = "for More information";
  copy.append(title, text, link);
  slideElement.append(image, copy);
  heroTrack.append(slideElement);

  const dot = document.createElement("button");
  dot.className = "hero-dot";
  dot.type = "button";
  dot.classList.toggle("active", index === 0);
  dot.setAttribute("aria-label", `Show slide ${index + 1}: ${data.title}`);
  dot.setAttribute("aria-current", index === 0 ? "true" : "false");
  dot.addEventListener("click", () => showSlide(index));
  heroDots.append(dot);
});

function showSlide(index) {
  slideIndex = (index + slides.length) % slides.length;
  heroTrack.querySelectorAll(".slide").forEach((slideElement, slidePosition) => {
    const active = slidePosition === slideIndex;
    slideElement.classList.toggle("active", active);
    slideElement.setAttribute("aria-hidden", String(!active));
  });
  heroDots.querySelectorAll(".hero-dot").forEach((dot, dotPosition) => {
    const active = dotPosition === slideIndex;
    dot.classList.toggle("active", active);
    dot.setAttribute("aria-current", active ? "true" : "false");
  });
  startHeroTimer();
}

function startHeroTimer() {
  window.clearInterval(heroTimer);
  heroTimer = window.setInterval(() => showSlide(slideIndex + 1), 6000);
}

document.querySelector(".hero-prev").addEventListener("click", () => showSlide(slideIndex - 1));
document.querySelector(".hero-next").addEventListener("click", () => showSlide(slideIndex + 1));

hero.addEventListener("mouseenter", () => window.clearInterval(heroTimer));
hero.addEventListener("mouseleave", startHeroTimer);
hero.addEventListener("focusin", () => window.clearInterval(heroTimer));
hero.addEventListener("focusout", startHeroTimer);

let touchStartX = null;
hero.addEventListener("touchstart", event => {
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });
hero.addEventListener("touchend", event => {
  if (touchStartX === null) return;
  const distance = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(distance) > 45) showSlide(slideIndex + (distance < 0 ? 1 : -1));
  touchStartX = null;
}, { passive: true });

hero.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") showSlide(slideIndex - 1);
  if (event.key === "ArrowRight") showSlide(slideIndex + 1);
});

slides.slice(1).forEach(slide => {
  const image = new Image();
  image.src = slide.image;
});

startHeroTimer();

const welcomeTabs = document.querySelectorAll(".welcome-tabs button");
const welcomeContent = document.querySelector(".welcome-content");
const welcomeMessages = [
  "The Kenya Agricultural and Livestock Research Organization (KALRO) is a research organization established by the KALRO Act of 2013. It coordinates, promotes and regulates research in food crops, horticulture, livestock, genetic resources and other agricultural matters.",
  "KALRO's Strategic Plan guides science, innovation and partnerships that improve agricultural productivity, resilience and livelihoods across Kenya.",
  "KALRO brings together multidisciplinary expertise in crop and livestock research, natural resources, agricultural economics and knowledge dissemination."
];

welcomeTabs.forEach((button, index) => {
  button.addEventListener("click", () => {
    welcomeTabs.forEach(tab => tab.classList.remove("active"));
    button.classList.add("active");
    welcomeContent.textContent = welcomeMessages[index];
  });
});

const menuToggle = document.querySelector(".menu-toggle");
menuToggle.addEventListener("click", () => {
  const open = document.body.classList.toggle("nav-open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

const farmProducts = [
  {
    category: "Dairy cattle",
    title: "Quality dairy cattle",
    image: "New%20folder/IMG-20261215-WA0016.jpg",
    imageAlt: "Dairy cattle at KALRO DTI Naivasha",
    description: "Quality dairy breeds available for sale at KALRO DTI Naivasha.",
    details: [],
    offers: [
      { name: "Calves", price: "KSh 20,000-35,000" },
      { name: "Weaners", price: "KSh 40,000-55,000" },
      { name: "Yearlings", price: "KSh 60,000-69,000" },
      { name: "Bulling heifers", price: "KSh 70,000-120,000" },
      { name: "In-calf heifers", price: "KSh 130,000-220,000" },
      { name: "Milkers (25-40 litres)", price: "KSh 190,000-280,000" },
      { name: "Dry cows", price: "KSh 200,000-280,000" },
      { name: "Breeding bulls", price: "KSh 130,000-170,000" }
    ]
  },
  {
    category: "Beef cattle",
    title: "Pure Sahiwal, Boran and Brahman cattle",
    image: "photos/IMG-20261216-WA0024.jpg",
    imageAlt: "Purebred cattle available at KALRO Naivasha",
    description: "Pure Sahiwal, Boran and Brahman cattle for sale at KALRO DTI Naivasha. Prices vary depending on age, breed and production potential.",
    details: ["Location: KALRO DTI Naivasha."],
    offers: [
      { name: "Calves (4-5 months old)", price: "KSh 20,000-50,000" },
      { name: "Calves (7-8 months old)", price: "KSh 35,000-50,000" },
      { name: "Heifers at maturity", price: "KSh 60,000-75,000" },
      { name: "First-timer in-calf heifers", price: "KSh 110,000-150,000" }
    ]
  },
  {
    category: "Poultry equipment",
    title: "Quality layer cages",
    image: "New%20folder/IMG-20261215-WA0024.jpg",
    imageAlt: "Layer cage equipment",
    description: "Hot-dip galvanized wire cages with automatic nipple drinkers, feeding troughs, pipes, connectors and 10-litre water cisterns.",
    details: ["Installations available countrywide."],
    offers: [
      { name: "128-bird capacity", price: "KSh 38,000" },
      { name: "96-bird capacity", price: "KSh 32,000" },
      { name: "3,000-bird capacity", price: "KSh 250,000" },
      { name: "5,000-bird capacity", price: "KSh 340,000" }
    ]
  },
  {
    category: "Fodder",
    title: "Fodder planting materials",
    image: "New%20folder/IMG-20261215-WA0039.jpg",
    imageAlt: "Australian Red Napier growing in a field",
    description: "Australian Red Napier (Purple Napier) is described as a high-protein, fast-regrowth fodder for cattle, goats, sheep, pigs, rabbits and poultry.",
    details: [
      "Crude protein: 19.98%-21% CP; grows up to 13 ft.",
      "Harvest up to 6 times a year: first harvest after 70-90 days, then every 50 days.",
      "Stated yield: 180-220 tonnes per acre per year; drought tolerant and palatable.",
      "Located at KALRO DTI Naivasha; deliveries countrywide."
    ],
    offers: [
      { name: "Australian Red Napier cutting", price: "KSh 30 each" },
      { name: "Juncao grass (Chinese magic) cutting", price: "KSh 10 each" },
      { name: "Super K sweet potato vine", price: "KSh 10 each" },
      { name: "Pakchong Super Napier F1 cutting", price: "KSh 20 each" }
    ]
  },
  {
    category: "Hay & animal feed",
    title: "Hay and animal feed available in bulk",
    image: "foder/5846138355098259491.jpg",
    imageAlt: "Rows of wrapped fodder bales ready for sale",
    description: "Hay and animal feed available in bulk. Quality hay for high milk production, with free delivery to your farm.",
    details: [
      "Call 0743 752569 or call/WhatsApp 0737 744400.",
      "Free delivery to your farm."
    ],
    offers: [
      { name: "Lucerne bale (25 kg)", price: "KSh 400" },
      { name: "Lucerne seeds", price: "KSh 1,250 per kg" },
      { name: "Boma Rhodes bale (18 kg)", price: "KSh 200" },
      { name: "Boma Rhodes seeds", price: "KSh 450 per kg" },
      { name: "Barley piece (15 kg)", price: "KSh 130" },
      { name: "Full-corn silage bale (100 kg)", price: "KSh 12 per kg" },
      { name: "Non-full-corn silage bale (100 kg)", price: "KSh 8 per kg" },
      { name: "Molasses (20-litre bucket)", price: "KSh 900" }
    ]
  },
  {
    category: "Fodder seeds",
    title: "Fodder seeds",
    image: "New%20folder%20(2)/IMG-20261216-WA0030.jpg",
    imageAlt: "Lucerne fodder seed package",
    description: "Fodder seeds available from KALRO Naivasha for livestock feeding and pasture establishment.",
    details: [
      "Located at KALRO Naivasha along the Nakuru-Naivasha Road, next to Delamare Farm.",
      "Countrywide deliveries are available through courier and PSV services."
    ],
    offers: [
      { name: "Lucerne seeds", price: "KSh 1,250 per kg" },
      { name: "Calliandra seeds", price: "KSh 650 per kg" },
      { name: "Desmodium seeds", price: "KSh 450 per kg" },
      { name: "Brachiaria seeds", price: "KSh 1,200 per kg" },
      { name: "Sudan grass seeds", price: "KSh 350 per kg" },
      { name: "Boma Rhodes seeds", price: "KSh 450 per kg" }
    ]
  },
  {
    category: "Visit & booking",
    title: "Farm visit appointment",
    image: "New%20folder%20(2)/IMG-20261216-WA0032.jpg",
    imageAlt: "Boma Rhodes fodder seed package",
    description: "Book a guided farm visit to view and purchase animals at KALRO Naivasha.",
    details: [
      "KSh 500 covers the guidebook and training and is non-refundable.",
      "KSh 15,000 is a refundable animal purchase deposit.",
      "The deposit is deducted from the animal purchase price if you buy animals during the visit.",
      "If you do not purchase animals, the KSh 15,000 deposit is refunded."
    ],
    offers: [
      { name: "Appointment booking fee", price: "KSh 15,500" }
    ]
  },
  {
    category: "Birds",
    title: "Birds on sale",
    image: "New%20folder/IMG-20261215-WA0093.jpg",
    imageAlt: "Geese and poultry at the farm",
    description: "Healthy, vaccinated birds and breeding pairs from KALRO DTI Naivasha.",
    details: [],
    offers: [
      { name: "Guinea fowl keet", price: "KSh 250 each" },
      { name: "Goose chick", price: "KSh 200 each" },
      { name: "Turkey chick", price: "KSh 250 each" },
      { name: "Silkie chick", price: "KSh 250 each" },
      { name: "Brahma chick", price: "KSh 250 each" },
      { name: "Mature guinea fowl pair", price: "KSh 6,000" },
      { name: "Mature goose pair", price: "KSh 5,000" },
      { name: "Mature turkey pair", price: "KSh 6,000" },
      { name: "Peacock pair", price: "KSh 20,000" },
      { name: "Brahman chicken pair", price: "KSh 3,000" }
    ]
  },
  {
    category: "Poultry equipment",
    title: "Automatic egg incubators",
    image: "New%20folder/IMG-20261215-WA0128.jpg",
    imageAlt: "Automatic egg incubator",
    description: "Automatic incubators in a range of egg capacities.",
    details: [],
    offers: [
      { name: "64-egg capacity", price: "KSh 12,000" },
      { name: "128-egg capacity", price: "KSh 16,000" },
      { name: "192-egg capacity", price: "KSh 21,000" },
      { name: "204-egg capacity", price: "KSh 27,000" },
      { name: "256-egg capacity", price: "KSh 30,000" },
      { name: "272-egg capacity", price: "KSh 34,000" },
      { name: "528-egg capacity", price: "KSh 55,000" },
      { name: "1,056-egg capacity", price: "KSh 80,000" }
    ]
  },
  {
    category: "Dairy equipment",
    title: "Aluminium milk cans",
    image: "New%20folder/IMG-20261215-WA0133.jpg",
    imageAlt: "Aluminium milk cans",
    description: "Assorted aluminium cow milk cans.",
    details: [],
    offers: [
      { name: "10-litre milk can", price: "KSh 3,800" },
      { name: "15-litre milk can", price: "KSh 4,800" },
      { name: "20-litre milk can", price: "KSh 5,800" },
      { name: "25-litre milk can", price: "KSh 6,800" },
      { name: "50-litre milk can", price: "KSh 11,000" }
    ]
  },
  {
    category: "Dairy equipment",
    title: "Milk ATMs",
    image: "New%20folder/IMG-20261215-WA0139.jpg",
    imageAlt: "Milk ATM vending machine",
    description: "Milk ATM units available in several storage capacities.",
    details: ["A free 1 x 1 m advertising banner and a free jug are included."],
    offers: [
      { name: "50-litre capacity", price: "KSh 72,000" },
      { name: "100-litre capacity", price: "KSh 84,000" },
      { name: "150-litre capacity", price: "KSh 105,000" },
      { name: "200-litre capacity", price: "KSh 135,000" },
      { name: "300-litre capacity", price: "KSh 190,000" },
      { name: "500-litre capacity", price: "KSh 250,000" }
    ]
  },
  {
    category: "Eggs",
    title: "Eggs and egg trays",
    image: "New%20folder/IMG-20261215-WA0157.jpg",
    imageAlt: "Eggs ready for sale",
    description: "Eggs available at wholesale prices.",
    details: [],
    offers: [
      { name: "Big-size eggs per tray", price: "KSh 350" },
      { name: "Medium-size eggs per tray", price: "KSh 280" },
      { name: "Small eggs per tray", price: "KSh 250" },
      { name: "Kienyeji eggs per tray", price: "KSh 500" },
      { name: "Fertilized eggs per tray", price: "KSh 830" },
      { name: "Empty paper tray", price: "KSh 10 each" },
      { name: "Empty plastic tray", price: "KSh 30 each" }
    ]
  },
  {
    category: "Birds",
    title: "Light Brahma chickens",
    image: "New%20folder/IMG-20261215-WA0162.jpg",
    imageAlt: "Light Brahma chickens",
    description: "Known as gentle giants, Light Brahmas are calm, large birds with white feathers, black neck and tail markings, and feathered legs.",
    details: ["With proper care, they can lay about 150-200 brown eggs per year."],
    offers: [
      { name: "Light Brahma pair", price: "KSh 2,500" }
    ]
  },
  {
    category: "Pigs",
    title: "Pigs",
    image: "New%20folder/IMG-20261215-WA0171.jpg",
    imageAlt: "Pigs for sale",
    description: "Piglets and mature breeding stock. Delivery available.",
    details: [],
    offers: [
      { name: "1 month old", price: "KSh 3,000" },
      { name: "2 months old", price: "KSh 4,500" },
      { name: "3 months old", price: "KSh 6,500" },
      { name: "4 months old", price: "KSh 8,500" },
      { name: "5 months old", price: "KSh 11,000" },
      { name: "6 months old", price: "KSh 14,000" },
      { name: "7 months old", price: "KSh 17,000" },
      { name: "8 months old", price: "KSh 20,000" },
      { name: "Mature boar", price: "KSh 30,000" },
      { name: "Mature sow", price: "KSh 25,000" },
      { name: "Pregnant sow", price: "KSh 30,000+" }
    ]
  },
  {
    category: "Manure",
    title: "Decomposed goat and sheep manure",
    image: "New%20folder/IMG-20261215-WA0175.jpg",
    imageAlt: "Decomposed manure ready for farm use",
    description: "Manure collected from herders and pastoralists, then compiled and decomposed before sale. Farmers can visit the Naivasha site to view, purchase or collect.",
    details: [
      "Loading charge: KSh 250 per tonne.",
      "Delivery transport cost depends on distance from the loading site.",
      "Delivery capacities: 9 tonnes (Mitsubishi Canter), 12 tonnes (Isuzu FRR), and 18 tonnes (Isuzu FVZ)."
    ],
    offers: [
      { name: "Self collection", price: "KSh 1,200 per tonne" },
      { name: "Delivery", price: "KSh 1,200 per tonne, plus loading and transport" }
    ]
  },
  {
    category: "Goats",
    title: "Dairy milk goats",
    image: "goat/5857219340657168670.jpg",
    imageAlt: "Dairy milk goat",
    description: "Goats advertised for milk production of approximately 3-5 litres a day. Confirm breed, health, production records and availability before ordering.",
    details: ["Countrywide delivery is advertised as free.", "Availability and final price should be confirmed before payment."],
    offers: [
      { name: "Goats (5-7 months)", price: "KSh 6,500-10,000" },
      { name: "Female", price: "KSh 13,000-18,000" },
      { name: "Mature male", price: "KSh 12,000-30,000" },
      { name: "In-kid", price: "KSh 18,000-25,000" }
    ]
  },
  {
    category: "Goats",
    title: "Red Kalahari goats",
    image: "New%20folder/IMG-20261215-WA0180.jpg",
    imageAlt: "Red Kalahari goat",
    description: "Fast-growing, hardy goats raised at KALRO DTI Naivasha. Delivery available countrywide; confirm timing and availability.",
    details: [],
    offers: [
      { name: "Kids (5-6 months)", price: "KSh 6,000" },
      { name: "Young goats (9 months)", price: "KSh 10,000" },
      { name: "Sub-adults (12 months)", price: "KSh 13,000-15,000" },
      { name: "In-kid does", price: "KSh 18,000-25,000" },
      { name: "Bucks", price: "KSh 7,500-40,000" }
    ]
  },
  {
    category: "Sheep",
    title: "Premium Hampshire sheep",
    image: "photos/IMG-20261216-WA0005.jpg",
    imageAlt: "Hampshire sheep available at KALRO Naivasha",
    description: "Premium Hampshire sheep, known for fast growth, excellent meat quality and strong adaptability.",
    details: ["Location: KALRO DTI Naivasha.", "Free delivery countrywide. Contact us to confirm availability."],
    offers: [
      { name: "Healthy lambs", price: "KSh 6,000" },
      { name: "Breeding rams (ready to serve)", price: "KSh 11,000-30,000" },
      { name: "Pregnant and lactating ewes", price: "KSh 16,000-27,000" }
    ]
  },
  {
    category: "Sheep",
    title: "Black-head Dorper sheep",
    image: "New%20folder/IMG-20261215-WA0197.jpg",
    imageAlt: "Black-head Dorper sheep",
    description: "Dorper sheep described as hardy, adaptable, fast-growing, low-maintenance and suited to meat production.",
    details: ["Located in Naivasha, about 15 km from Naivasha Town. Delivery enquiries welcome."],
    offers: [
      { name: "Lambs (5 months)", price: "KSh 5,500" },
      { name: "Ready-to-serve rams (10 months)", price: "KSh 10,000" },
      { name: "Mature serving rams", price: "KSh 15,000-20,000" },
      { name: "Ready-to-be-served ewes", price: "KSh 12,000" },
      { name: "Ewes with lambs", price: "KSh 20,000" },
      { name: "Twin families", price: "KSh 10,000-35,000" }
    ]
  },
  {
    category: "Goats",
    title: "Boer goats",
    image: "New%20folder/IMG-20261215-WA0222.jpg",
    imageAlt: "Boer goat",
    description: "Full-blood Boer goats raised at KALRO Farm Naivasha. Countrywide delivery available; contact the team to confirm availability.",
    details: [],
    offers: [
      { name: "Kids (up to 5 months)", price: "KSh 7,000" },
      { name: "Young goats (6-8 months)", price: "KSh 15,000" },
      { name: "Sub-adults (10-11 months)", price: "KSh 20,000" },
      { name: "In-kid does", price: "KSh 21,000-28,000" }
    ]
  },
  {
    category: "Certified seeds",
    title: "Certified potato seeds",
    image: "New%20folder/Killy.jpg",
    imageAlt: "Potato seed varieties displayed for sale",
    description: "Certified potato seed with a KEPHIS logo. Varieties listed: Shangi, Super Shangi, Unica, Stephenson, Wanjiko and Dutch.",
    details: ["Contact the team to confirm variety, grade and bag size before ordering."],
    offers: [
      { name: "C1, 100 kg bag", price: "KSh 5,250" },
      { name: "C2, 100 kg bag", price: "KSh 4,900" },
      { name: "C1, 90 kg bag", price: "KSh 4,300" },
      { name: "C2, 90 kg bag", price: "KSh 4,000" },
      { name: "C1, 50 kg bag", price: "KSh 3,000" },
      { name: "C2, 50 kg bag", price: "KSh 2,500" }
    ]
  },
  {
    category: "Farm equipment",
    title: "Fodder choppers and farm machinery",
    image: "New%20folder/IMG-20261215-WA0049.jpg",
    imageAlt: "Fodder chopper and farm machinery",
    description: "Feed chopper options from KALRO DRI Naivasha. Built for farmers and available for cash or Lipa Mosmos (loan) payment.",
    details: ["Free delivery and installation countrywide.", "Contact KALRO DRI Naivasha to confirm availability and loan terms."],
    offers: [
      { name: "Petrol feed chopper – 7.5HP", price: "Cash KSh 28,000 | Deposit KSh 5,600 | Monthly KSh 2,350 × 12" },
      { name: "Electric feed chopper – 3HP", price: "Cash KSh 35,000 | Deposit KSh 6,500 | Monthly KSh 2,940 × 12" },
      { name: "Electric feed chopper – 5HP", price: "Cash KSh 38,000 | Deposit KSh 7,600 | Monthly KSh 3,200 × 12" },
      { name: "Imported petrol feed chopper – 7.5HP", price: "Cash KSh 35,000 | Deposit KSh 7,000 | Monthly KSh 2,940 × 12" },
      { name: "Imported electric feed chopper – 3HP", price: "Cash KSh 41,000 | Deposit KSh 8,200 | Monthly KSh 3,440 × 12" },
      { name: "Imported electric feed chopper – 5HP", price: "Cash KSh 45,000 | Deposit KSh 9,000 | Monthly KSh 3,570 × 15" },
      { name: "Imported diesel feed chopper – 7.5HP", price: "Cash KSh 50,000 | Deposit KSh 10,000 | Monthly KSh 3,360 × 15" },
      { name: "Diesel feed chopper – 10HP", price: "Price, deposit and monthly plan: enquire" }
    ]
  }
];

const whatsappNumber = "254737744400";
const productGrid = document.querySelector("#product-grid");
const productFilters = document.querySelector("#product-filters");
const productCount = document.querySelector("#product-count");
const catalogEmpty = document.querySelector("#catalog-empty");
const catalogSearch = document.querySelector("#catalog-search");
const catalogFilterSearch = document.querySelector("#catalog-filter-search");
const productDialog = document.querySelector("#product-dialog");
const productDetailView = document.querySelector("#product-detail-view");
let activeProductCategory = "All products";

const duplicateImageNumbers = new Set([17, 19, 22, 23, 30, 45, 111, 172, 244]);
const farmImageFiles = [];
for (let imageNumber = 16; imageNumber <= 244; imageNumber += 1) {
  if (imageNumber === 18) continue;
  if (duplicateImageNumbers.has(imageNumber)) {
    farmImageFiles.push(`IMG-20261215-WA${String(imageNumber).padStart(4, "0")}(1).jpg`);
  }
  farmImageFiles.push(`IMG-20261215-WA${String(imageNumber).padStart(4, "0")}.jpg`);
}
farmImageFiles.push("Killy.jpg");

const farmImageUrls = farmImageFiles.map(fileName => `New%20folder/${encodeURIComponent(fileName)}`);
const productPhotoRanges = {
  "Quality dairy cattle": [[0, 10], [21, 21], [31, 31], [33, 35], [57, 57], [59, 59], [62, 64], [66, 68], [70, 70], [72, 73], [76, 77], [79, 81], [85, 87], [89, 89], [91, 94], [96, 99], [103, 106]],
  "Pure Sahiwal, Boran and Brahman cattle": [],
  "Quality layer cages": [[11, 20], [22, 24]],
  "Fodder planting materials": [[25, 30], [32, 32], [36, 37], [58, 58], [60, 61], [65, 65], [69, 69], [71, 71], [74, 75], [78, 78], [84, 84], [88, 88], [90, 90], [95, 95], [100, 102], [107, 109]],
  "Birds on sale": [[82, 83], [110, 115], [133, 143]],
  "Automatic egg incubators": [[116, 121]],
  "Aluminium milk cans": [[122, 127]],
  "Milk ATMs": [[128, 132]],
  "Eggs and egg trays": [[144, 150]],
  "Light Brahma chickens": [[151, 156]],
  "Pigs": [[157, 164]],
  "Decomposed goat and sheep manure": [[165, 169]],
  "Dairy milk goats": [[170, 170]],
  "Red Kalahari goats": [[171, 186]],
  "Black-head Dorper sheep": [[187, 194]],
  "Premium Hampshire sheep": [],
  "Boer goats": [[195, 219]],
  "Certified potato seeds": [[220, 237]],
  "Fodder seeds": [],
  "Hay and animal feed available in bulk": [],
  "Farm visit appointment": [],
  "Fodder choppers and farm machinery": [[38, 56]]
};

const additionalProductPhotos = {
  "Hay and animal feed available in bulk": [
    "foder/5846138355098259491.jpg",
    "foder/5846138355098259492.jpg"
  ],
  "Fodder seeds": [
    "New%20folder%20(2)/IMG-20261216-WA0025.jpg",
    "New%20folder%20(2)/IMG-20261216-WA0025(1).jpg",
    "New%20folder%20(2)/IMG-20261216-WA0026.jpg",
    "New%20folder%20(2)/IMG-20261216-WA0027.jpg",
    "New%20folder%20(2)/IMG-20261216-WA0028.jpg",
    "New%20folder%20(2)/IMG-20261216-WA0029.jpg",
    "New%20folder%20(2)/IMG-20261216-WA0030.jpg",
    "New%20folder%20(2)/IMG-20261216-WA0031.jpg",
    "New%20folder%20(2)/IMG-20261216-WA0032.jpg"
  ],
  "Farm visit appointment": [
    "New%20folder%20(2)/IMG-20261216-WA0032.jpg"
  ],
  "Dairy milk goats": [
    "goat/5857219340657168670.jpg",
    "goat/5857219340657168671.jpg",
    "goat/5857219340657168672.jpg",
    "goat/5857219340657168673.jpg",
    "goat/5857219340657168674.jpg"
  ],
  "Pure Sahiwal, Boran and Brahman cattle": [
    "photos/IMG-20261216-WA0024.jpg",
    "photos/IMG-20261216-WA0009.jpg",
    "photos/IMG-20261216-WA0010.jpg",
    "photos/IMG-20261216-WA0011.jpg",
    "photos/IMG-20261216-WA0012.jpg",
    "photos/IMG-20261216-WA0013.jpg",
    "photos/IMG-20261216-WA0014.jpg",
    "photos/IMG-20261216-WA0015.jpg",
    "photos/IMG-20261216-WA0016.jpg",
    "photos/IMG-20261216-WA0017.jpg",
    "photos/IMG-20261216-WA0018.jpg",
    "photos/IMG-20261216-WA0019.jpg",
    "photos/IMG-20261216-WA0020.jpg",
    "photos/IMG-20261216-WA0021.jpg",
    "photos/IMG-20261216-WA0022.jpg",
    "photos/IMG-20261216-WA0023.jpg"
  ],
  "Premium Hampshire sheep": [
    "photos/IMG-20261216-WA0005.jpg",
    "photos/IMG-20261216-WA0003.jpg",
    "photos/IMG-20261216-WA0004.jpg",
    "photos/IMG-20261216-WA0006.jpg",
    "photos/IMG-20261216-WA0008.jpg"
  ],
  "Red Kalahari goats": [
    "IMG-20261215-WA0249.jpg",
    "IMG-20261215-WA0250.jpg",
    "IMG-20261215-WA0268.jpg",
    "IMG-20261215-WA0271.jpg",
    "IMG-20261215-WA0281.jpg"
  ],
  "Boer goats": [
    "IMG-20261215-WA0264.jpg",
    "IMG-20261215-WA0270.jpg",
    "IMG-20261215-WA0273.jpg",
    "IMG-20261215-WA0276.jpg"
  ]
};

const assignedPhotoIndices = [];
farmProducts.forEach(product => {
  const ranges = productPhotoRanges[product.title];
  if (!ranges) throw new Error(`Missing image gallery mapping for ${product.title}.`);
  const indices = ranges.flatMap(([start, end]) =>
    Array.from({ length: end - start + 1 }, (_, offset) => start + offset)
  );
  const mainImageIndex = farmImageUrls.indexOf(product.image);
  if (mainImageIndex !== -1 && !indices.includes(mainImageIndex)) {
    throw new Error(`The main image for ${product.title} is not in its photo gallery.`);
  }
  const additionalPhotos = additionalProductPhotos[product.title] || [];
  product.gallery = [
    ...indices.map(index => farmImageUrls[index]),
    ...additionalPhotos.map(fileName =>
      fileName.includes("/") ? fileName : `fotos/${encodeURIComponent(fileName)}`
    )
  ];
  if (product.title === "Dairy milk goats") {
    product.gallery = product.gallery.filter(photo =>
      photo !== "New%20folder/IMG-20261215-WA0179.jpg"
    );
  }
  if (!product.gallery.includes(product.image)) {
    throw new Error(`The main image for ${product.title} is not in its photo gallery.`);
  }
  assignedPhotoIndices.push(...indices);
});

if (farmImageUrls.length !== 238 || assignedPhotoIndices.length !== 238 ||
    new Set(assignedPhotoIndices).size !== farmImageUrls.length) {
  throw new Error("Every supplied product image must be assigned to exactly one product gallery.");
}

function createProductCard(product) {
  const card = document.createElement("button");
  card.className = "product-card";
  card.type = "button";
  card.dataset.category = product.category;
  card.dataset.search = [
    product.category,
    product.title,
    product.description,
    ...product.details,
    ...product.offers.flatMap(offer => [offer.name, offer.price])
  ].join(" ").toLowerCase();
  card.setAttribute("aria-label", `View ${product.title} details`);

  const image = document.createElement("img");
  image.src = product.image;
  image.alt = product.imageAlt;
  image.loading = "lazy";
  image.decoding = "async";
  card.append(image);

  const title = document.createElement("h3");
  title.textContent = product.title;
  card.append(title);
  card.addEventListener("click", () => openProductDetails(product));
  return card;
}

function createOfferList(product) {
  const offers = document.createElement("div");
  offers.className = "product-offers";
  product.offers.forEach(offer => {
    const row = document.createElement("div");
    row.className = "product-offer";

    const label = document.createElement("div");
    label.className = "product-offer-label";
    const name = document.createElement("strong");
    name.textContent = offer.name;
    const price = document.createElement("span");
    price.textContent = offer.price;
    label.append(name, price);

    const link = document.createElement("a");
    const enquiry = `Hello KALRO, I am interested in ${product.title} - ${offer.name} (${offer.price}). Please share availability and more details.`;
    link.className = "whatsapp-link";
    link.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(enquiry)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Enquire";
    link.setAttribute("aria-label", `Enquire on WhatsApp about ${product.title}: ${offer.name}, ${offer.price}`);
    row.append(label, link);
    offers.append(row);
  });
  return offers;
}

function openProductDetails(product) {
  productDetailView.replaceChildren();

  const top = document.createElement("div");
  top.className = "product-detail-top";
  const heading = document.createElement("div");
  const category = document.createElement("p");
  category.className = "product-detail-category";
  category.textContent = product.category;
  const title = document.createElement("h2");
  title.id = "product-detail-title";
  title.textContent = product.title;
  heading.append(category, title);

  const closeButton = document.createElement("button");
  closeButton.className = "product-detail-close";
  closeButton.type = "button";
  closeButton.textContent = "×";
  closeButton.setAttribute("aria-label", "Close product details");
  closeButton.addEventListener("click", () => productDialog.close());
  top.append(heading, closeButton);
  productDetailView.append(top);
  productDialog.setAttribute("aria-labelledby", "product-detail-title");

  const content = document.createElement("div");
  content.className = "product-detail-content";

  const media = document.createElement("div");
  const mainImage = document.createElement("img");
  mainImage.className = "product-detail-main-photo";
  mainImage.src = product.image;
  mainImage.alt = product.imageAlt;
  mainImage.loading = "eager";
  media.append(mainImage);

  const information = document.createElement("div");
  const description = document.createElement("p");
  description.className = "product-detail-description";
  description.textContent = product.description;
  information.append(description);

  if (product.details.length) {
    const details = document.createElement("ul");
    details.className = "product-detail-notes";
    product.details.forEach(detail => {
      const item = document.createElement("li");
      item.textContent = detail;
      details.append(item);
    });
    information.append(details);
  }

  const offerHeading = document.createElement("h3");
  offerHeading.textContent = "Options and prices";
  information.append(offerHeading, createOfferList(product));
  content.append(media, information);
  productDetailView.append(content);

  const galleryPhotos = product.gallery.filter(imageUrl => imageUrl !== product.image);
  if (galleryPhotos.length) {
    const gallerySection = document.createElement("section");
    gallerySection.className = "product-gallery-section";
    const galleryHeading = document.createElement("h3");
    galleryHeading.className = "product-gallery-heading";
    galleryHeading.textContent = `Product photos (${product.gallery.length})`;
    const gallery = document.createElement("div");
    gallery.className = "product-gallery";
    galleryPhotos.forEach((imageUrl, index) => {
      const link = document.createElement("a");
      link.href = imageUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", `Open ${product.title} photo ${index + 2}`);
      const image = document.createElement("img");
      image.src = imageUrl;
      image.alt = `${product.title} photo ${index + 2}`;
      image.loading = "lazy";
      image.decoding = "async";
      link.append(image);
      gallery.append(link);
    });
    gallerySection.append(galleryHeading, gallery);
    productDetailView.append(gallerySection);
  }

  productDialog.scrollTop = 0;
  productDialog.showModal();
}

productDialog.addEventListener("click", event => {
  if (event.target === productDialog) productDialog.close();
});

function applyProductFilters() {
  const query = catalogSearch.value.trim().toLowerCase();
  let visibleCount = 0;

  productGrid.querySelectorAll(".product-card").forEach(card => {
    const matchesCategory = activeProductCategory === "All products" || card.dataset.category === activeProductCategory;
    const matchesSearch = !query || card.dataset.search.includes(query);
    const visible = matchesCategory && matchesSearch;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  productCount.textContent = `${visibleCount} ${visibleCount === 1 ? "product" : "products"} shown`;
  catalogEmpty.hidden = visibleCount > 0;
}

function createProductFilters() {
  const categories = ["All products", ...new Set(farmProducts.map(product => product.category))];
  categories.forEach(category => {
    const button = document.createElement("button");
    button.className = "product-filter";
    button.type = "button";
    button.textContent = category;
    button.classList.toggle("active", category === activeProductCategory);
    button.setAttribute("aria-pressed", String(category === activeProductCategory));
    button.addEventListener("click", () => {
      activeProductCategory = category;
      productFilters.querySelectorAll(".product-filter").forEach(filter => {
        const selected = filter.textContent === category;
        filter.classList.toggle("active", selected);
        filter.setAttribute("aria-pressed", String(selected));
      });
      applyProductFilters();
    });
    productFilters.append(button);
  });
}

farmProducts.forEach(product => productGrid.append(createProductCard(product)));
createProductFilters();
catalogSearch.addEventListener("input", () => {
  catalogFilterSearch.value = catalogSearch.value;
  applyProductFilters();
});
catalogFilterSearch.addEventListener("input", () => {
  catalogSearch.value = catalogFilterSearch.value;
  applyProductFilters();
});
document.querySelector("#catalog-search-button").addEventListener("click", () => {
  applyProductFilters();
  document.querySelector("#farm-shop").scrollIntoView({ behavior: "smooth" });
});
catalogSearch.addEventListener("keydown", handleCatalogSearchEnter);
catalogFilterSearch.addEventListener("keydown", handleCatalogSearchEnter);

function handleCatalogSearchEnter(event) {
  if (event.key !== "Enter") return;
  event.preventDefault();
  document.querySelector("#farm-shop").scrollIntoView({ behavior: "smooth" });
}

applyProductFilters();