import { useState } from "react";
import Navbar from "../components/Navbar";
import {
  Download,
  CheckCircle2,
  WifiOff,
  Database,
  MapPin,
  Play,
  Headphones,
  Gamepad2,
  Image as ImageIcon,
  Trash2,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import kenteImage from "../assets/kente.jpg";

function Offline() {
  const [downloaded, setDownloaded] = useState(true);

  return (
    <div className="app-container">
      <Navbar />

      <main className="page offline-page">

        {/* HEADER */}
        <section className="offline-header">

          <div>
            <span className="small-label">
              OFFLINE HERITAGE
            </span>

            <h1>
              Heritage without
              <br />
              <span>the internet.</span>
            </h1>

            <p>
              Download cultural collections before travelling
              or entering areas with limited connectivity.
              Your heritage passport stays accessible offline.
            </p>
          </div>

          {/* OFFLINE INDICATOR */}
          <div className="offline-indicator">

            <div className="offline-indicator-icon">
              <WifiOff size={20} />
            </div>

            <div>
              <strong>
                Offline mode ready
              </strong>

              <span>
                Your downloaded heritage is available
              </span>
            </div>

          </div>

        </section>


        {/* STORAGE BAR */}
        <section className="offline-storage">

          <div className="storage-top">

            <div>
              <span className="small-label">
                OFFLINE STORAGE
              </span>

              <h2>
                428 MB
                <span> of 2 GB used</span>
              </h2>
            </div>

            <Database size={22} />

          </div>

          <div className="storage-bar">
            <div
              className="storage-used"
              style={{ width: "21%" }}
            />
          </div>

          <div className="storage-bottom">

            <span>
              21% of available storage used
            </span>

            <button type="button">
              Manage storage
            </button>

          </div>

        </section>


        {/* DOWNLOADED COLLECTION */}
        <section className="offline-section">

          <div className="offline-section-heading">

            <div>
              <span className="small-label">
                DOWNLOADED COLLECTION
              </span>

              <h2>
                Your offline heritage packs
              </h2>
            </div>

            <span className="download-count">
              1 pack downloaded
            </span>

          </div>


          {/* GHANA PACK */}
          <div className="heritage-pack">

            <div className="pack-image">

              <img
                src={kenteImage}
                alt="Kente textile"
              />

              <div className="pack-country">
                🇬🇭
              </div>

            </div>


            <div className="pack-content">

              <div className="pack-top">

                <span className="pack-category">
                  HERITAGE PACK
                </span>

                <span className="downloaded-badge">
                  <CheckCircle2 size={13} />
                  Downloaded
                </span>

              </div>

              <h2>
                Ghana Heritage
              </h2>

              <p>
                Explore Kente, traditional crafts, stories,
                audio and cultural knowledge from Ghana.
              </p>


              <div className="pack-location">

                <MapPin size={14} />

                Kumasi & Accra, Ghana

              </div>


              <div className="pack-stats">

                <div>
                  <ImageIcon size={15} />

                  <strong>
                    12
                  </strong>

                  <span>
                    Heritage items
                  </span>
                </div>

                <div>
                  <Gamepad2 size={15} />

                  <strong>
                    5
                  </strong>

                  <span>
                    Quizzes
                  </span>
                </div>

                <div>
                  <Headphones size={15} />

                  <strong>
                    8
                  </strong>

                  <span>
                    Audio clips
                  </span>
                </div>

                <div>
                  <Play size={15} />

                  <strong>
                    6
                  </strong>

                  <span>
                    Videos
                  </span>
                </div>

              </div>


              <div className="pack-footer">

                <span>
                  184 MB
                </span>

                <span>
                  Updated Aug 12, 2026
                </span>

              </div>

            </div>


            <div className="pack-action">

              {downloaded ? (
                <>
                  <div className="offline-ready">

                    <CheckCircle2 size={16} />

                    Available offline

                  </div>

                  <button
                    className="remove-download"
                    onClick={() => setDownloaded(false)}
                    type="button"
                  >
                    <Trash2 size={15} />
                    Remove
                  </button>
                </>
              ) : (
                <button
                  className="download-pack-button"
                  onClick={() => setDownloaded(true)}
                  type="button"
                >
                  <Download size={17} />
                  Download pack
                </button>
              )}

            </div>

          </div>

        </section>


        {/* WHAT IS AVAILABLE */}
        <section className="offline-section">

          <div className="offline-section-heading">

            <div>
              <span className="small-label">
                AVAILABLE OFFLINE
              </span>

              <h2>
                What you can access
              </h2>
            </div>

          </div>


          <div className="offline-features">

            <div className="offline-feature">

              <div className="offline-feature-icon">
                <ImageIcon size={21} />
              </div>

              <div>
                <h3>
                  Heritage stories
                </h3>

                <p>
                  Read downloaded heritage records,
                  descriptions and cultural facts.
                </p>
              </div>

              <CheckCircle2 size={17} />

            </div>


            <div className="offline-feature">

              <div className="offline-feature-icon">
                <Gamepad2 size={21} />
              </div>

              <div>
                <h3>
                  Heritage quizzes
                </h3>

                <p>
                  Test your knowledge even when
                  you don't have an internet connection.
                </p>
              </div>

              <CheckCircle2 size={17} />

            </div>


            <div className="offline-feature">

              <div className="offline-feature-icon">
                <Headphones size={21} />
              </div>

              <div>
                <h3>
                  Audio recordings
                </h3>

                <p>
                  Listen to preserved languages,
                  pronunciation and oral traditions.
                </p>
              </div>

              <CheckCircle2 size={17} />

            </div>


            <div className="offline-feature">

              <div className="offline-feature-icon">
                <Play size={21} />
              </div>

              <div>
                <h3>
                  Heritage videos
                </h3>

                <p>
                  Watch downloaded demonstrations
                  and cultural performances.
                </p>
              </div>

              <CheckCircle2 size={17} />

            </div>

          </div>

        </section>


        {/* TRAVEL CARD */}
        <section className="offline-travel-card">

          <div className="travel-icon">
            <WifiOff size={25} />
          </div>

          <div>

            <span className="small-label">
              TRAVEL READY
            </span>

            <h2>
              Take heritage with you.
            </h2>

            <p>
              Download collections before visiting
              remote heritage sites, museums or
              communities where connectivity may
              be limited.
            </p>

          </div>

          <div className="travel-status">

            <ShieldCheck size={18} />

            <span>
              Offline protected
            </span>

          </div>

        </section>


        {/* UPDATE */}
        <div className="offline-update">

          <RefreshCw size={15} />

          <span>
            Your offline collection was last synced
            when you were connected to the internet.
          </span>

          <button type="button">
            Check for updates
          </button>

        </div>

      </main>
    </div>
  );
}

export default Offline;