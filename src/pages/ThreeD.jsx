import { useState } from "react";
import Navbar from "../components/Navbar";
import {
  Canvas,
  useFrame
} from "@react-three/fiber";

import {
  OrbitControls,
  Environment,
  Center,
  useGLTF
} from "@react-three/drei";

import {
  Rotate3D,
  Maximize2,
  Info,
  MapPin,
  X
} from "lucide-react";

import kente from "../assets/kente.jpg";
import bharatanatyam from "../assets/bharatanatyam.jpg";
import nohTheatre from "../assets/noh-theatre.jpg";
import samba from "../assets/samba.jpg";


/* =========================
   3D MODEL
========================= */

function SambaDrum() {
  const { scene } = useGLTF("/samba.glb");

  useFrame(() => {
    // Model stays still.
    // User rotates it using mouse.
  });

  return (
    <Center>
      <primitive
        object={scene}
        scale={2.5}
      />
    </Center>
  );
}


/* =========================
   MAIN PAGE
========================= */

function ThreeD() {

  const [detailsOpen, setDetailsOpen] = useState(false);

  const [selected, setSelected] = useState("Samba");


  const heritageObjects = [
    {
      name: "Samba",
      country: "Brazil",
      category: "Music & Dance",
      image: samba,
      model: true
    },

    {
      name: "Bharatanatyam",
      country: "India",
      category: "Traditional Dance",
      image: bharatanatyam,
      model: false
    },

    {
      name: "Noh Theatre",
      country: "Japan",
      category: "Performing Art",
      image: nohTheatre,
      model: false
    },

    {
      name: "Kente Textile",
      country: "Ghana",
      category: "Traditional Craft",
      image: kente,
      model: false
    }
  ];


  return (
    <div className="three-page">

      <Navbar />


      {/* =========================
          HEADER
      ========================= */}

      <section className="three-header">

        <div>

          <span className="three-label">
            HERITAGE 3D EXPERIENCE
          </span>

          <h1>
            Explore heritage in 3D.
          </h1>

          <p>
            Rotate, inspect and discover cultural objects
            from around the world.
          </p>

        </div>

      </section>


      {/* =========================
          MAIN 3D EXPERIENCE
      ========================= */}

      <section className="three-experience">


        {/* LEFT - 3D VIEWER */}

        <div className="model-viewer">

          <div className="viewer-top">

            <span>
              INTERACTIVE MODEL
            </span>

            <button>
              <Maximize2 size={17} />
            </button>

          </div>


          <Canvas
            camera={{
              position: [0, 1, 6],
              fov: 45
            }}
          >

            <ambientLight intensity={1.8} />

<directionalLight
  position={[5, 8, 5]}
  intensity={3}
/>

<directionalLight
  position={[-5, 3, -5]}
  intensity={1.5}
/>

<directionalLight
  position={[0, 5, -5]}
  intensity={1}
/>

            <SambaDrum />

            <OrbitControls
              enablePan={false}
              minDistance={3}
              maxDistance={8}
              autoRotate={false}
            />

          </Canvas>


          {/* ROTATION HINT */}

          <div className="rotate-hint">

            <Rotate3D size={18} />

            <span>
              Drag to rotate
            </span>

          </div>


          <div className="zoom-hint">
            Scroll to zoom
          </div>

        </div>



        {/* RIGHT - INFORMATION */}

        <div className="model-info">

          <div className="object-category">
            MUSIC & DANCE
          </div>


          <h2>
            Samba Drum
          </h2>


          <div className="object-location">

            <MapPin size={16} />

            Rio de Janeiro, Brazil

          </div>


          <p className="object-description">

            Explore a traditional percussion instrument
            connected with Brazilian samba music and
            community celebrations.

          </p>


          <div className="info-divider" />


          <div className="info-grid">

            <div>

              <span>
                ORIGIN
              </span>

              <strong>
                Brazil
              </strong>

            </div>


            <div>

              <span>
                CATEGORY
              </span>

              <strong>
                Percussion
              </strong>

            </div>


            <div>

              <span>
                EXPERIENCE
              </span>

              <strong>
                Interactive 3D
              </strong>

            </div>


            <div>

              <span>
                CULTURE
              </span>

              <strong>
                Samba
              </strong>

            </div>

          </div>


          <button
            className="details-button"
            onClick={() => setDetailsOpen(true)}
          >

            <Info size={18} />

            View Samba Drum Details

          </button>

        </div>

      </section>



      {/* =========================
          DETAILS PANEL
      ========================= */}

      {detailsOpen && (

        <div className="details-overlay">

          <div className="details-panel">

            <button
              className="close-details"
              onClick={() => setDetailsOpen(false)}
            >
              <X size={20} />
            </button>


            <span className="three-label">
              HERITAGE OBJECT
            </span>


            <h2>
              Samba Drum
            </h2>


            <div className="detail-location">

              🇧🇷 Brazil · Rio de Janeiro

            </div>


            <p>

              The samba drum is a percussion instrument
              used within Brazilian musical traditions.
              Rhythm and percussion play an important
              role in samba performances and celebrations.

            </p>


            <div className="detail-facts">

              <div>

                <span>
                  CATEGORY
                </span>

                <strong>
                  Music & Dance
                </strong>

              </div>


              <div>

                <span>
                  ORIGIN
                </span>

                <strong>
                  Rio de Janeiro
                </strong>

              </div>


              <div>

                <span>
                  TYPE
                </span>

                <strong>
                  Percussion Instrument
                </strong>

              </div>

            </div>


            <button
              className="close-main-button"
              onClick={() => setDetailsOpen(false)}
            >
              Continue Exploring
            </button>

          </div>

        </div>

      )}



      {/* =========================
          OTHER HERITAGE OBJECTS
      ========================= */}

      <section className="object-section">

        <div className="object-section-header">

          <div>

            <span className="three-label">
              EXPLORE MORE
            </span>

            <h2>
              More heritage experiences
            </h2>

          </div>

        </div>


        <div className="object-cards">

          {heritageObjects.map((item) => (

            <button
              key={item.name}
              className={
                selected === item.name
                  ? "object-card selected"
                  : "object-card"
              }
              onClick={() => {

                setSelected(item.name);

                if (item.name === "Samba") {
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                  });
                }

              }}
            >

              <div className="object-card-image">

                <img
                  src={item.image}
                  alt={item.name}
                />


                {item.model && (

                  <span className="model-badge">
                    3D
                  </span>

                )}

              </div>


              <div className="object-card-content">

                <strong>
                  {item.name}
                </strong>

                <span>
                  {item.category}
                </span>

                <small>
                  {item.country}
                </small>

              </div>

            </button>

          ))}

        </div>

      </section>

    </div>
  );
}


useGLTF.preload("/samba.glb");


export default ThreeD;