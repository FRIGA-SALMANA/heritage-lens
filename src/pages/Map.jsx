import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import Navbar from "../components/Navbar";

import {
  MapPin,
  Search,
  Navigation,
  X,
  ArrowRight,
  Play,
  Heart,
  Brain,
  CheckCircle,
} from "lucide-react";

// REAL IMAGES
import bharatanatyam from "../assets/bharatanatyam.jpg";
import kente from "../assets/kente.jpg";
import samba from "../assets/samba.jpg";
import teaCeremony from "../assets/tea-ceremony.jpg";
import machuPicchu from "../assets/machu-picchu.jpg";
import tajMahal from "../assets/taj-mahal.jpg";


// Fix Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",

  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",

  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});


// ==========================================
// HERITAGE DATA
// ==========================================

const heritagePlaces = [
  {
    id: 1,
    name: "Bharatanatyam",
    country: "India",
    city: "Tamil Nadu",
    position: [11.1271, 78.6569],
    type: "Traditional Dance",

    image: bharatanatyam,

    description:
      "A classical Indian dance tradition combining expressive movement, music and storytelling.",

    facts: [
      "Uses precise rhythmic footwork",
      "Hand gestures communicate stories",
      "Facial expressions are an important part of performance",
    ],

    why:
      "Bharatanatyam carries generations of artistic knowledge through movement, music and storytelling.",

    lookFor:
      "Watch the dancer's hands, eyes, facial expressions and rhythmic footwork. Each movement can communicate meaning.",

    emoji: "💃",
  },

  {
    id: 2,
    name: "Kente",
    country: "Ghana",
    city: "Kumasi",
    position: [6.6885, -1.6244],
    type: "Traditional Craft",

    image: kente,

    description:
      "A richly patterned woven textile associated with Ghanaian cultural identity.",

    facts: [
      "Created through traditional weaving",
      "Patterns and colours can carry meaning",
      "Strongly connected with Ghanaian identity",
    ],

    why:
      "Kente demonstrates how craftsmanship can preserve history, identity and community knowledge.",

    lookFor:
      "Look closely at the repeating patterns, colours and geometric designs in the fabric.",

    emoji: "🧵",
  },

  {
    id: 3,
    name: "Samba",
    country: "Brazil",
    city: "Rio de Janeiro",
    position: [-22.9068, -43.1729],
    type: "Living Tradition",

    image: samba,

    description:
      "A Brazilian cultural tradition expressed through music, dance and community celebrations.",

    facts: [
      "Combines music and dance",
      "Strongly connected with community celebrations",
      "Rhythm is central to the tradition",
    ],

    why:
      "Samba shows how cultural traditions can remain alive by being practiced and celebrated by new generations.",

    lookFor:
      "Notice the rhythm, movement, instruments and the way groups interact during performances.",

    emoji: "💃",
  },

  {
    id: 4,
    name: "Tea Ceremony",
    country: "Japan",
    city: "Kyoto",
    position: [35.0116, 135.7681],
    type: "Cultural Tradition",

    image: teaCeremony,

    description:
      "A Japanese cultural practice centered around the preparation and serving of tea.",

    facts: [
      "Emphasizes careful preparation",
      "Every movement can have meaning",
      "Hospitality is an important element",
    ],

    why:
      "The tea ceremony preserves knowledge about hospitality, aesthetics and traditional Japanese practices.",

    lookFor:
      "Observe the deliberate movements, utensils, setting and interaction between host and guest.",

    emoji: "🍵",
  },

  {
    id: 5,
    name: "Machu Picchu",
    country: "Peru",
    city: "Cusco Region",
    position: [-13.1631, -72.545],
    type: "World Heritage",

    image: machuPicchu,

    description:
      "An iconic Inca archaeological site located high in the Andes.",

    facts: [
      "Built high in the Andes",
      "Associated with the Inca civilization",
      "Its stone construction remains remarkable",
    ],

    why:
      "Machu Picchu provides a window into the engineering, architecture and history of the Inca civilization.",

    lookFor:
      "Look at the stonework, terraces, mountain landscape and relationship between architecture and nature.",

    emoji: "🏔️",
  },

  {
    id: 6,
    name: "Taj Mahal",
    country: "India",
    city: "Agra",
    position: [27.1751, 78.0421],
    type: "World Heritage",

    image: tajMahal,

    description:
      "A monumental mausoleum and one of India's most recognized heritage sites.",

    facts: [
      "Famous for its white marble architecture",
      "Known for its symmetry",
      "Located on the banks of the Yamuna River",
    ],

    why:
      "The Taj Mahal represents extraordinary architectural craftsmanship and remains an important part of India's cultural heritage.",

    lookFor:
      "Notice the symmetry, domes, minarets, decorative details and reflections around the monument.",

    emoji: "🏛️",
  },
];


export default function HeritageMap() {

  const [selectedPlace, setSelectedPlace] = useState(null);

  const [search, setSearch] = useState("");

  const [showStory, setShowStory] = useState(false);


  // SEARCH
  const filteredPlaces = heritagePlaces.filter((place) =>
    `${place.name} ${place.country} ${place.city}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );


  // OPEN STORY
  const openStory = (place) => {
    setSelectedPlace(place);
    setShowStory(true);
  };


  return (
    <>
      <Navbar />

      <main className="heritage-map-page">

        {/* =================================
            HEADER
        ================================= */}

        <section className="map-header">

          <div>

            <span className="map-label">
              HERITAGE EXPLORER
            </span>

            <h1>
              Discover heritage around the world.
            </h1>

            <p>
              Explore traditions, places and cultural
              practices preserved across different regions.
            </p>

          </div>


          <div className="map-counter">

            <strong>
              {heritagePlaces.length}
            </strong>

            <span>
              discoveries on your map
            </span>

          </div>

        </section>


        {/* =================================
            MAP
        ================================= */}

        <section className="real-map-wrapper">

          {/* SEARCH */}

          <div className="map-search">

            <Search size={17} />

            <input
              type="text"
              placeholder="Search heritage..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>


          {/* LOCATION BUTTON */}

          <button className="location-button">

            <Navigation size={16} />

          </button>


          <MapContainer
            center={[15, 10]}
            zoom={2}
            minZoom={2}
            maxZoom={8}
            scrollWheelZoom={true}
            className="real-leaflet-map"
          >

            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />


            {/* MARKERS */}

            {filteredPlaces.map((place) => (

              <Marker
                key={place.id}
                position={place.position}
                eventHandlers={{
                  click: () => {
                    setSelectedPlace(place);
                    setShowStory(false);
                  },
                }}
              >

                <Popup>

                  <div className="map-popup">

                    <div className="popup-icon">
                      {place.emoji}
                    </div>

                    <strong>
                      {place.name}
                    </strong>

                    <span>
                      {place.city}, {place.country}
                    </span>

                    <small>
                      {place.type}
                    </small>

                  </div>

                </Popup>

              </Marker>

            ))}

          </MapContainer>


          {/* MAP LEGEND */}

          <div className="map-legend">

            <div>

              <span className="legend-dot" />

              Heritage discovery

            </div>

            <div>

              <MapPin size={13} />

              {filteredPlaces.length} locations

            </div>

          </div>

        </section>


        {/* =================================
            SELECTED HERITAGE
        ================================= */}

        {selectedPlace && !showStory && (

          <section className="selected-heritage">

            <button
              className="close-map-card"
              onClick={() =>
                setSelectedPlace(null)
              }
            >

              <X size={16} />

            </button>


            {/* IMAGE */}

            <img
              src={selectedPlace.image}
              alt={selectedPlace.name}
              className="selected-heritage-image"
            />


            <div className="selected-content">

              <span>
                {selectedPlace.type}
              </span>

              <h2>
                {selectedPlace.name}
              </h2>

              <p className="selected-location">

                <MapPin size={14} />

                {selectedPlace.city},{" "}
                {selectedPlace.country}

              </p>

              <p>
                {selectedPlace.description}
              </p>

            </div>


            <button
              className="explore-button"
              onClick={() =>
                openStory(selectedPlace)
              }
            >

              Explore story

              <ArrowRight size={15} />

            </button>

          </section>

        )}


        {/* =================================
            HERITAGE STORY MODAL
        ================================= */}

        {showStory && selectedPlace && (

          <div className="heritage-modal-overlay">

            <div className="heritage-story-modal">

              {/* CLOSE */}

              <button
                className="story-close"
                onClick={() =>
                  setShowStory(false)
                }
              >

                <X size={18} />

              </button>


              {/* HERO IMAGE / VIDEO AREA */}

              <div className="story-video">

                <img
                  src={selectedPlace.image}
                  alt={selectedPlace.name}
                />

                <div className="story-video-overlay">

                  <button className="story-play-button">

                    <Play
                      size={25}
                      fill="currentColor"
                    />

                  </button>

                  <span>
                    HERITAGE STORY
                  </span>

                  <small>
                    Watch & discover
                  </small>

                </div>

              </div>


              {/* STORY CONTENT */}

              <div className="story-content">

                <span className="story-category">
                  {selectedPlace.type}
                </span>


                <h2>
                  {selectedPlace.name}
                </h2>


                <p className="story-location">

                  <MapPin size={14} />

                  {selectedPlace.city},{" "}
                  {selectedPlace.country}

                </p>


                <p className="story-introduction">
                  {selectedPlace.description}
                </p>


                {/* DID YOU KNOW */}

                <div className="story-section">

                  <h3>
                    ✨ Did you know?
                  </h3>

                  <p>
                    {selectedPlace.why}
                  </p>

                </div>


                {/* QUICK FACTS */}

                <div className="story-section">

                  <h3>
                    🔎 Quick facts
                  </h3>


                  <div className="story-facts">

                    {selectedPlace.facts.map(
                      (fact, index) => (

                        <div key={index}>

                          <strong>
                            {index + 1}
                          </strong>

                          <span>
                            {fact}
                          </span>

                        </div>

                      )
                    )}

                  </div>

                </div>


                {/* LOOK FOR */}

                <div className="story-section">

                  <h3>
                    👀 Look for these
                  </h3>

                  <p>
                    {selectedPlace.lookFor}
                  </p>

                </div>


                {/* AI + QUIZ */}

                <div className="story-actions">

                  <button className="story-ai-button">

                    <Brain size={14} />

                    Ask AI

                  </button>


                  <button className="story-quiz-button">

                    🧩 Take quiz

                  </button>


                  <button className="story-save-button">

                    <Heart size={14} />

                    Save to Passport

                  </button>

                </div>


                {/* VERIFIED */}

                <div className="story-verified">

                  <CheckCircle size={14} />

                  Information verified for this heritage entry

                </div>

              </div>

            </div>

          </div>

        )}


        {/* =================================
            FEATURED HERITAGE
        ================================= */}

        <section className="map-discoveries">

          <div className="map-section-heading">

            <div>

              <span>
                ON YOUR MAP
              </span>

              <h2>
                Featured heritage
              </h2>

            </div>


            <span>
              {filteredPlaces.length} results
            </span>

          </div>


          <div className="map-place-grid">

            {filteredPlaces.map((place) => (

              <article
                className="map-place-card"
                key={place.id}
                onClick={() => {
                  setSelectedPlace(place);
                  setShowStory(false);
                }}
              >

                <div className="map-place-image">

                  <img
                    src={place.image}
                    alt={place.name}
                  />

                  <small>
                    VERIFIED
                  </small>

                </div>


                <div className="map-place-content">

                  <span>
                    {place.type}
                  </span>

                  <h3>
                    {place.name}
                  </h3>

                  <p>

                    <MapPin size={12} />

                    {place.city}, {place.country}

                  </p>

                </div>

              </article>

            ))}

          </div>

        </section>

      </main>
    </>
  );
}