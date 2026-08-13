import { useRef, useState } from "react";
import Navbar from "../components/Navbar";
import {
  Camera,
  Image as ImageIcon,
  RotateCcw,
  X,
  ScanLine,
  Sparkles,
  MapPin,
  ChevronRight,
} from "lucide-react";

function Scan() {
  const fileInputRef = useRef(null);
  const [image, setImage] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);

  const handleUpload = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const imageUrl = URL.createObjectURL(file);

    setImage(imageUrl);
    setResult(null);
    setScanning(true);

    setTimeout(() => {
      setScanning(false);

      setResult({
        name: "Kente Textile",
        country: "Ghana",
        region: "Ashanti Region",
        category: "Traditional Craft",
        confidence: "94%",
        description:
          "Kente is a traditional handwoven textile known for its colorful patterns and cultural symbolism.",
      });
    }, 1800);
  };

  const resetScanner = () => {
    setImage(null);
    setResult(null);
    setScanning(false);
  };

  return (
    <>
      <Navbar />

      <main className="scanner-page">

        {/* HEADER */}

        <div className="scanner-header">

          <div>
            <span className="scanner-label">
              AI HERITAGE SCANNER
            </span>

            <h1>
              Discover what you're looking at.
            </h1>

            <p>
              Point your camera at a cultural object,
              artwork, textile, building or traditional item.
            </p>
          </div>

          <div className="ai-status">
            <span className="status-dot"></span>
            AI Ready
          </div>

        </div>


        {/* SCANNER */}

        <section className="scanner-container">

          <div className="camera-view">

            {image ? (
              <img
                src={image}
                alt="Selected heritage"
                className="scanned-image"
              />
            ) : (
              <div className="camera-placeholder">

                <div className="camera-icon-circle">
                  <Camera size={38} />
                </div>

                <h2>
                  Point your camera at heritage
                </h2>

                <p>
                  Try a textile, artifact, traditional object
                  or historical building.
                </p>

              </div>
            )}


            {/* SCAN CORNERS */}

            <div className="scan-corner top-left"></div>
            <div className="scan-corner top-right"></div>
            <div className="scan-corner bottom-left"></div>
            <div className="scan-corner bottom-right"></div>


            {/* SCANNING ANIMATION */}

            {scanning && (
              <div className="scan-animation">

                <div className="scan-line"></div>

                <div className="scan-text">
                  <Sparkles size={16} />
                  Identifying heritage...
                </div>

              </div>
            )}


            {/* CLOSE */}

            {image && !scanning && (
              <button
                className="scanner-close"
                onClick={resetScanner}
              >
                <X size={20} />
              </button>
            )}

          </div>


          {/* CAMERA CONTROLS */}

          <div className="scanner-controls">

            <button
              className="gallery-button"
              onClick={() => fileInputRef.current.click()}
            >
              <ImageIcon size={20} />
              Gallery
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={handleUpload}
            />


            <button
              className="capture-button"
              onClick={() => fileInputRef.current.click()}
            >
              <span>
                <Camera size={25} />
              </span>
            </button>


            <button
              className="flip-button"
              onClick={() => alert("Camera switched")}
            >
              <RotateCcw size={20} />
            </button>

          </div>


          <div className="scanner-hint">
            <ScanLine size={15} />
            Move closer to the object for better recognition
          </div>

        </section>


        {/* RESULT */}

        {result && (

          <section className="scan-result">

            <div className="result-image">

              {image ? (
                <img
                  src={image}
                  alt={result.name}
                />
              ) : (
                <div className="result-placeholder">
                  🧵
                </div>
              )}

            </div>


            <div className="result-information">

              <div className="identified-badge">
                <Sparkles size={14} />
                Heritage identified
              </div>

              <h2>
                {result.name}
              </h2>

              <div className="result-location">
                <MapPin size={15} />
                {result.region}, {result.country}
              </div>

              <p>
                {result.description}
              </p>


              <div className="result-details">

                <div>
                  <span>Category</span>
                  <strong>
                    {result.category}
                  </strong>
                </div>

                <div>
                  <span>AI confidence</span>
                  <strong>
                    {result.confidence}
                  </strong>
                </div>

              </div>


              <div className="result-actions">

                <button>
                  Explore Heritage
                  <ChevronRight size={17} />
                </button>

                <button className="secondary-action">
                  Ask AI
                </button>

              </div>

            </div>

          </section>

        )}


        {/* EXAMPLE */}

        {!image && (

          <section className="scanner-examples">

            <div>
              <span>
                TRY IT
              </span>

              <h2>
                What can you scan?
              </h2>
            </div>

            <div className="example-grid">

              <div className="scan-example">
                <div>🧵</div>
                <strong>Textiles</strong>
                <span>Kente, Saris, Batik</span>
              </div>

              <div className="scan-example">
                <div>🏺</div>
                <strong>Artifacts</strong>
                <span>Pottery & objects</span>
              </div>

              <div className="scan-example">
                <div>🏛️</div>
                <strong>Architecture</strong>
                <span>Historic buildings</span>
              </div>

              <div className="scan-example">
                <div>🎭</div>
                <strong>Cultural Arts</strong>
                <span>Dance & traditions</span>
              </div>

            </div>

          </section>

        )}

      </main>
    </>
  );
}

export default Scan;