import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

import {
  Trophy,
  CheckCircle,
  XCircle,
  ArrowRight,
  RotateCcw,
  MapPin,
  Sparkles,
} from "lucide-react";

import kente from "../assets/kente.jpg";
import bharatanatyam from "../assets/bharatanatyam.jpg";
import samba from "../assets/samba.jpg";
import machuPicchu from "../assets/machu-picchu.jpg";
import teaCeremony from "../assets/tea-ceremony.jpg";


const questions = [
  {
    heritage: "Kente",
    country: "Ghana",
    type: "Traditional Craft",
    image: kente,

    question:
      "Kente is traditionally associated with which country?",

    options: [
      "🇯🇵 Japan",
      "🇬🇭 Ghana",
      "🇧🇷 Brazil",
      "🇮🇳 India",
    ],

    answer: 1,

    explanation:
      "Kente is a handwoven textile strongly associated with Ghanaian cultural identity.",
  },

  {
    heritage: "Bharatanatyam",
    country: "India",
    type: "Traditional Dance",
    image: bharatanatyam,

    question:
      "Which Indian state is strongly associated with Bharatanatyam?",

    options: [
      "Tamil Nadu",
      "Punjab",
      "Assam",
      "Gujarat",
    ],

    answer: 0,

    explanation:
      "Bharatanatyam developed in Tamil Nadu and is one of India's major classical dance traditions.",
  },

  {
    heritage: "Samba",
    country: "Brazil",
    type: "Living Tradition",
    image: samba,

    question:
      "Samba is especially associated with which country?",

    options: [
      "Mexico",
      "Spain",
      "Brazil",
      "Peru",
    ],

    answer: 2,

    explanation:
      "Samba is a major Brazilian cultural tradition involving music, rhythm, dance and community celebration.",
  },

  {
    heritage: "Machu Picchu",
    country: "Peru",
    type: "World Heritage",
    image: machuPicchu,

    question:
      "Machu Picchu was built by which civilization?",

    options: [
      "Roman",
      "Inca",
      "Maya",
      "Egyptian",
    ],

    answer: 1,

    explanation:
      "Machu Picchu is an iconic archaeological site associated with the Inca civilization in the Andes.",
  },

  {
    heritage: "Tea Ceremony",
    country: "Japan",
    type: "Cultural Tradition",
    image: teaCeremony,

    question:
      "The traditional Japanese tea ceremony is known as what?",

    options: [
      "Chanoyu",
      "Kabuki",
      "Bon Odori",
      "Ikebana",
    ],

    answer: 0,

    explanation:
      "Chanoyu, also called the Japanese tea ceremony, is a cultural practice centered around preparing and serving tea.",
  },
];


export default function Quiz() {

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const [score, setScore] = useState(0);

  const [xp, setXp] = useState(0);

  const [finished, setFinished] = useState(false);


  const question = questions[currentQuestion];


  const handleAnswer = (index) => {

    if (selectedAnswer !== null) return;

    setSelectedAnswer(index);

    if (index === question.answer) {
      setScore((previous) => previous + 1);
      setXp((previous) => previous + 100);
    }
  };


  const nextQuestion = () => {

    if (currentQuestion === questions.length - 1) {

      setFinished(true);

      return;
    }

    setCurrentQuestion(
      (previous) => previous + 1
    );

    setSelectedAnswer(null);
  };


  const restartQuiz = () => {

    setCurrentQuestion(0);

    setSelectedAnswer(null);

    setScore(0);

    setXp(0);

    setFinished(false);
  };


  if (finished) {

    return (
      <>
        <Navbar />

        <main className="real-quiz-page">

          <section className="quiz-complete">

            <div className="quiz-complete-icon">
              <Trophy size={35} />
            </div>

            <span>
              HERITAGE CHALLENGE COMPLETE
            </span>

            <h1>
              You explored the world.
            </h1>

            <p>
              Your heritage knowledge journey
              continues.
            </p>


            <div className="quiz-final-stats">

              <div>
                <strong>
                  {score}/{questions.length}
                </strong>

                <span>
                  Correct answers
                </span>
              </div>


              <div>
                <strong>
                  +{xp}
                </strong>

                <span>
                  Heritage XP
                </span>
              </div>

            </div>


            <div className="quiz-final-message">

              {score === 5
                ? "🌍 Perfect! You're a true Heritage Explorer."
                : score >= 3
                ? "✨ Great job! Keep discovering cultures."
                : "🌱 Every question is a new opportunity to learn."
              }

            </div>


            <div className="quiz-final-actions">

              <button
                onClick={restartQuiz}
                className="quiz-restart"
              >
                <RotateCcw size={16} />
                Play again
              </button>


              <Link
                to="/map"
                className="quiz-map-link"
              >
                Explore the map
                <ArrowRight size={15} />
              </Link>

            </div>

          </section>

        </main>
      </>
    );
  }


  const progress =
    ((currentQuestion + 1) /
      questions.length) *
    100;


  return (
    <>
      <Navbar />


      <main className="real-quiz-page">


        {/* TOP */}

        <section className="quiz-topbar">

          <div className="quiz-heading">

            <div className="quiz-symbol">
              🎮
            </div>

            <div>

              <span>
                HERITAGELENS CHALLENGE
              </span>

              <h1>
                Heritage Quiz
              </h1>

            </div>

          </div>


          <div className="quiz-score">

            <Trophy size={15} />

            <span>
              {score} / {questions.length}
            </span>

          </div>

        </section>


        {/* PROGRESS */}

        <section className="quiz-progress-area">

          <div className="quiz-progress-info">

            <span>
              QUESTION {currentQuestion + 1} OF{" "}
              {questions.length}
            </span>

            <strong>
              {xp} XP
            </strong>

          </div>


          <div className="quiz-progress-track">

            <div
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

        </section>


        {/* QUESTION */}

        <section className="real-quiz-card">


          {/* IMAGE */}

          <div className="quiz-hero-image">

            <img
              src={question.image}
              alt={question.heritage}
            />


            <div className="quiz-image-overlay">

              <span>
                VERIFIED HERITAGE
              </span>

              <div>

                <strong>
                  {question.heritage}
                </strong>

                <small>
                  <MapPin size={11} />
                  {question.country}
                </small>

              </div>

            </div>

          </div>


          {/* QUESTION BODY */}

          <div className="quiz-question-body">

            <div className="quiz-type">
              {question.type}
            </div>


            <h2>
              {question.question}
            </h2>


            <div className="quiz-options">

              {question.options.map(
                (option, index) => {

                  let className =
                    "real-quiz-option";


                  if (
                    selectedAnswer !== null
                  ) {

                    if (
                      index === question.answer
                    ) {
                      className +=
                        " correct-answer";
                    }

                    else if (
                      index === selectedAnswer
                    ) {
                      className +=
                        " wrong-answer";
                    }

                  }


                  return (
                    <button
                      key={option}
                      className={className}
                      onClick={() =>
                        handleAnswer(index)
                      }
                    >

                      <span className="option-letter">
                        {String.fromCharCode(
                          65 + index
                        )}
                      </span>

                      <span>
                        {option}
                      </span>


                      {selectedAnswer !==
                        null &&
                        index ===
                          question.answer && (
                          <CheckCircle
                            size={18}
                          />
                        )}


                      {selectedAnswer !==
                        null &&
                        index ===
                          selectedAnswer &&
                        index !==
                          question.answer && (
                          <XCircle
                            size={18}
                          />
                        )}

                    </button>
                  );

                }
              )}

            </div>


            {/* FEEDBACK */}

            {selectedAnswer !== null && (

              <div
                className={
                  selectedAnswer ===
                  question.answer
                    ? "quiz-feedback correct"
                    : "quiz-feedback incorrect"
                }
              >

                {selectedAnswer ===
                question.answer ? (
                  <>
                    <CheckCircle size={20} />

                    <div>

                      <strong>
                        Correct! +100 XP
                      </strong>

                      <p>
                        {question.explanation}
                      </p>

                    </div>
                  </>
                ) : (
                  <>
                    <XCircle size={20} />

                    <div>

                      <strong>
                        Not quite!
                      </strong>

                      <p>
                        {question.explanation}
                      </p>

                    </div>
                  </>
                )}

              </div>

            )}


            {/* NEXT */}

            {selectedAnswer !== null && (

              <button
                className="next-question-button"
                onClick={nextQuestion}
              >

                {currentQuestion ===
                questions.length - 1
                  ? "See my results"
                  : "Next question"
                }

                <ArrowRight size={16} />

              </button>

            )}

          </div>

        </section>


        {/* BOTTOM INFO */}

        <section className="quiz-learning-tip">

          <Sparkles size={17} />

          <div>

            <strong>
              Every answer teaches a story.
            </strong>

            <p>
              HeritageLens turns cultural discovery
              into an interactive learning experience.
            </p>

          </div>

        </section>

      </main>
    </>
  );
}