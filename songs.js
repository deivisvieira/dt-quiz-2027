// Banco de músicas do quiz (revisado contra as listas oficiais de faixas dos 16 álbuns de estúdio).
// Formato: { t: título, a: álbum, y: ano, k: chave do álbum, alt: [apelidos aceitos], ex: true (interlúdio, fora do sorteio),
//            yt: "ID do vídeo no YouTube", src: "arquivo.mp3", start: segundo_inicial }
// Se não houver yt nem src, o quiz busca automaticamente um trecho de 30s na API pública do iTunes.
// Para tocar a faixa inteira, preencha `yt` (ID do vídeo) ou `src` (caminho/URL de um mp3).

const A = {
  wdadu: ["When Dream and Day Unite", 1989],
  iw: ["Images and Words", 1992],
  aw: ["Awake", 1994],
  fii: ["Falling into Infinity", 1997],
  mp2: ["Metropolis Pt. 2: Scenes from a Memory", 1999],
  sdit: ["Six Degrees of Inner Turbulence", 2002],
  tot: ["Train of Thought", 2003],
  oct: ["Octavarium", 2005],
  sc: ["Systematic Chaos", 2007],
  bcsl: ["Black Clouds & Silver Linings", 2009],
  adtoe: ["A Dramatic Turn of Events", 2011],
  dt: ["Dream Theater", 2013],
  ast: ["The Astonishing", 2016],
  dot: ["Distance Over Time", 2019],
  avftt: ["A View from the Top of the World", 2021],
  para: ["Parasomnia", 2025],
};

const s = (t, k, extra = {}) => ({ t, a: A[k][0], y: A[k][1], k, ...extra });

const SONGS = [
  // When Dream and Day Unite (8)
  s("A Fortune in Lies", "wdadu"),
  s("Status Seeker", "wdadu"),
  s("The Ytse Jam", "wdadu", { alt: ["Ytse Jam"] }),
  s("The Killing Hand", "wdadu"),
  s("Light Fuse and Get Away", "wdadu"),
  s("Afterlife", "wdadu"),
  s("The Ones Who Help to Set the Sun", "wdadu"),
  s("Only a Matter of Time", "wdadu"),

  // Images and Words (8)
  s("Pull Me Under", "iw"),
  s("Another Day", "iw"),
  s("Take the Time", "iw"),
  s("Surrounded", "iw"),
  s("Metropolis Pt. 1", "iw", { alt: ["Metropolis", "Metropolis Part 1", "Metropolis Part I", "The Miracle and the Sleeper"] }),
  s("Under a Glass Moon", "iw"),
  s("Wait for Sleep", "iw"),
  s("Learning to Live", "iw"),

  // Awake (11)
  s("6:00", "aw", { alt: ["six o'clock", "6 00", "six oclock"] }),
  s("Caught in a Web", "aw"),
  s("Innocence Faded", "aw"),
  s("Erotomania", "aw", { alt: ["A Mind Beside Itself"] }),
  s("Voices", "aw"),
  s("The Silent Man", "aw"),
  s("The Mirror", "aw"),
  s("Lie", "aw"),
  s("Lifting Shadows Off a Dream", "aw"),
  s("Scarred", "aw"),
  s("Space-Dye Vest", "aw", { alt: ["Space Dye Vest"] }),

  // Falling into Infinity (11)
  s("New Millennium", "fii"),
  s("You Not Me", "fii"),
  s("Peruvian Skies", "fii"),
  s("Hollow Years", "fii"),
  s("Burning My Soul", "fii"),
  s("Hell's Kitchen", "fii"),
  s("Lines in the Sand", "fii"),
  s("Take Away My Pain", "fii"),
  s("Just Let Me Breathe", "fii"),
  s("Anna Lee", "fii"),
  s("Trial of Tears", "fii"),

  // Metropolis Pt. 2: Scenes from a Memory (12)
  s("Regression", "mp2"),
  s("Overture 1928", "mp2"),
  s("Strange Déjà Vu", "mp2", { alt: ["Strange Deja Vu"] }),
  s("Through My Words", "mp2"),
  s("Fatal Tragedy", "mp2"),
  s("Beyond This Life", "mp2"),
  s("Through Her Eyes", "mp2"),
  s("Home", "mp2"),
  s("The Dance of Eternity", "mp2"),
  s("One Last Time", "mp2"),
  s("The Spirit Carries On", "mp2"),
  s("Finally Free", "mp2"),

  // Six Degrees of Inner Turbulence (6)
  s("The Glass Prison", "sdit"),
  s("Blind Faith", "sdit"),
  s("Misunderstood", "sdit"),
  s("The Great Debate", "sdit"),
  s("Disappear", "sdit"),
  s("Six Degrees of Inner Turbulence", "sdit"),

  // Train of Thought (6)
  s("As I Am", "tot"),
  s("This Dying Soul", "tot"),
  s("Endless Sacrifice", "tot"),
  s("Honor Thy Father", "tot"),
  s("Vacant", "tot"),
  s("Stream of Consciousness", "tot"),

  // Octavarium (8)
  s("The Root of All Evil", "oct"),
  s("The Answer Lies Within", "oct"),
  s("These Walls", "oct"),
  s("I Walk Beside You", "oct"),
  s("Panic Attack", "oct"),
  s("Never Enough", "oct"),
  s("Sacrificed Sons", "oct"),
  s("Octavarium", "oct"),

  // Systematic Chaos (8)
  s("In the Presence of Enemies Pt. 1", "sc", { alt: ["In the Presence of Enemies"] }),
  s("Forsaken", "sc"),
  s("Constant Motion", "sc"),
  s("The Dark Eternal Night", "sc"),
  s("Repentance", "sc"),
  s("Prophets of War", "sc"),
  s("The Ministry of Lost Souls", "sc"),
  s("In the Presence of Enemies Pt. 2", "sc", { alt: ["In the Presence of Enemies"] }),

  // Black Clouds & Silver Linings (6)
  s("A Nightmare to Remember", "bcsl"),
  s("A Rite of Passage", "bcsl"),
  s("Wither", "bcsl"),
  s("The Shattered Fortress", "bcsl"),
  s("The Best of Times", "bcsl"),
  s("The Count of Tuscany", "bcsl"),

  // A Dramatic Turn of Events (9)
  s("On the Backs of Angels", "adtoe"),
  s("Build Me Up, Break Me Down", "adtoe"),
  s("Lost Not Forgotten", "adtoe"),
  s("This Is the Life", "adtoe"),
  s("Bridges in the Sky", "adtoe"),
  s("Outcry", "adtoe"),
  s("Far from Heaven", "adtoe"),
  s("Breaking All Illusions", "adtoe"),
  s("Beneath the Surface", "adtoe"),

  // Dream Theater (9)
  s("False Awakening Suite", "dt"),
  s("The Enemy Inside", "dt"),
  s("The Looking Glass", "dt"),
  s("Enigma Machine", "dt"),
  s("The Bigger Picture", "dt"),
  s("Behind the Veil", "dt"),
  s("Surrender to Reason", "dt"),
  s("Along for the Ride", "dt"),
  s("Illumination Theory", "dt"),

  // The Astonishing (34; interlúdios com menos de ~2 min ficam fora do sorteio)
  s("Descent of the NOMACS", "ast", { ex: true }),
  s("Dystopian Overture", "ast"),
  s("The Gift of Music", "ast"),
  s("The Answer", "ast", { ex: true }),
  s("A Better Life", "ast"),
  s("Lord Nafaryus", "ast"),
  s("A Savior in the Square", "ast"),
  s("When Your Time Has Come", "ast"),
  s("Act of Faythe", "ast"),
  s("Three Days", "ast"),
  s("The Hovering Sojourn", "ast"),
  s("Brother, Can You Hear Me?", "ast"),
  s("A Life Left Behind", "ast"),
  s("Ravenskill", "ast"),
  s("Chosen", "ast"),
  s("A Tempting Offer", "ast"),
  s("Digital Discord", "ast", { ex: true }),
  s("The X Aspect", "ast"),
  s("A New Beginning", "ast"),
  s("The Road to Revolution", "ast"),
  s("2285 Entr'acte", "ast", { ex: true }),
  s("Moment of Betrayal", "ast"),
  s("Heaven's Cove", "ast"),
  s("Begin Again", "ast"),
  s("The Path That Divides", "ast"),
  s("Machine Chatter", "ast", { ex: true }),
  s("The Walking Shadow", "ast"),
  s("My Last Farewell", "ast"),
  s("Losing Faythe", "ast"),
  s("Whispers on the Wind", "ast", { ex: true, alt: ["Whispers in the Wind"] }),
  s("Hymn of a Thousand Voices", "ast"),
  s("Our New World", "ast"),
  s("Power Down", "ast", { ex: true }),
  s("Astonishing", "ast", { alt: ["The Astonishing"] }),

  // Distance Over Time (9 + faixa bônus)
  s("Untethered Angel", "dot"),
  s("Paralyzed", "dot"),
  s("Fall into the Light", "dot"),
  s("Barstool Warrior", "dot"),
  s("Room 137", "dot"),
  s("S2N", "dot", { alt: ["Signal to Noise"] }),
  s("At Wit's End", "dot"),
  s("Out of Reach", "dot"),
  s("Pale Blue Dot", "dot"),
  s("Viper King", "dot"),

  // A View from the Top of the World (7)
  s("The Alien", "avftt"),
  s("Answering the Call", "avftt"),
  s("Invisible Monster", "avftt"),
  s("Sleeping Giant", "avftt"),
  s("Transcending Time", "avftt"),
  s("Awaken the Master", "avftt"),
  s("A View from the Top of the World", "avftt"),

  // Parasomnia (8)
  s("In the Arms of Morpheus", "para"),
  s("Night Terror", "para"),
  s("A Broken Man", "para"),
  s("Dead Asleep", "para"),
  s("Midnight Messiah", "para"),
  s("Are We Dreaming?", "para", { ex: true }),
  s("Bend the Clock", "para"),
  s("The Shadow Man Incident", "para"),
];

// Eras: agrupam os álbuns (chaves de A) na tela inicial.
const ERAS = [
  { id: "pre",       nome: "Era pré-LaBrie",          info: "Com Charlie Dominici nos vocais",             albums: ["wdadu"] },
  { id: "moore",     nome: "Era Kevin Moore",         info: "Os dois álbuns com Kevin Moore nos teclados", albums: ["iw", "aw"] },
  { id: "sherinian", nome: "Era Derek Sherinian",     info: "Derek Sherinian nos teclados",                albums: ["fii"] },
  { id: "classica",  nome: "Era clássica",            info: "De Scenes from a Memory a Black Clouds",      albums: ["mp2", "sdit", "tot", "oct", "sc", "bcsl"] },
  { id: "mangini",   nome: "Era Mangini",             info: "Mike Mangini na bateria",                     albums: ["adtoe", "dt", "ast", "dot", "avftt"] },
  { id: "portnoy",   nome: "Era da volta do Portnoy", info: "Mike Portnoy de volta à banda",               albums: ["para"] },
];
