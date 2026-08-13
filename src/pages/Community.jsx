import { useState } from "react";
import Navbar from "../components/Navbar";
import {
  Search,
  Heart,
  MessageCircle,
  Share2,
  Plus,
  ShieldCheck,
  MoreHorizontal,
  Image,
  Video,
  Send,
  X,
  Globe,
  Camera,
} from "lucide-react";

const posts = [
  {
    id: 1,
    user: "Ama Mensah",
    username: "@amensk",
    location: "Kumasi, Ghana",
    avatar: "AM",
    verified: true,
    time: "18 min ago",
    category: "TRADITION",
    title: "The story behind this Kente pattern",
    text:
      "This pattern represents unity and community. Different colors and arrangements can carry different meanings depending on the occasion.",
    media: "🧵",
    mediaType: "image",
    likes: 128,
    comments: 24,
  },
  {
    id: 2,
    user: "Riya Sharma",
    username: "@riyaheritage",
    location: "Kerala, India",
    avatar: "RS",
    verified: true,
    time: "42 min ago",
    category: "FOOD HERITAGE",
    title: "A recipe that deserves to be remembered",
    text:
      "My family still prepares this traditional dish during festivals. Adding this here so others from Kerala can share their variations.",
    media: "🍲",
    mediaType: "image",
    likes: 94,
    comments: 17,
  },
];

function Community() {
  const [liked, setLiked] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [activeTab, setActiveTab] = useState("For you");
  const [commentPost, setCommentPost] = useState(null);
  const [comments, setComments] = useState({});
  const [newComment, setNewComment] = useState("");

  const toggleLike = (id) => {
    setLiked((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const addComment = () => {
    if (!newComment.trim() || !commentPost) return;

    setComments((prev) => ({
      ...prev,
      [commentPost]: [
        ...(prev[commentPost] || []),
        newComment.trim(),
      ],
    }));

    setNewComment("");
  };

  return (
    <>
      <Navbar />

      <main className="community-page">

        {/* HEADER */}

        <section className="community-top">

          <div>
            <div className="community-eyebrow">
              HERITAGE COMMUNITY
            </div>

            <h1>
              Learn from people.
              <br />
              Contribute what you know.
            </h1>

            <p>
              A community space where people can share
              cultural traditions, discoveries, images,
              videos and missing heritage details.
            </p>
          </div>

          <button
            className="share-heritage-btn"
            onClick={() => setShowCreate(true)}
          >
            <Plus size={18} />
            Share heritage
          </button>

        </section>


        {/* COMMUNITY STATS */}

        <section className="community-stats">

          <div>
            <strong>24.8K</strong>
            <span>Community members</span>
          </div>

          <div>
            <strong>8.4K</strong>
            <span>Heritage contributions</span>
          </div>

          <div>
            <strong>126</strong>
            <span>Countries represented</span>
          </div>

          <div>
            <strong>4.9K</strong>
            <span>Items verified</span>
          </div>

        </section>


        <div className="community-main">

          {/* FEED */}

          <section className="community-feed">

            <div className="community-search">

              <Search size={18} />

              <input
                placeholder="Search heritage, traditions, places..."
              />

            </div>


            {/* TABS */}

            <div className="community-tabs">

              {["For you", "Trending", "Local", "Questions"].map(
                (tab) => (
                  <button
                    key={tab}
                    className={
                      activeTab === tab
                        ? "community-tab-active"
                        : ""
                    }
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                )
              )}

            </div>


            {/* CREATE QUICK POST */}

            <div
              className="quick-post"
              onClick={() => setShowCreate(true)}
            >

              <div className="quick-avatar">
                ME
              </div>

              <span>
                Share something about your heritage...
              </span>

              <div className="quick-icons">
                <Image size={18} />
                <Video size={18} />
              </div>

            </div>


            {/* POSTS */}

            {posts.map((post) => (

              <article
                className="heritage-post"
                key={post.id}
              >

                <div className="post-top">

                  <div className="post-avatar">
                    {post.avatar}
                  </div>

                  <div className="post-user-info">

                    <div className="post-name">

                      {post.user}

                      {post.verified && (
                        <ShieldCheck
                          size={15}
                          className="verified"
                        />
                      )}

                    </div>

                    <div className="post-meta">
                      {post.username} · {post.time}
                    </div>

                    <div className="post-location">
                      <Globe size={12} />
                      {post.location}
                    </div>

                  </div>

                  <button className="post-menu">
                    <MoreHorizontal size={20} />
                  </button>

                </div>


                <div className="post-category">
                  {post.category}
                </div>


                <h2 className="post-title">
                  {post.title}
                </h2>


                <p className="post-description">
                  {post.text}
                </p>


                {/* MEDIA */}

                <div className="post-media">

                  <div className="media-content">
                    {post.media}
                  </div>

                  {post.mediaType === "image" && (
                    <div className="media-label">
                      <Camera size={13} />
                      Community photo
                    </div>
                  )}

                </div>


                {/* ACTIONS */}

                <div className="post-actions">

                  <button
                    className={
                      liked.includes(post.id)
                        ? "post-action liked"
                        : "post-action"
                    }
                    onClick={() => toggleLike(post.id)}
                  >
                    <Heart
                      size={18}
                      fill={
                        liked.includes(post.id)
                          ? "currentColor"
                          : "none"
                      }
                    />

                    {post.likes +
                      (liked.includes(post.id) ? 1 : 0)}
                  </button>


                  <button
                    className="post-action"
                    onClick={() =>
                      setCommentPost(post.id)
                    }
                  >
                    <MessageCircle size={18} />
                    {post.comments +
                      (comments[post.id]?.length || 0)}
                  </button>


                  <button className="post-action">
                    <Share2 size={18} />
                    Share
                  </button>

                </div>


                {/* COMMENTS */}

                {commentPost === post.id && (

                  <div className="comment-area">

                    <div className="comment-input">

                      <input
                        value={newComment}
                        onChange={(e) =>
                          setNewComment(e.target.value)
                        }
                        placeholder="Add your knowledge..."
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            addComment();
                          }
                        }}
                      />

                      <button onClick={addComment}>
                        <Send size={16} />
                      </button>

                    </div>


                    {(comments[post.id] || []).map(
                      (comment, index) => (
                        <div
                          className="user-comment"
                          key={index}
                        >
                          <div>ME</div>
                          <span>{comment}</span>
                        </div>
                      )
                    )}

                  </div>

                )}

              </article>

            ))}

          </section>


          {/* RIGHT SIDEBAR */}

          <aside className="community-right">


            {/* CONTRIBUTION CARD */}

            <div className="community-panel contribution-panel">

              <span className="panel-label">
                HELP COMPLETE THE ARCHIVE
              </span>

              <h2>
                Something missing?
              </h2>

              <p>
                Add a photo, video, name, location or
                detail that isn't currently listed.
              </p>

              <button
                onClick={() => setShowCreate(true)}
              >
                <Plus size={16} />
                Add details
              </button>

            </div>


            {/* TRENDING */}

            <div className="community-panel">

              <span className="panel-label">
                TRENDING
              </span>

              <h3>
                Popular this week
              </h3>

              <div className="trend-item">
                <strong>#TextileHeritage</strong>
                <span>2,481 contributions</span>
              </div>

              <div className="trend-item">
                <strong>#TraditionalFood</strong>
                <span>1,920 contributions</span>
              </div>

              <div className="trend-item">
                <strong>#EndangeredLanguages</strong>
                <span>1,104 contributions</span>
              </div>

              <div className="trend-item">
                <strong>#HeritageArchitecture</strong>
                <span>892 contributions</span>
              </div>

            </div>


            {/* 3D DISCUSSION */}

            <div className="community-panel three-d-panel">

              <span className="panel-label">
                COMMUNITY LAB
              </span>

              <div className="three-d-object">
                🏺
              </div>

              <h3>
                What do you know about this object?
              </h3>

              <p>
                18 people have contributed details
                about this traditional artifact.
              </p>

              <button
                onClick={() =>
                  setCommentPost(1)
                }
              >
                Join discussion
                <MessageCircle size={15} />
              </button>

            </div>


            {/* GUIDELINES */}

            <div className="community-panel">

              <span className="panel-label">
                TRUST & SAFETY
              </span>

              <div className="guideline">
                ✓ Community sourced
              </div>

              <div className="guideline">
                ✓ Verified information
              </div>

              <div className="guideline">
                ✓ Respect cultural ownership
              </div>

            </div>

          </aside>

        </div>


        {/* CREATE MODAL */}

        {showCreate && (

          <div
            className="create-overlay"
            onClick={() => setShowCreate(false)}
          >

            <div
              className="create-modal"
              onClick={(e) => e.stopPropagation()}
            >

              <div className="modal-header">

                <div>
                  <span>NEW CONTRIBUTION</span>
                  <h2>Add to heritage</h2>
                </div>

                <button
                  onClick={() => setShowCreate(false)}
                >
                  <X size={20} />
                </button>

              </div>


              <textarea
                placeholder="What would you like to add or share?"
              />


              <div className="upload-options">

                <button>
                  <Image size={20} />
                  Photo
                </button>

                <button>
                  <Video size={20} />
                  Video
                </button>

                <button>
                  <Camera size={20} />
                  Scan
                </button>

              </div>


              <div className="details-fields">

                <input placeholder="Heritage name" />

                <input placeholder="Country / region" />

                <input placeholder="Source or additional details" />

              </div>


              <button
                className="publish-button"
                onClick={() => setShowCreate(false)}
              >
                Publish contribution
              </button>

            </div>

          </div>

        )}

      </main>
    </>
  );
}

export default Community;