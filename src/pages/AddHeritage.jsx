import { useState } from "react";
import Navbar from "../components/Navbar";
import kenteImage from "../assets/kente.jpg";
import {
  Upload,
  Camera,
  Video,
  MapPin,
  Image,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

function AddHeritage() {
  const [category, setCategory] = useState("Traditional Craft");

  return (
    <div className="app-container">
      <Navbar />

      <main className="page add-heritage-page">

        {/* HEADER */}
        <section className="add-heritage-header">
          <div>
            <span className="small-label">CONTRIBUTE TO HERITAGELENS</span>

            <h1>
              Preserve what
              <br />
              <span>matters.</span>
            </h1>

            <p>
              Know a tradition, place, craft, story, or cultural practice
              that deserves to be remembered? Add it to the HeritageLens
              archive and help future generations discover it.
            </p>
          </div>

          <div className="contribution-stat">
            <Sparkles size={20} />
            <strong>1,248</strong>
            <span>heritage contributions</span>
          </div>
        </section>

        {/* PROGRESS */}
        <div className="submission-progress">
          <div className="progress-step active">
            <span>1</span>
            <div>
              <strong>Heritage details</strong>
              <small>Tell us about it</small>
            </div>
          </div>

          <ArrowRight />

          <div className="progress-step">
            <span>2</span>
            <div>
              <strong>Add media</strong>
              <small>Photos & videos</small>
            </div>
          </div>

          <ArrowRight />

          <div className="progress-step">
            <span>3</span>
            <div>
              <strong>Review</strong>
              <small>Submit for verification</small>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <section className="submission-layout">

          {/* FORM */}
          <div className="submission-form">

            <div className="form-section">
              <div className="form-section-title">
                <span>01</span>
                <div>
                  <h2>Tell us about the heritage</h2>
                  <p>Start with the basic information.</p>
                </div>
              </div>

              <label>
                Heritage name
                <input
                  placeholder="e.g. Kente Textile"
                  defaultValue="Kente Textile"
                />
              </label>

              <div className="form-row">
                <label>
                  Country
                  <input
                    placeholder="e.g. Ghana"
                    defaultValue="Ghana"
                  />
                </label>

                <label>
                  Region / City
                  <input
                    placeholder="e.g. Kumasi"
                  />
                </label>
              </div>

              <label>
                Category
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option>Traditional Craft</option>
                  <option>Dance</option>
                  <option>Music</option>
                  <option>Food</option>
                  <option>Language</option>
                  <option>Architecture</option>
                  <option>Festival</option>
                  <option>Traditional Clothing</option>
                  <option>Oral Tradition</option>
                </select>
              </label>

              <label>
                Description
                <textarea
                  rows="5"
                  defaultValue="Traditional handwoven textile associated with Ghanaian culture."
                  placeholder="Tell us what makes this heritage important..."
                />
              </label>

              <label>
                Why does it matter?
                <textarea
                  rows="4"
                  placeholder="Share its cultural, historical or community significance..."
                />
              </label>
            </div>

            {/* LOCATION */}
            <div className="form-section">

              <div className="form-section-title">
                <span>02</span>

                <div>
                  <h2>Where can it be found?</h2>
                  <p>Help people discover its cultural roots.</p>
                </div>
              </div>

              <div className="location-input">
                <MapPin size={19} />

                <input
                  placeholder="Search for a location..."
                />
              </div>

              <div className="map-preview">
                <div className="map-grid">
                  <div className="map-pin">
                    <MapPin size={28} />
                  </div>
                </div>

                <span>
                  Location will appear on the HeritageLens map
                </span>
              </div>

            </div>

            {/* MEDIA */}
            <div className="form-section">

              <div className="form-section-title">
                <span>03</span>

                <div>
                  <h2>Bring it to life</h2>
                  <p>
                    Photos and videos help the community understand
                    the heritage.
                  </p>
                </div>
              </div>

              <div className="media-dropzone">

                <div className="upload-icon">
                  <Upload size={25} />
                </div>

                <h3>Upload photos or videos</h3>

                <p>
                  Drag and drop your files here or browse from your device.
                </p>

                <button className="secondary-btn">
                  <Image size={17} />
                  Choose files
                </button>

                <small>
                  JPG, PNG, MP4 · Maximum 50 MB
                </small>

              </div>

              <div className="media-options">

                <button>
                  <Camera size={20} />
                  <div>
                    <strong>Add photos</strong>
                    <span>Show the heritage</span>
                  </div>
                </button>

                <button>
                  <Video size={20} />
                  <div>
                    <strong>Add a video</strong>
                    <span>Share it in action</span>
                  </div>
                </button>

              </div>

            </div>

            {/* SOURCE */}
            <div className="form-section">

              <div className="form-section-title">
                <span>04</span>

                <div>
                  <h2>Tell us your source</h2>
                  <p>Help us verify your contribution.</p>
                </div>
              </div>

              <label>
                Your connection to this heritage
                <select defaultValue="">
                  <option value="" disabled>
                    Select one
                  </option>
                  <option>I'm part of this community</option>
                  <option>My family practices it</option>
                  <option>I researched it</option>
                  <option>I visited the place</option>
                  <option>Other</option>
                </select>
              </label>

              <label>
                Additional source or reference
                <input
                  placeholder="Website, book, archive, community source..."
                />
              </label>

            </div>

            {/* SUBMIT */}
            <div className="submit-area">

              <button className="primary-btn submit-heritage">
                <Upload size={18} />
                Submit Heritage
              </button>

              <p>
                Your submission will be reviewed before becoming public.
              </p>

            </div>

          </div>

          {/* SIDEBAR */}
          <aside className="submission-sidebar">

            <div className="sidebar-card preview-card">

              <span className="small-label">
                LIVE PREVIEW
              </span>

              <div className="preview-image">
  <img src={kenteImage} alt="Kente Textile" />
</div>

              <span className="category">
                {category}
              </span>

              <h3>Kente Textile</h3>

              <p>
                Ghana 🇬🇭
              </p>

              <div className="preview-status">
                <span />
                Draft contribution
              </div>

            </div>

            <div className="sidebar-card">

              <ShieldCheck size={26} />

              <h3>Your contribution is protected</h3>

              <p>
                Every submission goes through our verification process
                before appearing in the public heritage archive.
              </p>

              <div className="verification-mini">

                <div>
                  <CheckCircle2 size={17} />
                  AI-assisted checks
                </div>

                <div>
                  <CheckCircle2 size={17} />
                  Community review
                </div>

                <div>
                  <CheckCircle2 size={17} />
                  Heritage verification
                </div>

              </div>

            </div>

            <div className="sidebar-card contribution-tip">

              <span>💡</span>

              <div>
                <strong>Make it meaningful</strong>

                <p>
                  Add local names, stories, photographs and personal
                  knowledge whenever possible.
                </p>
              </div>

            </div>

          </aside>

        </section>

      </main>
    </div>
  );
}

export default AddHeritage;