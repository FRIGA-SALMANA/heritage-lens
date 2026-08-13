import Navbar from "../components/Navbar";

import {
  Globe2,
  MapPin,
  Flame,
  Trophy,
  ScanLine,
  ArrowRight,
  Lock,
  CheckCircle,
  Heart,
  Compass,
  Sparkles,
} from "lucide-react";

import bharatanatyam from "../assets/bharatanatyam.jpg";
import kente from "../assets/kente.jpg";
import samba from "../assets/samba.jpg";
import teaCeremony from "../assets/tea-ceremony.jpg";
import machuPicchu from "../assets/machu-picchu.jpg";
import tajMahal from "../assets/taj-mahal.jpg";


const discoveries = [
  {
    image: bharatanatyam,
    name: "Bharatanatyam",
    location: "Tamil Nadu, India",
    type: "Traditional Dance",
    xp: "+100 XP",
  },
  {
    image: kente,
    name: "Kente",
    location: "Kumasi, Ghana",
    type: "Traditional Craft",
    xp: "+100 XP",
  },
  {
    image: samba,
    name: "Samba",
    location: "Rio de Janeiro, Brazil",
    type: "Living Tradition",
    xp: "+100 XP",
  },
  {
    image: teaCeremony,
    name: "Tea Ceremony",
    location: "Kyoto, Japan",
    type: "Cultural Tradition",
    xp: "+100 XP",
  },
  {
    image: machuPicchu,
    name: "Machu Picchu",
    location: "Cusco, Peru",
    type: "World Heritage",
    xp: "+150 XP",
  },
  {
    image: tajMahal,
    name: "Taj Mahal",
    location: "Agra, India",
    type: "World Heritage",
    xp: "+150 XP",
  },
];


const countries = [
  {
    flag: "🇮🇳",
    name: "India",
    count: 5,
  },
  {
    flag: "🇬🇭",
    name: "Ghana",
    count: 2,
  },
  {
    flag: "🇧🇷",
    name: "Brazil",
    count: 1,
  },
  {
    flag: "🇯🇵",
    name: "Japan",
    count: 1,
  },
  {
    flag: "🇵🇪",
    name: "Peru",
    count: 1,
  },
];


const badges = [
  {
    icon: "🌱",
    title: "First Discovery",
    description: "Made your first heritage discovery",
  },
  {
    icon: "🌍",
    title: "World Explorer",
    description: "Discovered heritage from 5 countries",
  },
  {
    icon: "📷",
    title: "Heritage Hunter",
    description: "Completed 10 heritage scans",
  },
  {
    icon: "🤝",
    title: "Community Builder",
    description: "Made your first contribution",
  },
];


export default function Passport() {

  return (
    <>
      <Navbar />

      <main className="journey-page">


        {/* ======================================
            HERO
        ====================================== */}

        <section className="journey-hero">

          <div className="journey-hero-left">

            <div className="journey-eyebrow">
              <Sparkles size={13} />
              YOUR HERITAGE JOURNEY
            </div>

            <h1>
              Explore the world.
              <br />
              <span>Carry its stories.</span>
            </h1>

            <p>
              Your personal record of the cultures,
              traditions and places you've discovered.
            </p>

          </div>


          <div className="journey-profile">

            <div className="journey-avatar">
              FR
            </div>

            <div>

              <strong>
                Friga
              </strong>

              <span>
                Culture Seeker · Level 07
              </span>

            </div>

          </div>

        </section>



        {/* ======================================
            MAIN STATS
        ====================================== */}

        <section className="journey-stats">

          <div className="journey-stat-main">

            <div className="level-circle">
              07
            </div>

            <div className="level-info">

              <span>
                CURRENT LEVEL
              </span>

              <h3>
                Culture Seeker
              </h3>

              <div className="xp-track">
                <div className="xp-fill" />
              </div>

              <small>
                1,840 / 2,000 XP
              </small>

            </div>

          </div>


          <div className="journey-stat">

            <Flame />

            <strong>
              12
            </strong>

            <span>
              Day streak
            </span>

          </div>


          <div className="journey-stat">

            <Globe2 />

            <strong>
              08
            </strong>

            <span>
              Countries
            </span>

          </div>


          <div className="journey-stat">

            <ScanLine />

            <strong>
              24
            </strong>

            <span>
              Discoveries
            </span>

          </div>


          <div className="journey-stat">

            <Trophy />

            <strong>
              05
            </strong>

            <span>
              Badges
            </span>

          </div>

        </section>



        {/* ======================================
            WORLD JOURNEY
        ====================================== */}

        <section className="journey-world">

          <div className="journey-section-header">

            <div>

              <span>
                YOUR WORLD
              </span>

              <h2>
                Places you've explored
              </h2>

            </div>

            <strong>
              8 countries
            </strong>

          </div>


          <div className="journey-world-card">

            <div className="world-decoration">
              <Globe2 size={130} />
            </div>


            <div className="country-route">

              {countries.map((country, index) => (

                <div
                  className="country-node"
                  key={country.name}
                >

                  <div className="country-line">

                    {index !== countries.length - 1 && (
                      <span />
                    )}

                  </div>

                  <div className="country-circle">

                    {country.flag}

                  </div>

                  <strong>
                    {country.name}
                  </strong>

                  <small>
                    {country.count} discoveries
                  </small>

                </div>

              ))}


              <div className="country-node locked-country">

                <div className="country-circle">

                  <Lock size={16} />

                </div>

                <strong>
                  ?
                </strong>

                <small>
                  Next country
                </small>

              </div>

            </div>


            <div className="world-bottom">

              <Compass size={17} />

              <span>
                Keep exploring to unlock more of the world.
              </span>

              <button>
                Explore map
                <ArrowRight size={14} />
              </button>

            </div>

          </div>

        </section>



        {/* ======================================
            RECENT DISCOVERIES
        ====================================== */}

        <section className="journey-section">

          <div className="journey-section-header">

            <div>

              <span>
                YOUR COLLECTION
              </span>

              <h2>
                Recent discoveries
              </h2>

            </div>

            <button className="text-button">
              View all
              <ArrowRight size={14} />
            </button>

          </div>


          <div className="journey-discoveries">

            {discoveries.map((item) => (

              <article
                className="journey-discovery"
                key={item.name}
              >

                <div className="journey-image">

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <span>
                    VERIFIED
                  </span>

                </div>


                <div className="journey-discovery-info">

                  <small>
                    {item.type}
                  </small>

                  <h3>
                    {item.name}
                  </h3>

                  <p>

                    <MapPin size={12} />

                    {item.location}

                  </p>

                  <strong>
                    {item.xp}
                  </strong>

                </div>

              </article>

            ))}

          </div>

        </section>



        {/* ======================================
            ACHIEVEMENTS
        ====================================== */}

        <section className="journey-section">

          <div className="journey-section-header">

            <div>

              <span>
                YOUR ACHIEVEMENTS
              </span>

              <h2>
                Explorer badges
              </h2>

            </div>

            <span>
              5 / 12 unlocked
            </span>

          </div>


          <div className="journey-badges">

            {badges.map((badge) => (

              <div
                className="journey-badge"
                key={badge.title}
              >

                <div className="badge-icon">
                  {badge.icon}
                </div>

                <div>

                  <strong>
                    {badge.title}
                  </strong>

                  <p>
                    {badge.description}
                  </p>

                  <small>
                    <CheckCircle size={11} />
                    Unlocked
                  </small>

                </div>

              </div>

            ))}


            <div className="journey-badge locked-badge">

              <div className="badge-icon">
                <Lock size={18} />
              </div>

              <div>

                <strong>
                  Global Guardian
                </strong>

                <p>
                  Discover heritage from 20 countries
                </p>

                <small>
                  🔒 Locked
                </small>

              </div>

            </div>

          </div>

        </section>



        {/* ======================================
            IMPACT
        ====================================== */}

        <section className="impact-section">

          <div className="impact-header">

            <div className="impact-symbol">
              🌱
            </div>

            <div>

              <span>
                YOUR HERITAGE IMPACT
              </span>

              <h2>
                You're helping culture stay alive.
              </h2>

              <p>
                Every discovery and contribution helps
                more people connect with heritage.
              </p>

            </div>

          </div>


          <div className="impact-stats">

            <div>

              <strong>
                03
              </strong>

              <span>
                Heritage stories
              </span>

            </div>

            <div>

              <strong>
                05
              </strong>

              <span>
                Community contributions
              </span>

            </div>

            <div>

              <strong>
                12
              </strong>

              <span>
                People reached
              </span>

            </div>

          </div>

        </section>



        {/* ======================================
            NEXT DISCOVERY
        ====================================== */}

        <section className="next-discovery">

          <div className="next-icon">
            🧭
          </div>

          <div className="next-content">

            <span>
              YOUR NEXT ADVENTURE
            </span>

            <h2>
              Explore Africa
            </h2>

            <p>
              Discover one more African heritage tradition
              and unlock the <strong>African Heritage Explorer</strong>
              badge.
            </p>

          </div>

          <button>
            Start exploring
            <ArrowRight size={15} />
          </button>

        </section>



        {/* ======================================
            FOOTER
        ====================================== */}

        <footer className="journey-footer">

          <Heart size={15} />

          <span>
            Every discovery adds a piece to your heritage journey.
          </span>

          <Globe2 size={15} />

        </footer>

      </main>
    </>
  );
}