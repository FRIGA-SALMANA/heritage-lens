import { useRef, useState } from "react";
import Navbar from "../components/Navbar";
import {
  Upload,
  Camera,
  Image as ImageIcon,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  X,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import kenteImage from "../assets/kente.jpg";

function UploadPhoto() {
  const fileInputRef = useRef(null);

  const [preview, setPreview] = useState(kenteImage);
  const [fileName, setFileName] = useState("kente-ceremony.jpg");
  const [submitted, setSubmitted] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setFileName(file.name);

    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);
  };

  const removePhoto = () => {
    setPreview(null);
    setFileName("");
  };

  return (
    <div className="app-container">
      <Navbar />

      <main className="page upload-photo-page">

        {/* HEADER */}
        <section className="upload-page-header">

          <div>
            <span className="small-label">
              PHOTO CONTRIBUTION
            </span>

            <h1>
              Share a heritage
              <br />
              <span>moment.</span>
            </h1>

            <p>
              Photographs help preserve the people, places and traditions
              that make our cultural heritage meaningful.
            </p>
          </div>

          <div className="upload-counter">
            <Camera size={20} />
            <strong>2,847</strong>
            <span>community photos</span>
          </div>

        </section>

        {/* PROGRESS */}
        <div className="upload-progress">

          <div className="upload-step active">
            <span>1</span>
            <div>
              <strong>Add photo</strong>
              <small>Choose your image</small>
            </div>
          </div>

          <ArrowRight />

          <div className="upload-step">
            <span>2</span>
            <div>
              <strong>Add context</strong>
              <small>Tell its story</small>
            </div>
          </div>

          <ArrowRight />

          <div className="upload-step">
            <span>3</span>
            <div>
              <strong>Verification</strong>
              <small>Community review</small>
            </div>
          </div>

        </div>

        {/* MAIN */}
        <section className="upload-layout">

          {/* LEFT */}
          <div className="upload-main">

            {/* PHOTO UPLOAD */}
            <div className="upload-section">

              <div className="upload-section-heading">
                <div className="number">01</div>

                <div>
                  <h2>Your heritage photo</h2>
                  <p>
                    Upload a clear photograph that helps document
                    this heritage.
                  </p>
                </div>
              </div>

              {!preview ? (
                <div
                  className="photo-dropzone"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="dropzone-icon">
                    <Upload size={26} />
                  </div>

                  <h3>Drop your photo here</h3>

                  <p>
                    or click to browse from your device
                  </p>

                  <span>
                    JPG, JPEG or PNG · Maximum 20 MB
                  </span>

                  <button
                    type="button"
                    className="secondary-btn"
                  >
                    <ImageIcon size={17} />
                    Choose photo
                  </button>
                </div>
              ) : (
                <div className="photo-preview">

                  <img
                    src={preview}
                    alt="Heritage contribution"
                  />

                  <button
                    className="remove-photo"
                    onClick={removePhoto}
                    type="button"
                    aria-label="Remove photo"
                  >
                    <X size={17} />
                  </button>

                  <div className="photo-overlay">
                    <span>
                      <CheckCircle2 size={15} />
                      Photo ready
                    </span>
                  </div>

                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg"
                onChange={handleFileChange}
                hidden
              />

              {fileName && (
                <div className="selected-file">

                  <ImageIcon size={18} />

                  <div>
                    <strong>{fileName}</strong>
                    <span>Ready to contribute</span>
                  </div>

                  <CheckCircle2 size={18} />

                </div>
              )}

            </div>

            {/* HERITAGE CONTEXT */}
            <div className="upload-section">

              <div className="upload-section-heading">
                <div className="number">02</div>

                <div>
                  <h2>Tell us about this photo</h2>
                  <p>
                    Give the community some context about what
                    they are seeing.
                  </p>
                </div>
              </div>

              <label className="upload-label">
                Heritage
                <select defaultValue="Kente Textile">
                  <option>Kente Textile</option>
                  <option>Bharatanatyam</option>
                  <option>Samba</option>
                  <option>Tea Ceremony</option>
                  <option>Machu Picchu</option>
                </select>
              </label>

              <label className="upload-label">
                Caption
                <textarea
                  rows="4"
                  defaultValue="Kente worn during a traditional celebration in Kumasi."
                  placeholder="Describe what is happening in this photograph..."
                />
              </label>

              <div className="upload-form-row">

                <label className="upload-label">
                  Location

                  <div className="location-field">
                    <MapPin size={17} />

                    <input
                      defaultValue="Kumasi, Ghana"
                      placeholder="Where was this taken?"
                    />
                  </div>
                </label>

                <label className="upload-label">
                  Approximate date

                  <input
                    type="text"
                    placeholder="e.g. July 2026"
                  />
                </label>

              </div>

            </div>

            {/* SOURCE */}
            <div className="upload-section">

              <div className="upload-section-heading">
                <div className="number">03</div>

                <div>
                  <h2>Photo information</h2>
                  <p>
                    Help us understand where the photograph came from.
                  </p>
                </div>
              </div>

              <label className="upload-label">
                Who took this photo?

                <select defaultValue="Me">
                  <option>Me</option>
                  <option>A family member</option>
                  <option>A community member</option>
                  <option>Someone else</option>
                  <option>Unknown</option>
                </select>
              </label>

              <label className="upload-label">
                Additional source

                <input
                  placeholder="Optional — event, archive, family collection..."
                />
              </label>

              <label className="rights-check">

                <input
                  type="checkbox"
                  defaultChecked
                />

                <span>
                  I have permission to share this photograph
                  with the HeritageLens community.
                </span>

              </label>

            </div>

            {/* SUBMIT */}
            <div className="photo-submit">

              <div>
                <ShieldCheck size={22} />

                <div>
                  <strong>Ready for verification</strong>

                  <p>
                    Your photo will be checked before being added
                    to the public heritage record.
                  </p>
                </div>
              </div>

              <button
                className="primary-btn"
                onClick={() => setSubmitted(true)}
              >
                {submitted ? (
                  <>
                    <CheckCircle2 size={18} />
                    Submitted
                  </>
                ) : (
                  <>
                    <Upload size={18} />
                    Submit Photo
                  </>
                )}
              </button>

            </div>

          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="upload-sidebar">

            {/* PREVIEW */}
            <div className="upload-sidebar-card">

              <span className="small-label">
                HERITAGE PREVIEW
              </span>

              <div className="heritage-photo-card">

                {preview ? (
                  <img
                    src={preview}
                    alt="Kente textile"
                  />
                ) : (
                  <div className="empty-photo">
                    <ImageIcon size={28} />
                  </div>
                )}

                <div className="photo-card-info">

                  <span className="category">
                    TRADITIONAL CRAFT
                  </span>

                  <h3>Kente Textile</h3>

                  <p>
                    📍 Kumasi, Ghana
                  </p>

                </div>

              </div>

            </div>

            {/* VERIFICATION */}
            <div className="upload-sidebar-card">

              <div className="verification-title">
                <ShieldCheck size={23} />

                <h3>
                  How verification works
                </h3>
              </div>

              <div className="verification-list">

                <div>
                  <span>1</span>

                  <div>
                    <strong>Photo submitted</strong>
                    <small>Your contribution enters review.</small>
                  </div>
                </div>

                <div>
                  <span>2</span>

                  <div>
                    <strong>AI-assisted check</strong>
                    <small>Basic information is checked.</small>
                  </div>
                </div>

                <div>
                  <span>3</span>

                  <div>
                    <strong>Community review</strong>
                    <small>People help verify its context.</small>
                  </div>
                </div>

                <div>
                  <span>4</span>

                  <div>
                    <strong>Added to heritage</strong>
                    <small>The verified photo becomes public.</small>
                  </div>
                </div>

              </div>

            </div>

            {/* TIP */}
            <div className="photo-tip">

              <Sparkles size={20} />

              <div>
                <strong>Make your photo useful</strong>

                <p>
                  Include people, objects, places or details that
                  help others understand the heritage.
                </p>
              </div>

            </div>

          </aside>

        </section>

      </main>
    </div>
  );
}

export default UploadPhoto;