import { useState } from "react";
import Navbar from "../components/Navbar";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  MapPin,
  Mic2,
  ShieldCheck,
  CheckCircle2,
  Languages,
  Clock3,
  UserRound,
  Sparkles,
} from "lucide-react";

function UploadAudio() {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  return (
    <div className="app-container">
      <Navbar />

      <main className="page upload-audio-page">

        {/* HEADER */}
        <section className="audio-page-header">

          <div>
            <span className="small-label">
              AUDIO CONTRIBUTION
            </span>

            <h1>
              Preserve voices
              <br />
              <span>and languages.</span>
            </h1>

            <p>
              A voice can carry history across generations.
              Help preserve traditional words, pronunciation,
              songs and stories for future communities.
            </p>
          </div>

          <div className="audio-stat">

            <Mic2 size={20} />

            <strong>1,248</strong>

            <span>
              community recordings
            </span>

          </div>

        </section>

        {/* MAIN GRID */}
        <section className="audio-layout">

          {/* MAIN CARD */}
          <div className="audio-main">

            {/* RECORDING */}
            <div className="audio-section">

              <div className="audio-heading">

                <div className="audio-number">
                  01
                </div>

                <div>
                  <h2>
                    Heritage recording
                  </h2>

                  <p>
                    Listen to this community-contributed recording.
                  </p>
                </div>

              </div>

              {/* PLAYER */}
              <div className="heritage-audio-player">

                <div className="audio-art">

                  <div className="audio-art-circle">
                    <Mic2 size={30} />
                  </div>

                </div>

                <div className="audio-player-content">

                  <div className="audio-title-row">

                    <div>
                      <span>
                        LANGUAGE RECORDING
                      </span>

                      <h3>
                        Kente pronunciation
                      </h3>

                      <p>
                        Traditional pronunciation in Twi
                      </p>
                    </div>

                    <span className="audio-duration">
                      0:07
                    </span>

                  </div>

                  {/* WAVEFORM */}
                  <div className="waveform">

                    {[
                      18, 31, 45, 25, 52, 68, 42, 76,
                      55, 35, 62, 82, 48, 30, 57, 72,
                      39, 66, 80, 50, 29, 44, 67, 36,
                      58, 76, 45, 31, 52, 70, 42, 24,
                      47, 65, 35, 58, 76, 49, 30, 44
                    ].map((height, index) => (
                      <span
                        key={index}
                        style={{
                          height: `${height}%`,
                        }}
                      />
                    ))}

                  </div>

                  <div className="audio-time">

                    <span>
                      {playing ? "0:03" : "0:00"}
                    </span>

                    <span>
                      0:07
                    </span>

                  </div>

                  {/* CONTROLS */}
                  <div className="audio-controls">

                    <button
                      className="audio-play-button"
                      onClick={() => setPlaying(!playing)}
                      type="button"
                    >
                      {playing ? (
                        <Pause size={20} />
                      ) : (
                        <Play
                          size={20}
                          fill="currentColor"
                        />
                      )}
                    </button>

                    <div className="audio-control-info">

                      <strong>
                        {playing
                          ? "Playing recording"
                          : "Play recording"}
                      </strong>

                      <span>
                        Community contribution
                      </span>

                    </div>

                    <button
                      className="audio-volume-button"
                      onClick={() => setMuted(!muted)}
                      type="button"
                    >
                      {muted ? (
                        <VolumeX size={18} />
                      ) : (
                        <Volume2 size={18} />
                      )}
                    </button>

                  </div>

                </div>

              </div>

              {/* STATUS */}
              <div className="audio-status">

                <CheckCircle2 size={18} />

                <div>
                  <strong>
                    Community verified
                  </strong>

                  <span>
                    Reviewed by heritage contributors
                  </span>
                </div>

              </div>

            </div>

            {/* DETAILS */}
            <div className="audio-section">

              <div className="audio-heading">

                <div className="audio-number">
                  02
                </div>

                <div>
                  <h2>
                    Recording details
                  </h2>

                  <p>
                    Context helps future generations understand
                    this recording.
                  </p>
                </div>

              </div>

              <div className="audio-detail-grid">

                <div className="audio-detail">

                  <Languages size={19} />

                  <div>
                    <span>
                      LANGUAGE
                    </span>

                    <strong>
                      Twi
                    </strong>
                  </div>

                </div>

                <div className="audio-detail">

                  <MapPin size={19} />

                  <div>
                    <span>
                      LOCATION
                    </span>

                    <strong>
                      Kumasi, Ghana
                    </strong>
                  </div>

                </div>

                <div className="audio-detail">

                  <UserRound size={19} />

                  <div>
                    <span>
                      SPEAKER
                    </span>

                    <strong>
                      Community contributor
                    </strong>
                  </div>

                </div>

                <div className="audio-detail">

                  <Clock3 size={19} />

                  <div>
                    <span>
                      DURATION
                    </span>

                    <strong>
                      00:07
                    </strong>
                  </div>

                </div>

              </div>

              <label className="audio-label">
                What is being spoken?

                <input
                  defaultValue="Kente"
                  placeholder="Enter the word or phrase"
                />
              </label>

              <label className="audio-label">
                Meaning or cultural context

                <textarea
                  rows="4"
                  defaultValue="A traditional term associated with Kente textile and Ghanaian cultural heritage."
                  placeholder="Explain the meaning or context..."
                />
              </label>

            </div>

            {/* CONTRIBUTION */}
            <div className="audio-section">

              <div className="audio-heading">

                <div className="audio-number">
                  03
                </div>

                <div>
                  <h2>
                    Contribution information
                  </h2>

                  <p>
                    Tell the archive where this recording came from.
                  </p>
                </div>

              </div>

              <label className="audio-label">
                Recorded by

                <input
                  placeholder="Name or community"
                  defaultValue="Kumasi Heritage Community"
                />
              </label>

              <label className="audio-label">
                Additional notes

                <textarea
                  rows="4"
                  placeholder="Add any additional information..."
                />
              </label>

              <label className="audio-permission">

                <input
                  type="checkbox"
                  defaultChecked
                />

                <span>
                  I have permission to share this recording
                  with the HeritageLens community.
                </span>

              </label>

            </div>

          </div>

          {/* SIDEBAR */}
          <aside className="audio-sidebar">

            {/* HERITAGE */}
            <div className="audio-side-card">

              <span className="small-label">
                CONNECTED HERITAGE
              </span>

              <div className="audio-heritage">

                <div className="audio-heritage-image">
                  🧵
                </div>

                <div>

                  <span>
                    TRADITIONAL CRAFT
                  </span>

                  <h3>
                    Kente Textile
                  </h3>

                  <p>
                    Kumasi, Ghana
                  </p>

                </div>

              </div>

            </div>

            {/* LANGUAGE */}
            <div className="audio-side-card">

              <div className="audio-side-title">

                <Languages size={20} />

                <h3>
                  Language preservation
                </h3>

              </div>

              <p className="audio-side-text">
                Audio contributions help preserve pronunciation,
                vocabulary and oral traditions that may otherwise
                disappear over generations.
              </p>

              <div className="language-badge">
                <span>TW</span>

                <div>
                  <strong>
                    Twi
                  </strong>

                  <small>
                    Akan language family
                  </small>
                </div>
              </div>

            </div>

            {/* VERIFICATION */}
            <div className="audio-side-card">

              <div className="audio-side-title">

                <ShieldCheck size={20} />

                <h3>
                  Verification
                </h3>

              </div>

              <div className="audio-verification">

                <div className="audio-verification-item done">

                  <span>
                    ✓
                  </span>

                  <div>
                    <strong>
                      Recording submitted
                    </strong>

                    <small>
                      Contribution received
                    </small>
                  </div>

                </div>

                <div className="audio-verification-item done">

                  <span>
                    ✓
                  </span>

                  <div>
                    <strong>
                      Community checked
                    </strong>

                    <small>
                      Cultural context verified
                    </small>
                  </div>

                </div>

                <div className="audio-verification-item">

                  <span>
                    3
                  </span>

                  <div>
                    <strong>
                      Archive approved
                    </strong>

                    <small>
                      Added to heritage record
                    </small>
                  </div>

                </div>

              </div>

            </div>

            {/* TIP */}
            <div className="audio-tip">

              <Sparkles size={20} />

              <div>

                <strong>
                  Preserve the voice
                </strong>

                <p>
                  Short recordings of words, names, songs and
                  stories can become valuable cultural archives.
                </p>

              </div>

            </div>

          </aside>

        </section>

      </main>
    </div>
  );
}

export default UploadAudio;