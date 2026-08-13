import { Link } from "react-router-dom";
import {
  ArrowRight,
  Camera,
  ChevronRight,
  MapPin,
  Sparkles
} from "lucide-react";

import Navbar from "../components/Navbar";
import heritageData from "../data/heritageData";
import kente from "../assets/kente.jpg";
import bharatanatyam from "../assets/bharatanatyam.jpg";
import nohTheatre from "../assets/noh-theatre.jpg";
import samba from "../assets/samba.jpg";

const heritageImages = {
  "Kente Textile": kente,
  "Bharatanatyam": bharatanatyam,
  "Noh Theatre": nohTheatre,
  "Samba": samba,
};

function Home() {

  return (
    <div className="app-container">

      <Navbar />

      <main className="home-page">

        {/* HERO */}

        <section className="hero">

          <div className="hero-content">

            <div className="eyebrow">
              <Sparkles size={15} />
              Explore living heritage
            </div>

            <h1>
              Discover the
              <br />
              stories behind
              <br />
              <span>our cultures.</span>
            </h1>

            <p>
              Explore traditions, discover hidden stories,
              learn from communities and help preserve
              heritage for the next generation.
            </p>

            <div className="hero-actions">

              <Link
                to="/scan"
                className="scan-button"
              >
                <Camera size={20} />
                Scan
              </Link>

              <Link
                to="/map"
                className="explore-button"
              >
                Explore Map
                <ArrowRight size={18} />
              </Link>

            </div>

          </div>

          <div className="hero-visual">

            <div className="hero-orbit orbit-one">
              🇬🇭
            </div>

            <div className="hero-orbit orbit-two">
              🇮🇳
            </div>

            <div className="hero-orbit orbit-three">
              🇯🇵
            </div>

            <div className="hero-center">
              🌍
            </div>

          </div>

        </section>


        {/* FEATURED */}

        <section className="home-section">

          <div className="section-header">

            <div>
              <span className="section-label">
                FEATURED
              </span>

              <h2>
                Discover something new
              </h2>
            </div>

            <Link to="/map">
              View all
              <ChevronRight size={17} />
            </Link>

          </div>


          <div className="heritage-grid">

            {heritageData.map((item) => (

              <Link
                key={item.id}
                to={`/heritage/${item.id}`}
                className="heritage-card"
              >

                <div className="heritage-card-image">

  <img
    src={item.image}
    alt={item.name}
  />

  <span className="country-badge">
    {item.countryCode}
  </span>

</div>

                <div className="heritage-card-content">

                  <span className="heritage-category">
                    {item.category}
                  </span>

                  <h3>
                    {item.name}
                  </h3>

                  <div className="heritage-location">
                    <MapPin size={14} />
                    {item.region}, {item.country}
                  </div>

                </div>

              </Link>

            ))}

          </div>

        </section>


        {/* HOW IT WORKS */}

        <section className="how-section">

          <div className="how-header">

            <span className="section-label">
              YOUR JOURNEY
            </span>

            <h2>
              Discover. Learn. Preserve.
            </h2>

          </div>


          <div className="journey-grid">

            <div className="journey-card">

              <span>01</span>

              <Camera size={28} />

              <h3>
                Discover
              </h3>

              <p>
                Scan something around you
                and let AI identify its
                heritage.
              </p>

            </div>


            <div className="journey-card">

              <span>02</span>

              <Sparkles size={28} />

              <h3>
                Learn
              </h3>

              <p>
                Ask AI questions, explore
                3D objects and play
                heritage quizzes.
              </p>

            </div>


            <div className="journey-card">

              <span>03</span>

              <MapPin size={28} />

              <h3>
                Preserve
              </h3>

              <p>
                Share your knowledge,
                photos and stories with
                the community.
              </p>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Home;