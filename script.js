function goHome() {
    window.location.href = "home.html";
}
const questions = [
  // =====================
  // AKSUMITE DYNASTY (10)
  // =====================
  {
    question: "Which modern-day country was the heart of the Aksumite Empire?",
    options: ["Egypt", "Ethiopia", "Sudan", "Kenya"],
    correct: 1,
    dynasty: "Aksumite",
    difficulty: "Easy"
  },
  {
    question: "What is the name of the towering monolithic stone structures built by the Aksumites?",
    options: ["Pyramids", "Obelisks (Stelae)", "Ziggurats", "Totems"],
    correct: 1,
    dynasty: "Aksumite",
    difficulty: "Easy"
  },
  {
    question: "Under which King did Christianity become the official religion of Aksum?",
    options: ["King Kaleb", "King Ezana", "King Gebre Mesqel", "King Lalibela"],
    correct: 1,
    dynasty: "Aksumite",
    difficulty: "Medium"
  },
  {
    question: "Who was the legendary founder of the Solomonic line according to Ethiopian tradition?",
    options: ["Menelik I", "Ezana", "Kaleb", "Yekuno Amlak"],
    correct: 0,
    dynasty: "Aksumite",
    difficulty: "Medium"
  },
  {
    question: "Which Red Sea port was crucial to Aksum’s international trade?",
    options: ["Massawa", "Adulis", "Berbera", "Zeila"],
    correct: 1,
    dynasty: "Aksumite",
    difficulty: "Medium"
  },
  {
    question: "Which material was used for the most valuable Aksumite coins?",
    options: ["Iron", "Bronze", "Silver", "Gold"],
    correct: 3,
    dynasty: "Aksumite",
    difficulty: "Hard"
  },
  {
    question: "According to Ethiopian tradition, which sacred artifact is kept in Aksum?",
    options: ["Holy Grail", "Ark of the Covenant", "True Cross", "Staff of Moses"],
    correct: 1,
    dynasty: "Aksumite",
    difficulty: "Hard"
  },
  {
    question: "Which region did King Kaleb invade to protect Christians?",
    options: ["Persia", "Himyar (Yemen)", "Egypt", "Sudan"],
    correct: 1,
    dynasty: "Aksumite",
    difficulty: "Hard"
  },
  {
    question: "Which queen is traditionally blamed for the fall of the Aksumite Empire?",
    options: ["Queen Sheba", "Queen Gudit (Judith)", "Queen Eleni", "Queen Makeda"],
    correct: 1,
    dynasty: "Aksumite",
    difficulty: "Hard"
  },
  {
    question: "King Ezana’s inscriptions were written in which three languages?",
    options: [
      "Ge'ez, Greek, Sabaean",
      "Latin, Greek, Arabic",
      "Greek, Hebrew, Amharic",
      "Ge'ez, Arabic, Latin"
    ],
    correct: 0,
    dynasty: "Aksumite",
    difficulty: "Hard"
  },

  // =================
  // ZAGWE DYNASTY (10)
  // =================
  {
    question: "What was the original name of Lalibela before it was renamed?",
    options: ["Axum", "Roha", "Gondar", "Addis Ababa"],
    correct: 1,
    dynasty: "Zagwe",
    difficulty: "Easy"
  },
  {
    question: "How many rock-hewn churches is King Lalibela traditionally credited with building?",
    options: ["7", "11", "3", "20"],
    correct: 1,
    dynasty: "Zagwe",
    difficulty: "Easy"
  },
  {
    question: "Why did King Lalibela build a “New Jerusalem” in Ethiopia?",
    options: [
      "To start a new religion",
      "Pilgrimage to Jerusalem became difficult",
      "To compete with Rome",
      "To hide treasures"
    ],
    correct: 1,
    dynasty: "Zagwe",
    difficulty: "Medium"
  },
  {
    question: "The Zagwe Dynasty belonged mainly to which ethnic group?",
    options: ["Amhara", "Tigrayan", "Agaw", "Oromo"],
    correct: 2,
    dynasty: "Zagwe",
    difficulty: "Medium"
  },
  {
    question: "Which Lalibela church is carved in the shape of a cross?",
    options: [
      "Biete Medhane Alem",
      "Biete Mariam",
      "Biete Giyorgis (St. George)",
      "Biete Golgotha"
    ],
    correct: 2,
    dynasty: "Zagwe",
    difficulty: "Medium"
  },
  {
    question: "The Zagwe rulers are best known for their achievements in what area?",
    options: ["Trade", "Architecture", "Naval power", "Coin minting"],
    correct: 1,
    dynasty: "Zagwe",
    difficulty: "Easy"
  },
  {
    question: "Which religion was dominant during the Zagwe Dynasty?",
    options: ["Islam", "Judaism", "Christianity", "Traditional beliefs"],
    correct: 2,
    dynasty: "Zagwe",
    difficulty: "Easy"
  },
  {
    question: "What method was used to construct the churches of Lalibela?",
    options: ["Stone stacking", "Wood carving", "Rock-hewn excavation", "Brick masonry"],
    correct: 2,
    dynasty: "Zagwe",
    difficulty: "Medium"
  },
  {
    question: "Which Zagwe king is most famously associated with Lalibela?",
    options: ["King Yemrehana Krestos", "King Lalibela", "King Kaleb", "King Ezana"],
    correct: 1,
    dynasty: "Zagwe",
    difficulty: "Easy"
  },
  {
    question: "The Zagwe Dynasty ruled Ethiopia roughly between which centuries?",
    options: [
      "4th–7th centuries",
      "7th–10th centuries",
      "10th–13th centuries",
      "14th–16th centuries"
    ],
    correct: 2,
    dynasty: "Zagwe",
    difficulty: "Hard"
  },
    // ======================
  // SOLOMONIC DYNASTY (10)
  // ======================
  {
    question: "Which ruler restored the Solomonic Dynasty in 1270?",
    options: ["Menelik I", "Yekuno Amlak", "Zara Yaqob", "Lebna Dengel"],
    correct: 1,
    dynasty: "Solomonic",
    difficulty: "Easy"
  },
  {
    question: "The Solomonic Dynasty claimed descent from which biblical king?",
    options: ["King Saul", "King Solomon", "King David", "King Hezekiah"],
    correct: 1,
    dynasty: "Solomonic",
    difficulty: "Easy"
  },
  {
    question: "Who was the mother of Menelik I according to Ethiopian tradition?",
    options: ["Queen Gudit", "Queen Eleni", "Queen Sheba (Makeda)", "Queen Candace"],
    correct: 2,
    dynasty: "Solomonic",
    difficulty: "Medium"
  },
  {
    question: "Which emperor is known for religious reforms and church councils?",
    options: ["Zara Yaqob", "Tewodros II", "Menelik II", "Iyasu I"],
    correct: 0,
    dynasty: "Solomonic",
    difficulty: "Medium"
  },
  {
    question: "Which Solomonic ruler defeated the invading forces at the Battle of Adwa?",
    options: ["Yohannes IV", "Menelik II", "Tewodros II", "Haile Selassie I"],
    correct: 1,
    dynasty: "Solomonic",
    difficulty: "Easy"
  },
  {
    question: "Which European country attempted to colonize Ethiopia during the Solomonic era?",
    options: ["Britain", "France", "Italy", "Portugal"],
    correct: 2,
    dynasty: "Solomonic",
    difficulty: "Easy"
  },
  {
    question: "Who was the last emperor of the Solomonic Dynasty?",
    options: ["Menelik II", "Iyasu V", "Haile Selassie I", "Yohannes IV"],
    correct: 2,
    dynasty: "Solomonic",
    difficulty: "Medium"
  },
  {
    question: "The Kebra Nagast is a foundational text of which dynasty?",
    options: ["Zagwe", "Aksumite", "Solomonic", "Gondarine"],
    correct: 2,
    dynasty: "Solomonic",
    difficulty: "Medium"
  },
  {
    question: "Which emperor modernized Ethiopia’s education and legal systems?",
    options: ["Menelik II", "Haile Selassie I", "Tewodros II", "Zara Yaqob"],
    correct: 1,
    dynasty: "Solomonic",
    difficulty: "Hard"
  },
  {
    question: "Which title was commonly used by Solomonic emperors?",
    options: ["Pharaoh", "Negusa Nagast", "Caliph", "Sultan"],
    correct: 1,
    dynasty: "Solomonic",
    difficulty: "Easy"
  },

  // ======================
  // GONDARINE DYNASTY (10)
  // ======================
  {
    question: "Which city became the capital during the Gondarine period?",
    options: ["Axum", "Addis Ababa", "Gondar", "Lalibela"],
    correct: 2,
    dynasty: "Gondarine",
    difficulty: "Easy"
  },
  {
    question: "Which emperor founded the city of Gondar?",
    options: ["Fasilides", "Iyasu I", "Yohannes I", "Tewodros II"],
    correct: 0,
    dynasty: "Gondarine",
    difficulty: "Easy"
  },
  {
    question: "Gondar is famous for what architectural feature?",
    options: ["Rock-hewn churches", "Stone castles", "Pyramids", "Mud mosques"],
    correct: 1,
    dynasty: "Gondarine",
    difficulty: "Easy"
  },
  {
    question: "What is the name of the royal enclosure in Gondar?",
    options: ["Fasil Ghebbi", "Roha", "Aksum Tsion", "Debre Damo"],
    correct: 0,
    dynasty: "Gondarine",
    difficulty: "Medium"
  },
  {
    question: "Which emperor is remembered as Iyasu the Great?",
    options: ["Iyasu I", "Iyasu II", "Fasilides", "Bakaffa"],
    correct: 0,
    dynasty: "Gondarine",
    difficulty: "Medium"
  },
  {
    question: "The Gondarine period is best known for advances in what?",
    options: ["Naval power", "Architecture and art", "Coin minting", "Astronomy"],
    correct: 1,
    dynasty: "Gondarine",
    difficulty: "Medium"
  },
  {
    question: "Which religion was strongly promoted during the Gondarine era?",
    options: ["Islam", "Judaism", "Christianity", "Traditional beliefs"],
    correct: 2,
    dynasty: "Gondarine",
    difficulty: "Easy"
  },
  {
    question: "Which emperor expelled Jesuit missionaries from Ethiopia?",
    options: ["Fasilides", "Iyasu I", "Yohannes I", "Menelik II"],
    correct: 0,
    dynasty: "Gondarine",
    difficulty: "Hard"
  },
  {
    question: "The castles of Gondar show influence from which regions?",
    options: [
      "Only African styles",
      "Middle Eastern and European styles",
      "East Asian styles",
      "American colonial styles"
    ],
    correct: 1,
    dynasty: "Gondarine",
    difficulty: "Hard"
  },
  {
    question: "The Gondarine period roughly spans which centuries?",
    options: [
      "10th–13th centuries",
      "13th–15th centuries",
      "16th–18th centuries",
      "19th–20th centuries"
    ],
    correct: 2,
    dynasty: "Gondarine",
    difficulty: "Hard"
  }

];
