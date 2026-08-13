import { useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";

import {
  Bot,
  Send,
  Sparkles,
  MapPin,
  Brain,
  Play,
  User,
  ArrowRight,
} from "lucide-react";

import kente from "../assets/kente.jpg";
import bharatanatyam from "../assets/bharatanatyam.jpg";
import samba from "../assets/samba.jpg";


const heritageInfo = {
  kente: {
    name: "Kente",
    country: "Ghana",
    type: "Traditional Craft",
    image: kente,

    description:
      "Kente is a handwoven textile strongly associated with Ghanaian cultural identity. Its colours and patterns can communicate ideas about history, leadership, community and social values.",

    fact:
      "Some Kente patterns have specific names and meanings that have been passed down through generations.",

    questions: [
      "How is Kente made?",
      "What do Kente patterns mean?",
      "Is Kente still used today?",
    ],
  },

  bharatanatyam: {
    name: "Bharatanatyam",
    country: "Tamil Nadu, India",
    type: "Traditional Dance",
    image: bharatanatyam,

    description:
      "Bharatanatyam is one of India's major classical dance traditions. It combines rhythm, movement, facial expressions, hand gestures and storytelling.",

    fact:
      "A Bharatanatyam performer can communicate stories and emotions using carefully controlled hand gestures and facial expressions.",

    questions: [
      "Why is Bharatanatyam important?",
      "What do the hand gestures mean?",
      "How is Bharatanatyam performed?",
    ],
  },

  samba: {
    name: "Samba",
    country: "Brazil",
    type: "Living Tradition",
    image: samba,

    description:
      "Samba is a Brazilian cultural tradition involving music, rhythm, dance and community celebration. It is especially associated with Brazilian Carnival.",

    fact:
      "Samba represents much more than dance. It connects music, community, celebration and cultural identity.",

    questions: [
      "Where did Samba come from?",
      "Why is Samba important to Brazil?",
      "How is Samba celebrated today?",
    ],
  },
};


function detectHeritage(question) {
  const text = question.toLowerCase();

  if (
    text.includes("kente") ||
    text.includes("ghana") ||
    text.includes("woven") ||
    text.includes("textile")
  ) {
    return "kente";
  }

  if (
    text.includes("bharatanatyam") ||
    text.includes("bharata") ||
    text.includes("indian dance") ||
    text.includes("tamil")
  ) {
    return "bharatanatyam";
  }

  if (
    text.includes("samba") ||
    text.includes("brazil") ||
    text.includes("carnival")
  ) {
    return "samba";
  }

  return null;
}


function getAnswer(question, heritage) {
  const text = question.toLowerCase();

  if (heritage === "kente") {
    if (text.includes("how") && text.includes("made")) {
      return "Kente is traditionally woven by hand on narrow looms. Individual strips are woven and later joined together to create larger pieces of cloth.";
    }

    if (text.includes("pattern") || text.includes("meaning")) {
      return "Kente patterns and colours can represent ideas such as leadership, unity, history, prosperity and social values. Different patterns have different cultural meanings.";
    }

    if (text.includes("today") || text.includes("still")) {
      return "Yes. Kente continues to be worn during important ceremonies, celebrations and cultural events. It has also become recognised internationally as a symbol of Ghanaian heritage.";
    }

    return heritageInfo.kente.description;
  }


  if (heritage === "bharatanatyam") {
    if (text.includes("gesture") || text.includes("hand")) {
      return "Bharatanatyam uses mudras, or symbolic hand gestures, to communicate objects, actions, emotions and parts of a story.";
    }

    if (text.includes("perform")) {
      return "A performance combines rhythmic footwork, expressive facial movements, hand gestures, music and storytelling. The dancer works closely with musicians and singers.";
    }

    return heritageInfo.bharatanatyam.description;
  }


  if (heritage === "samba") {
    if (text.includes("where") || text.includes("origin")) {
      return "Samba developed in Brazil through the interaction of African, Indigenous and European cultural influences. It became especially important within Brazilian communities and later became closely associated with Carnival.";
    }

    if (text.includes("today") || text.includes("celebrat")) {
      return "Samba is still performed throughout Brazil today, from community gatherings and schools to major Carnival celebrations.";
    }

    return heritageInfo.samba.description;
  }


  return "I can help you explore heritage traditions, crafts, dances, places and cultural practices. Try asking me about Bharatanatyam, Kente or Samba.";
}


export default function AIChat() {

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text:
        "Hi! I'm your HeritageLens AI guide ✨ Ask me anything about cultures, traditions, crafts, dances or heritage places.",
    },
  ]);

  const [input, setInput] = useState("");

  const [selectedHeritage, setSelectedHeritage] = useState("kente");


  const askQuestion = (question) => {

    if (!question.trim()) return;


    const heritage = detectHeritage(question);

    const currentHeritage =
      heritage || selectedHeritage;


    setMessages((previous) => [
      ...previous,
      {
        sender: "user",
        text: question,
      },
    ]);


    setInput("");


    setTimeout(() => {

      setMessages((previous) => [
        ...previous,
        {
          sender: "ai",
          text: getAnswer(
            question,
            currentHeritage
          ),
        },
      ]);


      if (heritage) {
        setSelectedHeritage(heritage);
      }

    }, 500);
  };


  const handleSubmit = (event) => {

    event.preventDefault();

    askQuestion(input);

  };


  const current = heritageInfo[selectedHeritage];


  return (
    <>
      <Navbar />


      <main className="ai-guide-page">


        {/* HEADER */}

        <section className="ai-guide-header">

          <div className="ai-guide-title">

            <div className="ai-guide-icon">
              <Sparkles size={22} />
            </div>

            <div>

              <span>
                HERITAGELENS AI
              </span>

              <h1>
                AI Heritage Guide
              </h1>

              <p>
                Your personal guide to cultures,
                traditions and stories from around the world.
              </p>

            </div>

          </div>


          <div className="ai-online">

            <span />

            GUIDE ONLINE

          </div>

        </section>


        {/* MAIN */}

        <section className="ai-guide-layout">


          {/* CHAT */}

          <div className="ai-chat-box">


            {/* CHAT HEADER */}

            <div className="ai-chat-header">

              <div className="ai-bot-avatar">
                <Bot size={18} />
              </div>

              <div>

                <strong>
                  Heritage AI
                </strong>

                <small>
                  Cultural discovery assistant
                </small>

              </div>

              <span className="chat-online">
                ●
              </span>

            </div>


            {/* MESSAGES */}

            <div className="ai-messages">

              {messages.map((message, index) => (

                <div
                  key={index}
                  className={
                    message.sender === "ai"
                      ? "ai-message-row"
                      : "user-message-row"
                  }
                >

                  <div
                    className={
                      message.sender === "ai"
                        ? "message-avatar"
                        : "message-avatar user-avatar"
                    }
                  >

                    {message.sender === "ai"
                      ? <Bot size={13} />
                      : <User size={13} />
                    }

                  </div>


                  <div
                    className={
                      message.sender === "ai"
                        ? "ai-message-bubble"
                        : "user-message-bubble"
                    }
                  >

                    {message.sender === "ai" && (
                      <strong>
                        Heritage AI
                      </strong>
                    )}

                    <p>
                      {message.text}
                    </p>

                  </div>

                </div>

              ))}

            </div>


            {/* SUGGESTED QUESTIONS */}

            <div className="ai-suggestions">

              <span>
                TRY ASKING
              </span>


              <div>

                {current.questions.map(
                  (question) => (

                    <button
                      key={question}
                      onClick={() =>
                        askQuestion(question)
                      }
                    >
                      {question}
                    </button>

                  )
                )}

              </div>

            </div>


            {/* INPUT */}

            <form
              className="ai-input-area"
              onSubmit={handleSubmit}
            >

              <input
                value={input}
                onChange={(event) =>
                  setInput(event.target.value)
                }
                placeholder="Ask about heritage..."
              />

              <button type="submit">
                <Send size={16} />
              </button>

            </form>

          </div>


          {/* RIGHT SIDE */}

          <aside className="ai-guide-sidebar">


            {/* DISCOVERY CARD */}

            <div className="ai-discovery-card">

              <div className="ai-discovery-image">

                <img
                  src={current.image}
                  alt={current.name}
                />

                <span>
                  VERIFIED DISCOVERY
                </span>

              </div>


              <div className="ai-discovery-content">

                <small>
                  {current.type}
                </small>

                <h2>
                  {current.name}
                </h2>

                <div className="ai-location">

                  <MapPin size={12} />

                  {current.country}

                </div>


                <p>
                  {current.fact}
                </p>


                <div className="ai-actions">

                  <button>
                    <Play size={13} />
                    Watch
                  </button>


                  <Link to="/map">
                    <MapPin size={13} />
                    Map
                  </Link>


                  <Link to="/quiz">
                    <Brain size={13} />
                    Quiz
                  </Link>

                </div>

              </div>

            </div>


            {/* EXPLORE CARD */}

            <div className="ai-explore-card">

              <span>
                DISCOVER MORE
              </span>

              <h3>
                Your curiosity can lead
                anywhere.
              </h3>


              <Link to="/map">

                Explore heritage map

                <ArrowRight size={14} />

              </Link>


              <Link to="/scan">

                Scan something around you

                <ArrowRight size={14} />

              </Link>

            </div>


          </aside>

        </section>

      </main>
    </>
  );
}