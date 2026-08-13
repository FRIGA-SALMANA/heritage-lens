import { useState } from "react";
import Navbar from "../components/Navbar";
import {
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  BrainCircuit,
  MapPin,
  CalendarDays,
  UserRound,
  Image as ImageIcon,
  ChevronRight,
  Info,
  XCircle,
} from "lucide-react";

import kenteImage from "../assets/kente.jpg";

function Verification() {
  const [verified, setVerified] = useState(false);

  return (
    <div className="app-container">
      <Navbar />

      <main className="page verification-page">

        {/* HEADER */}
        <section className="verification-header">

          <div>
            <span className="small-label">
              HERITAGE VERIFICATION
            </span>

            <h1>
              Protect the quality
              <br />
              <span>of the archive.</span>
            </h1>

            <p>
              Review community contributions, examine supporting
              evidence and help keep the HeritageLens archive
              accurate and trustworthy.
            </p>
          </div>

          <div className="verification-stat">

            <ShieldCheck size={21} />

            <div>
              <strong>284</strong>
              <span>contributions reviewed</span>
            </div>

          </div>

        </section>

        {/* PROGRESS */}
        <section className="verification-progress">

          <div className="progress-step active">
            <span>1</span>
            <div>
              <strong>Submitted</strong>
              <small>Contribution received</small>
            </div>
          </div>

          <div className="progress-line active" />

          <div className="progress-step active">
            <span>2</span>
            <div>
              <strong>AI checked</strong>
              <small>Evidence analyzed</small>
            </div>
          </div>

          <div className="progress-line" />

          <div
            className={`progress-step ${
              verified ? "active" : ""
            }`}
          >
            <span>3</span>
            <div>
              <strong>Community</strong>
              <small>Human verification</small>
            </div>
          </div>

          <div className="progress-line" />

          <div
            className={`progress-step ${
              verified ? "active" : ""
            }`}
          >
            <span>4</span>
            <div>
              <strong>Verified</strong>
              <small>Archive approved</small>
            </div>
          </div>

        </section>

        {/* MAIN */}
        <section className="verification-layout">

          {/* LEFT */}
          <div className="verification-main">

            <div className="review-card">

              <div className="review-card-header">

                <div className="review-title">

                  <div className="review-icon">
                    <ShieldCheck size={23} />
                  </div>

                  <div>
                    <span className="review-label">
                      CONTRIBUTION #284
                    </span>

                    <h2>
                      Kente Textile
                    </h2>

                    <p>
                      Traditional Craft · Ghana
                    </p>
                  </div>

                </div>

                <span
                  className={
                    verified
                      ? "review-status verified"
                      : "review-status pending"
                  }
                >
                  {verified
                    ? "✓ Verified"
                    : "● Awaiting review"}
                </span>

              </div>

              {/* IMAGE */}
              <div className="verification-image">

                <img
                  src={kenteImage}
                  alt="Kente textile contribution"
                />

                <div className="image-overlay">

                  <span>
                    <ImageIcon size={14} />
                    Community photo
                  </span>

                </div>

              </div>

              {/* DESCRIPTION */}
              <div className="submitted-description">

                <span className="review-label">
                  CONTRIBUTOR DESCRIPTION
                </span>

                <blockquote>
                  “Traditional Kente worn during a cultural
                  celebration in Kumasi.”
                </blockquote>

              </div>

              {/* DETAILS */}
              <div className="submission-details">

                <div className="submission-detail">

                  <MapPin size={18} />

                  <div>
                    <span>LOCATION</span>
                    <strong>Kumasi, Ghana</strong>
                  </div>

                </div>

                <div className="submission-detail">

                  <CalendarDays size={18} />

                  <div>
                    <span>SUBMITTED</span>
                    <strong>August 12, 2026</strong>
                  </div>

                </div>

                <div className="submission-detail">

                  <UserRound size={18} />

                  <div>
                    <span>CONTRIBUTOR</span>
                    <strong>Community Keeper</strong>
                  </div>

                </div>

              </div>

            </div>

            {/* AI ANALYSIS */}
            <div className="ai-review-card">

              <div className="ai-review-header">

                <div className="ai-review-icon">
                  <BrainCircuit size={22} />
                </div>

                <div>
                  <span className="review-label">
                    AI ASSISTED REVIEW
                  </span>

                  <h2>
                    Heritage evidence analysis
                  </h2>
                </div>

                <div className="confidence-score">
                  <strong>87%</strong>
                  <span>confidence</span>
                </div>

              </div>

              <div className="confidence-bar">

                <div
                  className="confidence-fill"
                  style={{ width: "87%" }}
                />

              </div>

              <div className="ai-findings">

                <div className="finding positive">

                  <CheckCircle2 size={17} />

                  <div>
                    <strong>
                      Heritage match detected
                    </strong>

                    <span>
                      Visual characteristics are consistent
                      with Kente textile traditions.
                    </span>
                  </div>

                </div>

                <div className="finding positive">

                  <CheckCircle2 size={17} />

                  <div>
                    <strong>
                      Location is plausible
                    </strong>

                    <span>
                      Kumasi is associated with Kente
                      production and cultural practice.
                    </span>
                  </div>

                </div>

                <div className="finding warning">

                  <AlertCircle size={17} />

                  <div>
                    <strong>
                      Additional context recommended
                    </strong>

                    <span>
                      The specific ceremony and date have
                      not yet been independently confirmed.
                    </span>
                  </div>

                </div>

              </div>

              <div className="ai-disclaimer">

                <Info size={15} />

                <span>
                  AI recommendations assist reviewers but do
                  not replace community knowledge or human
                  verification.
                </span>

              </div>

            </div>

            {/* DECISION */}
            <div className="decision-card">

              <div>

                <span className="review-label">
                  COMMUNITY DECISION
                </span>

                <h2>
                  Is this contribution accurate?
                </h2>

                <p>
                  Your review will become part of the
                  contribution's verification history.
                </p>

              </div>

              <div className="decision-actions">

                <button
                  className="verify-button-large"
                  onClick={() => setVerified(true)}
                  type="button"
                >
                  <CheckCircle2 size={18} />
                  Verify contribution
                </button>

                <button
                  className="reject-button"
                  type="button"
                >
                  <XCircle size={18} />
                  Request changes
                </button>

              </div>

            </div>

          </div>

          {/* SIDEBAR */}
          <aside className="verification-sidebar">

            {/* STATUS */}
            <div className="verification-side-card">

              <span className="review-label">
                VERIFICATION STATUS
              </span>

              <div className="status-large">

                <div
                  className={
                    verified
                      ? "status-circle verified"
                      : "status-circle"
                  }
                >
                  {verified ? (
                    <CheckCircle2 size={24} />
                  ) : (
                    <ShieldCheck size={24} />
                  )}
                </div>

                <div>

                  <strong>
                    {verified
                      ? "Verified"
                      : "Awaiting review"}
                  </strong>

                  <span>
                    {verified
                      ? "Added to verified archive"
                      : "Needs community review"}
                  </span>

                </div>

              </div>

            </div>

            {/* CHECKLIST */}
            <div className="verification-side-card">

              <span className="review-label">
                REVIEW CHECKLIST
              </span>

              <div className="review-checklist">

                <div className="checklist-item done">
                  <span>
                    ✓
                  </span>

                  <div>
                    <strong>
                      Image is clear
                    </strong>

                    <small>
                      Photo can be examined
                    </small>
                  </div>
                </div>

                <div className="checklist-item done">
                  <span>
                    ✓
                  </span>

                  <div>
                    <strong>
                      Heritage identified
                    </strong>

                    <small>
                      Kente textile
                    </small>
                  </div>
                </div>

                <div className="checklist-item done">
                  <span>
                    ✓
                  </span>

                  <div>
                    <strong>
                      Location provided
                    </strong>

                    <small>
                      Kumasi, Ghana
                    </small>
                  </div>
                </div>

                <div className="checklist-item pending">
                  <span>
                    4
                  </span>

                  <div>
                    <strong>
                      Community confirmation
                    </strong>

                    <small>
                      Your review is required
                    </small>
                  </div>
                </div>

              </div>

            </div>

            {/* GUIDELINES */}
            <div className="verification-side-card guidelines">

              <div className="guideline-title">

                <ShieldCheck size={19} />

                <h3>
                  Verification guidelines
                </h3>

              </div>

              <ul>

                <li>
                  Check whether the image matches
                  the claimed heritage.
                </li>

                <li>
                  Consider local and community knowledge.
                </li>

                <li>
                  Request more information when uncertain.
                </li>

                <li>
                  Never rely on AI confidence alone.
                </li>

              </ul>

            </div>

            {/* NEXT */}
            <button className="next-review-button">

              Review another contribution

              <ChevronRight size={17} />

            </button>

          </aside>

        </section>

      </main>
    </div>
  );
}

export default Verification;