import { useRef, useState } from "react";
import Navbar from "../components/Navbar";
import {
  Upload,
  Video,
  Play,
  Pause,
  Volume2,
  VolumeX,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  X,
  Image as ImageIcon,
} from "lucide-react";

import kenteImage from "../assets/kente.jpg";

function UploadVideo() {
  const fileInputRef = useRef(null);

  const [video, setVideo] = useState(null);
  const [videoName, setVideoName] = useState("kente-weaving.mp4");
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleVideoChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setVideo(URL.createObjectURL(file));
    setVideoName(file.name);
  };

  const removeVideo = () => {
    setVideo(null);
    setVideoName("");
    setPlaying(false);
  };

  return (
    <div className="app-container">
      <Navbar />

      <main className="page upload-video-page">

        {/* HEADER */}
        <section className="video-page-header">

          <div>
            <span className="small-label">
              VIDEO CONTRIBUTION
            </span>

            <h1>
              Share living
              <br />
              <span>traditions.</span>
            </h1>

            <p>
              Videos capture heritage in motion — the sounds, movements,
              techniques and people that bring culture to life.
            </p>
          </div>

          <div className="video-counter">
            <Video size={20} />

            <strong>684</strong>

            <span>
              community videos
            </span>
          </div>

        </section>

        {/* PROGRESS */}
        <div className="video-progress">

          <div className="video-step active">
            <span>1</span>

            <div>
              <strong>Add video</strong>
              <small>Upload your recording</small>
            </div>
          </div>

          <ArrowRight />

          <div className="video-step">
            <span>2</span>

            <div>
              <strong>Add context</strong>
              <small>Tell its story</small>
            </div>
          </div>

          <ArrowRight />

          <div className="video-step">
            <span>3</span>

            <div>
              <strong>Verification</strong>
              <small>Community review</small>
            </div>
          </div>

        </div>

        {/* MAIN */}
        <section className="video-layout">

          {/* LEFT */}
          <div className="video-main">

            {/* VIDEO */}
            <div className="video-section">

              <div className="video-section-heading">

                <div className="number">
                  01
                </div>

                <div>
                  <h2>
                    Your heritage video
                  </h2>

                  <p>
                    Show a tradition, performance, craft or cultural
                    practice in action.
                  </p>
                </div>

              </div>

              {/* PLAYER */}
              <div className="heritage-video-player">

                {video ? (
                  <video
                    src={video}
                    controls
                    className="uploaded-video"
                  />
                ) : (
                  <>
                    <img
                      src={kenteImage}
                      alt="Kente weaving"
                    />

                    <div className="video-dark-overlay" />

                    <button
                      className="large-play-button"
                      onClick={() => setPlaying(!playing)}
                      type="button"
                    >
                      {playing ? (
                        <Pause size={30} />
                      ) : (
                        <Play size={30} fill="currentColor" />
                      )}
                    </button>

                    <div className="video-top-label">
                      <span>
                        <Video size={14} />
                        Heritage video
                      </span>
                    </div>

                    <div className="video-controls">

                      <button
                        onClick={() => setPlaying(!playing)}
                        type="button"
                      >
                        {playing ? (
                          <Pause size={17} />
                        ) : (
                          <Play
                            size={17}
                            fill="currentColor"
                          />
                        )}
                      </button>

                      <div className="video-progress-bar">
                        <span />
                      </div>

                      <span className="video-time">
                        0:00 / 2:34
                      </span>

                      <button
                        onClick={() => setMuted(!muted)}
                        type="button"
                      >
                        {muted ? (
                          <VolumeX size={17} />
                        ) : (
                          <Volume2 size={17} />
                        )}
                      </button>

                    </div>
                  </>
                )}

                <button
                  className="remove-video"
                  onClick={removeVideo}
                  type="button"
                  aria-label="Remove video"
                >
                  <X size={17} />
                </button>

              </div>

              {/* FILE */}
              {videoName && (
                <div className="selected-video">

                  <div className="video-file-icon">
                    <Video size={18} />
                  </div>

                  <div>
                    <strong>
                      {videoName}
                    </strong>

                    <span>
                      Video ready for contribution
                    </span>
                  </div>

                  <CheckCircle2 size={19} />

                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="video/mp4,video/webm,video/quicktime"
                onChange={handleVideoChange}
                hidden
              />

              <button
                className="change-video-btn"
                onClick={() =>
                  fileInputRef.current?.click()
                }
                type="button"
              >
                <Upload size={17} />
                Upload another video
              </button>

            </div>

            {/* CONTEXT */}
            <div className="video-section">

              <div className="video-section-heading">

                <div className="number">
                  02
                </div>

                <div>
                  <h2>
                    Tell us about this video
                  </h2>

                  <p>
                    Give viewers the cultural context behind
                    what they are watching.
                  </p>
                </div>

              </div>

              <label className="video-label">
                Heritage

                <select defaultValue="Kente Textile">
                  <option>Kente Textile</option>
                  <option>Bharatanatyam</option>
                  <option>Samba</option>
                  <option>Tea Ceremony</option>
                  <option>Machu Picchu</option>
                </select>
              </label>

              <label className="video-label">
                Video title

                <input
                  defaultValue="Traditional Kente Weaving"
                  placeholder="Give your video a meaningful title"
                />
              </label>

              <label className="video-label">
                Description

                <textarea
                  rows="5"
                  defaultValue="Traditional weaving technique demonstrated by a local artisan."
                  placeholder="Explain what is happening in the video..."
                />
              </label>

              <div className="video-form-row">

                <label className="video-label">
                  Location

                  <div className="video-location">

                    <MapPin size={17} />

                    <input
                      defaultValue="Kumasi, Ghana"
                      placeholder="Where was this recorded?"
                    />

                  </div>
                </label>

                <label className="video-label">
                  Approximate date

                  <input
                    placeholder="e.g. July 2026"
                  />
                </label>

              </div>

            </div>

            {/* SOURCE */}
            <div className="video-section">

              <div className="video-section-heading">

                <div className="number">
                  03
                </div>

                <div>
                  <h2>
                    Video information
                  </h2>

                  <p>
                    Help us understand who created and recorded
                    this contribution.
                  </p>
                </div>

              </div>

              <label className="video-label">
                Who recorded this video?

                <select defaultValue="Me">
                  <option>Me</option>
                  <option>A family member</option>
                  <option>A community member</option>
                  <option>Local artisan</option>
                  <option>Someone else</option>
                  <option>Unknown</option>
                </select>
              </label>

              <label className="video-label">
                Additional source

                <input
                  placeholder="Event, archive, community group..."
                />
              </label>

              <label className="video-rights">

                <input
                  type="checkbox"
                  defaultChecked
                />

                <span>
                  I have permission to share this video with
                  the HeritageLens community.
                </span>

              </label>

            </div>

            {/* SUBMIT */}
            <div className="video-submit">

              <div>

                <ShieldCheck size={23} />

                <div>
                  <strong>
                    Ready for verification
                  </strong>

                  <p>
                    Your video will be reviewed before it becomes
                    part of the public heritage record.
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
                    Submit Video
                  </>
                )}
              </button>

            </div>

          </div>

          {/* SIDEBAR */}
          <aside className="video-sidebar">

            {/* HERITAGE */}
            <div className="video-sidebar-card">

              <span className="small-label">
                HERITAGE PREVIEW
              </span>

              <div className="video-heritage-card">

                <img
                  src={kenteImage}
                  alt="Kente Textile"
                />

                <div>

                  <span className="category">
                    TRADITIONAL CRAFT
                  </span>

                  <h3>
                    Kente Textile
                  </h3>

                  <p>
                    📍 Kumasi, Ghana
                  </p>

                </div>

              </div>

            </div>

            {/* VERIFICATION */}
            <div className="video-sidebar-card">

              <div className="video-verification-title">

                <ShieldCheck size={23} />

                <h3>
                  Verification process
                </h3>

              </div>

              <div className="video-verification-list">

                <div>
                  <span>1</span>

                  <div>
                    <strong>
                      Video submitted
                    </strong>

                    <small>
                      Your recording enters review.
                    </small>
                  </div>
                </div>

                <div>
                  <span>2</span>

                  <div>
                    <strong>
                      AI-assisted check
                    </strong>

                    <small>
                      Basic information is checked.
                    </small>
                  </div>
                </div>

                <div>
                  <span>3</span>

                  <div>
                    <strong>
                      Community review
                    </strong>

                    <small>
                      Cultural context can be verified.
                    </small>
                  </div>
                </div>

                <div>
                  <span>4</span>

                  <div>
                    <strong>
                      Published
                    </strong>

                    <small>
                      Video becomes part of the archive.
                    </small>
                  </div>
                </div>

              </div>

            </div>

            {/* TIP */}
            <div className="video-tip">

              <Sparkles size={20} />

              <div>

                <strong>
                  Capture the tradition
                </strong>

                <p>
                  Show the process, movement, sounds and people
                  that make the heritage come alive.
                </p>

              </div>

            </div>

          </aside>

        </section>

      </main>
    </div>
  );
}

export default UploadVideo;