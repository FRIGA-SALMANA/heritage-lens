import kente from "../assets/kente.jpg";
import bharatanatyam from "../assets/bharatanatyam.jpg";
import nohTheatre from "../assets/noh-theatre.jpg";
import samba from "../assets/samba.jpg";

const heritageData = [
  {
    id: 1,
    name: "Kente Textile",
    country: "Ghana",
    countryCode: "🇬🇭",
    region: "Kumasi",
    category: "Traditional Craft",
    year: "Centuries-old tradition",
    emoji: "🧵",

    description:
      "Kente is a handwoven textile associated with Ghanaian communities. Its patterns and colors can communicate cultural identity, history and important social ideas.",

    fact: "Kente is more than clothing. Different patterns and colors can carry cultural meanings and are often connected with important occasions.",

    image: kente,

    aiQuestions: [
      "Why is Kente important?",
      "How is Kente made?",
      "What do Kente patterns mean?",
      "Is Kente still used today?",
    ],

    quiz: [
      {
        question: "Kente is traditionally associated with which country?",
        options: ["Japan", "Ghana", "Brazil", "India"],
        answer: "Ghana",
      },

      {
        question: "Kente is best known as what?",
        options: [
          "A handwoven textile",
          "A musical instrument",
          "A building",
          "A type of food",
        ],
        answer: "A handwoven textile",
      },

      {
        question: "What can Kente patterns communicate?",
        options: [
          "Only decoration",
          "Cultural ideas and identity",
          "Weather forecasts",
          "Currency values",
        ],
        answer: "Cultural ideas and identity",
      },
    ],

    community: [
      {
        user: "AfricaExplorer",
        message:
          "Does anyone know what this particular Kente pattern represents?",
        likes: 12,
      },

      {
        user: "CultureKeeper",
        message:
          "This pattern has a traditional meaning connected with cultural identity.",
        likes: 8,
      },

      {
        user: "HeritageStudent",
        message:
          "I found an old photograph showing this pattern at a ceremony.",
        likes: 16,
      },
    ],
  },

  {
    id: 2,
    name: "Bharatanatyam",
    country: "India",
    countryCode: "🇮🇳",
    region: "Tamil Nadu",
    category: "Traditional Dance",
    year: "Ancient tradition",
    emoji: "🩰",

    description:
      "Bharatanatyam is a classical Indian dance form known for expressive movements, gestures, rhythm and storytelling.",

    fact: "Bharatanatyam uses facial expressions, hand gestures and body movements to communicate stories and ideas.",

    image: bharatanatyam,

    aiQuestions: [
      "Where did Bharatanatyam originate?",
      "What do the hand gestures mean?",
      "Why is facial expression important?",
      "Is Bharatanatyam still popular?",
    ],

    quiz: [
      {
        question: "Bharatanatyam originated in which country?",
        options: ["India", "Japan", "Ghana", "Brazil"],
        answer: "India",
      },

      {
        question: "What is an important part of Bharatanatyam?",
        options: ["Hand gestures", "Painting", "Pottery", "Calligraphy"],
        answer: "Hand gestures",
      },
    ],

    community: [
      {
        user: "DanceExplorer",
        message: "The hand gestures make the storytelling really interesting.",
        likes: 19,
      },

      {
        user: "TamilCulture",
        message:
          "Different gestures can represent people, objects and emotions.",
        likes: 14,
      },
    ],
  },

  {
    id: 3,
    name: "Noh Theatre",
    country: "Japan",
    countryCode: "🇯🇵",
    region: "Japan",
    category: "Performing Art",
    year: "14th century",
    emoji: "🎭",

    description:
      "Noh is a traditional Japanese theatrical form combining masks, music, movement and storytelling.",

    fact: "Noh performers use highly controlled movements and masks to communicate characters and emotions.",

    image: nohTheatre,

    aiQuestions: [
      "What is a Noh mask?",
      "How old is Noh theatre?",
      "Why are movements so slow?",
      "What instruments are used?",
    ],

    quiz: [
      {
        question: "Noh Theatre originated in which country?",
        options: ["Japan", "India", "Ghana", "Brazil"],
        answer: "Japan",
      },

      {
        question: "What is strongly associated with Noh?",
        options: ["Masks", "Graffiti", "Street racing", "Cooking"],
        answer: "Masks",
      },
    ],

    community: [
      {
        user: "JapanExplorer",
        message:
          "The masks are fascinating because tiny changes in angle can change their appearance.",
        likes: 21,
      },
    ],
  },

  {
    id: 4,
    name: "Samba",
    country: "Brazil",
    countryCode: "🇧🇷",
    region: "Rio de Janeiro",
    category: "Music & Dance",
    year: "20th century",
    emoji: "🥁",

    description:
      "Samba is a Brazilian musical and dance tradition deeply connected with community, celebration and cultural identity.",

    fact: "Samba developed through a mixture of cultural influences and became strongly associated with Brazilian community celebrations.",

    image: samba,

    aiQuestions: [
      "Where did Samba develop?",
      "What instruments are used?",
      "Why is Samba important in Brazil?",
      "How is Samba celebrated today?",
    ],

    quiz: [
      {
        question: "Samba is strongly associated with which country?",
        options: ["Brazil", "Japan", "Ghana", "India"],
        answer: "Brazil",
      },

      {
        question: "Samba combines which elements?",
        options: [
          "Music and dance",
          "Architecture and painting",
          "Cooking and writing",
          "Sculpture and pottery",
        ],
        answer: "Music and dance",
      },
    ],

    community: [
      {
        user: "BrazilCulture",
        message: "Samba is deeply connected with community celebrations.",
        likes: 25,
      },

      {
        user: "MusicExplorer",
        message:
          "The rhythm makes it very easy to understand why people gather around it.",
        likes: 18,
      },
    ],
  },
];

export default heritageData;
