import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Bot,
  Camera,
  ChevronRight,
  Heart,
  MessageCircle,
  Play,
  Rotate3D,
  Send,
  Upload,
  Video,
  Volume2,
} from "lucide-react";

import Navbar from "../components/Navbar";
import heritageData from "../data/heritageData";

function HeritageDetail() {
  const { id } = useParams();

  const heritage =
    heritageData.find((item) => item.id === Number(id)) ||
    heritageData[0];

  return (
    <div className="app-container">
      <Navbar />

      <main className="page">

        {/* BACK */}
        <Link to="/" className="back-link">
          <ArrowLeft size={18} />
          Back to Discover
        </Link>

        {/* HERO */}
        <section className="heritage-hero">

          <div className="heritage-visual">
            <div className="large-heritage-icon">
              {heritage.emoji}
            </div>

            <div className="visual-label">
              <Rotate3D size={17} />
              Interactive 3D Experience
            </div>

            <button className="rotate-button">
              <Rotate3D size={18} />
              Explore in 3D
            </button>
          </div>

          <div className="heritage-info">

            <span className="category">
              {heritage.category}
            </span>

            <h1>{heritage.name}</h1>

            <div className="country">
              {heritage.countryCode} {heritage.country}
            </div>

            <p className="large-description">
              {heritage.description}
            </p>

            <div className="heritage-actions">

              <Link
                to={`/ask/${heritage.id}`}
                className="primary-btn"
              >
                <Bot size={19} />
                Ask Heritage AI
              </Link>

              <Link
                to={`/quiz/${heritage.id}`}
                className="secondary-btn"
              >
                🎮 Quiz Me
              </Link>

            </div>

          </div>

        </section>

        {/* QUICK FACTS */}
        <section className="detail-section">

          <div className="section-heading">
            <div>
              <div className="small-label">
                HERITAGE DETAILS
              </div>

              <h2>Why does it matter?</h2>
            </div>
          </div>

          <div className="facts-grid">

            <div className="fact-card">
              <span>📍 REGION</span>
              <strong>{heritage.region}</strong>
            </div>

            <div className="fact-card">
              <span>📅 ORIGIN</span>
              <strong>{heritage.year}</strong>
            </div>

            <div className="fact-card">
              <span>🏷️ CATEGORY</span>
              <strong>{heritage.category}</strong>
            </div>

          </div>

          <div className="did-you-know">
            <span>✨ DID YOU KNOW?</span>

            <p>{heritage.fact}</p>
          </div>

        </section>

        {/* THEN NOW */}
        <section className="detail-section">

          <div className="section-heading">
            <div>
              <div className="small-label">
                HERITAGE TIMELINE
              </div>

              <h2>Then → Now</h2>
            </div>
          </div>

          <div className="timeline-card">

            <div className="timeline-item">
              <div className="timeline-image">
                🏺
              </div>

              <span>THEN</span>

              <h3>Traditional Heritage</h3>

              <p>
                How the tradition was practiced
                historically.
              </p>
            </div>

            <div className="timeline-arrow">
              →
            </div>

            <div className="timeline-item">
              <div className="timeline-image">
                🌍
              </div>

              <span>NOW</span>

              <h3>Living Heritage</h3>

              <p>
                How communities continue to
                practice and reinterpret it today.
              </p>
            </div>

          </div>

        </section>

        {/* 3D EXPERIENCE */}
        <section className="detail-section">

          <div className="section-heading">
            <div>
              <div className="small-label">
                IMMERSIVE EXPERIENCE
              </div>

              <h2>Explore in 3D</h2>
            </div>
          </div>

          <div className="three-d-container">

            <div className="three-d-object">

              <div className="three-d-glow">
                {heritage.emoji}
              </div>

              <div className="three-d-controls">

                <button>
                  −
                </button>

                <span>
                  360°
                </span>

                <button>
                  +
                </button>

              </div>

            </div>

            <div className="three-d-info">

              <Rotate3D size={30} />

              <h3>Interactive Heritage Object</h3>

              <p>
                Rotate and explore the object to
                discover details that aren't visible
                in a normal photograph.
              </p>

              <button className="primary-btn">
                Start 3D Experience
              </button>

            </div>

          </div>

        </section>

        {/* AI */}
        <section className="ai-section">

          <div className="ai-icon">
            <Bot size={30} />
          </div>

          <div>
            <span className="small-label">
              HERITAGE AI
            </span>

            <h2>Have a question?</h2>

            <p>
              Ask anything about this tradition,
              its history or its cultural meaning.
            </p>

            <Link
              to={`/ask/${heritage.id}`}
              className="primary-btn"
            >
              Ask Heritage AI
              <ChevronRight size={18} />
            </Link>
          </div>

        </section>

        {/* COMMUNITY CHAT */}
        <section className="detail-section">

          <div className="section-heading">

            <div>
              <div className="small-label">
                COMMUNITY
              </div>

              <h2>Talk to people</h2>
            </div>

            <span className="community-count">
              👥 28 people
            </span>

          </div>

          <div className="community-chat">

            <div className="chat-messages">

              <div className="chat-message">
                <div className="avatar">A</div>

                <div>
                  <strong>@AfricaExplorer</strong>

                  <p>
                    Does anyone know what this
                    particular pattern represents?
                  </p>

                  <small>
                    ❤️ 12 · Reply
                  </small>
                </div>
              </div>

              <div className="chat-message">
                <div className="avatar">M</div>

                <div>
                  <strong>@CultureKeeper</strong>

                  <p>
                    This pattern is traditionally
                    connected with an important
                    cultural idea.
                  </p>

                  <small>
                    ❤️ 8 · Reply
                  </small>
                </div>
              </div>

              <div className="chat-message">
                <div className="avatar">S</div>

                <div>
                  <strong>@HeritageStudent</strong>

                  <p>
                    I found an old photograph of
                    this being used at a ceremony.
                  </p>

                  <small>
                    ❤️ 16 · Reply
                  </small>
                </div>
              </div>

            </div>

            <div className="chat-input">

              <input
                placeholder="Share something with the community..."
              />

              <button>
                <Send size={18} />
              </button>

            </div>

          </div>

        </section>

        {/* ADD KNOWLEDGE */}
        <section className="detail-section">

          <div className="contribute-card">

            <div className="contribute-icon">
              <Upload size={28} />
            </div>

            <div>

              <span className="small-label">
                HELP PRESERVE IT
              </span>

              <h2>Do you know something we don't?</h2>

              <p>
                Add photographs, videos, local names,
                stories or other information to help
                complete this heritage record.
              </p>

            </div>

          </div>

          <div className="upload-options">

            <button className="upload-option">
              <Camera size={25} />
              <strong>Add Photos</strong>
              <span>Upload images</span>
            </button>

            <button className="upload-option">
              <Video size={25} />
              <strong>Add Videos</strong>
              <span>Share recordings</span>
            </button>

            <button className="upload-option">
              <Volume2 size={25} />
              <strong>Add Audio</strong>
              <span>Share pronunciation</span>
            </button>

            <button className="upload-option">
              <MessageCircle size={25} />
              <strong>Add Details</strong>
              <span>Share knowledge</span>
            </button>

          </div>

          <div className="contribution-form">

            <label>
              Local name
            </label>

            <input
              placeholder="What is it called locally?"
            />

            <label>
              What do you know about it?
            </label>

            <textarea
              placeholder="Share its meaning, history, use or anything else you know..."
              rows="5"
            />

            <label>
              Add media
            </label>

            <div className="media-upload">

              <Camera size={22} />

              <span>
                Drag photos/videos here
                or click to upload
              </span>

            </div>

            <button className="primary-btn">
              Submit Contribution
            </button>

          </div>

        </section>

        {/* VERIFICATION */}
        <section className="verification-card">

          <div>
            <span className="small-label">
              TRUST & VERIFICATION
            </span>

            <h2>
              Your contribution helps
              preserve living heritage.
            </h2>

            <p>
              AI checks submitted information
              against available heritage sources.
              Community members can then help
              verify and improve it.
            </p>
          </div>

          <div className="verification-flow">

            <div>
              📸
              <span>Submitted</span>
            </div>

            <ChevronRight />

            <div>
              🤖
              <span>AI Checked</span>
            </div>

            <ChevronRight />

            <div>
              👥
              <span>Community</span>
            </div>

            <ChevronRight />

            <div>
              ✅
              <span>Verified</span>
            </div>

          </div>

        </section>

      </main>
    </div>
  );
}

export default HeritageDetail;