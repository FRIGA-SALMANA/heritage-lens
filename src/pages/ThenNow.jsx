import { useState } from "react";
import Navbar from "../components/Navbar";

import {
  ArrowLeftRight,
  Clock3,
  MapPin
} from "lucide-react";

import machuNow from "../assets/machu-picchu.jpg";
import machuThen from "../assets/machu-picchu-old.jpg";

import teaNow from "../assets/tea-ceremony.jpg";
import teaThen from "../assets/tea-old.jpg";

import tajNow from "../assets/taj-mahal.jpg";
import tajThen from "../assets/tajmahal-then.jpg";

import kenteNow from "../assets/kente.jpg";
import kenteThen from "../assets/kante-old.jpg";


function ThenNow() {

  const [selected, setSelected] = useState("machu");

  const heritage = {

    machu: {
      name: "Machu Picchu",
      location: "Cusco Region, Peru",
      then: machuThen,
      now: machuNow,
      historical: [
        { year: "1450", text: "Built by the Inca Emperor Pachacuti as a royal estate and religious site." },
        { year: "1572", text: "Abandoned following the Spanish conquest, hidden by the surrounding jungle for centuries." },
        { year: "1911", text: "Rediscovered by American historian Hiram Bingham, bringing it to global attention." }
      ],
      modernNews: [
        { date: "2024", text: "UNESCO reaffirmed its World Heritage status while raising concerns over visitor numbers." },
        { date: "2023", text: "Daily visitor caps were introduced to help preserve the site's structural integrity." },
        { date: "2022", text: "New eco-friendly walking trails opened to reduce erosion on the original Inca paths." }
      ]
    },

    tea: {
      name: "Japanese Tea Ceremony",
      location: "Japan",
      then: teaThen,
      now: teaNow,
      historical: [
        { year: "9th century", text: "Tea was introduced to Japan from China, initially used in Buddhist rituals." },
        { year: "16th century", text: "Sen no Rikyū formalized the principles of wabi-sabi that still guide the ceremony today." },
        { year: "Edo period", text: "The practice spread beyond nobility to merchants and samurai households." }
      ],
      modernNews: [
        { date: "2024", text: "Tea ceremony schools report rising interest from international students post-pandemic." },
        { date: "2023", text: "Kyoto tea houses partnered with local schools to teach the tradition to younger generations." },
        { date: "2022", text: "Virtual tea ceremony experiences launched to reach a global audience online." }
      ]
    },

    taj: {
      name: "Taj Mahal",
      location: "Agra, India",
      then: tajThen,
      now: tajNow,
      historical: [
        { year: "1632", text: "Commissioned by Emperor Shah Jahan in memory of his wife, Mumtaz Mahal." },
        { year: "1653", text: "Construction completed after employing over 20,000 artisans and craftsmen." },
        { year: "1983", text: "Declared a UNESCO World Heritage Site, recognized as a masterpiece of Mughal architecture." }
      ],
      modernNews: [
        { date: "2024", text: "Restoration work continued to address discoloration caused by air pollution." },
        { date: "2023", text: "New ticketing systems were introduced to manage the growing number of annual visitors." },
        { date: "2022", text: "Night viewing hours were expanded, allowing visitors to see the monument under moonlight." }
      ]
    },

    kente: {
      name: "Kente Textile",
      location: "Kumasi, Ghana",
      then: kenteThen,
      now: kenteNow,
      historical: [
        { year: "17th century", text: "Originated with the Ashanti people, woven exclusively for royalty and special occasions." },
        { year: "18th–19th century", text: "Each pattern and color combination developed symbolic meanings tied to proverbs and status." },
        { year: "1957", text: "Gained international recognition after Ghana's independence, worn by leaders on the world stage." }
      ],
      modernNews: [
        { date: "2024", text: "Kente weaving cooperatives in Bonwire expanded training programs for young weavers." },
        { date: "2023", text: "Designers showcased modern Kente-inspired fashion at international fashion weeks." },
        { date: "2022", text: "Efforts grew to protect Kente as a certified cultural product to prevent counterfeit imports." }
      ]
    }

  };

  const current = heritage[selected];


  const selectHeritage = (id) => {
    setSelected(id);
  };


  return (
    <div className="then-now-page">

      <Navbar />


      {/* =====================================
          PAGE HEADER
      ===================================== */}

      <header className="then-now-header">

        <div className="then-now-header-text">

          <span className="then-now-eyebrow">
            THEN → NOW
          </span>

          <h1>
            See heritage<br />
            through time.
          </h1>

          <p>
            Compare historical photographs with
            how heritage looks today.
          </p>

        </div>

        <div className="then-now-header-icon">
          <Clock3 size={25} />
        </div>

      </header>


      {/* =====================================
          HERITAGE SELECTION
      ===================================== */}

      <section className="heritage-selector">

        <div className="selector-heading">

          <div>
            <span>EXPLORE HERITAGE</span>

            <p>
              Choose a place or tradition to compare.
            </p>
          </div>

        </div>


        <div className="then-now-options">


          {/* MACHU PICCHU */}

          <button
            className={
              selected === "machu"
                ? "heritage-option active"
                : "heritage-option"
            }
            onClick={() => selectHeritage("machu")}
          >

            <div className="option-image">

              <img
                src={machuNow}
                alt="Machu Picchu"
              />

            </div>

            <div className="option-info">

              <strong>
                Machu Picchu
              </strong>

              <span>
                Peru
              </span>

            </div>

          </button>


          {/* TEA CEREMONY */}

          <button
            className={
              selected === "tea"
                ? "heritage-option active"
                : "heritage-option"
            }
            onClick={() => selectHeritage("tea")}
          >

            <div className="option-image">

              <img
                src={teaNow}
                alt="Japanese Tea Ceremony"
              />

            </div>

            <div className="option-info">

              <strong>
                Tea Ceremony
              </strong>

              <span>
                Japan
              </span>

            </div>

          </button>


          {/* TAJ MAHAL */}

          <button
            className={
              selected === "taj"
                ? "heritage-option active"
                : "heritage-option"
            }
            onClick={() => selectHeritage("taj")}
          >

            <div className="option-image">

              <img
                src={tajNow}
                alt="Taj Mahal"
              />

            </div>

            <div className="option-info">

              <strong>
                Taj Mahal
              </strong>

              <span>
                India
              </span>

            </div>

          </button>


          {/* KENTE */}

          <button
            className={
              selected === "kente"
                ? "heritage-option active"
                : "heritage-option"
            }
            onClick={() => selectHeritage("kente")}
          >

            <div className="option-image">

              <img
                src={kenteNow}
                alt="Kente Textile"
              />

            </div>

            <div className="option-info">

              <strong>
                Kente Textile
              </strong>

              <span>
                Ghana
              </span>

            </div>

          </button>

        </div>

      </section>


      {/* =====================================
          MAIN COMPARISON
      ===================================== */}

      <main className="comparison-card">


        {/* COMPARISON HEADER */}

        <div className="comparison-header">

          <div>

            <span className="comparison-eyebrow">
              HISTORICAL COMPARISON
            </span>

            <h2>
              {current.name}
            </h2>

            <p className="comparison-location">

              <MapPin size={15} />

              {current.location}

            </p>

          </div>

        </div>


        {/* =====================================
            IMAGE COMPARISON
        ===================================== */}

        <div className="comparison-view">

          <div className="comparison-half">
            <img
              src={current.then}
              alt={`${current.name} historical`}
              className="comparison-image"
            />
          </div>

          <div className="comparison-half">
            <img
              src={current.now}
              alt={`${current.name} today`}
              className="comparison-image"
            />
          </div>

          {/* THEN LABEL */}
          <div className="compare-label then-label">
            THEN
          </div>

          {/* NOW LABEL */}
          <div className="compare-label now-label">
            NOW
          </div>

        </div>


        {/* INSTRUCTION */}

        <div className="comparison-footer">

          <ArrowLeftRight size={15} />

          <span>
            Historical view on the left, present day on the right
          </span>

        </div>

      </main>


      {/* =====================================
          HISTORICAL & MODERN NEWS
      ===================================== */}

      <section className="heritage-news-section">

        <div className="news-header">
          <span className="news-eyebrow">DEEPER CONTEXT</span>
          <h2>History &amp; recent updates</h2>
        </div>

        <div className="news-columns">

          <div className="news-column">
            <h3>Historical Timeline</h3>

            {current.historical.map((item, index) => (
              <div className="news-item" key={index}>
                <span className="news-item-year">{item.year}</span>
                <p>{item.text}</p>
              </div>
            ))}
          </div>

          <div className="news-column">
            <h3>Modern News</h3>

            {current.modernNews.map((item, index) => (
              <div className="news-item" key={index}>
                <span className="news-item-year">{item.date}</span>
                <p>{item.text}</p>
              </div>
            ))}
          </div>

        </div>

      </section>

    </div>
  );
}


export default ThenNow;