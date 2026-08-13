import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Camera,
  Compass,
  Globe,
  Map,
  MessageCircle,
  Trophy,
  ChevronDown,
  Bot,
  Gamepad2,
  Box,
  Clock3,
  PlusCircle,
  Image,
  Video,
  Mic,
  ShieldCheck,
  Download,
  Menu,
  X
} from "lucide-react";

function Navbar() {
  const location = useLocation();

  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const mainLinks = [
    {
      name: "Discover",
      path: "/",
      icon: Compass
    },
    {
      name: "Scan",
      path: "/scan",
      icon: Camera
    },
    {
      name: "Map",
      path: "/map",
      icon: Map
    },
    {
      name: "Community",
      path: "/community",
      icon: MessageCircle
    },
    {
      name: "Passport",
      path: "/passport",
      icon: Trophy
    }
  ];

  const exploreLinks = [
  {
    name: "AI Heritage Guide",
    description: "Ask about cultures & traditions",
    path: "/ai-chat",
    icon: Bot
  },
  {
    name: "Heritage Quiz",
    description: "Test your cultural knowledge",
    path: "/quiz",
    icon: Gamepad2
  },
  {
    name: "3D Experience",
    description: "Explore heritage in 3D",
    path: "/3d",
    icon: Box
  },
  {
    name: "Then → Now",
    description: "See heritage across time",
    path: "/then-now",
    icon: Clock3
  }
];

const contributionLinks = [
  {
    name: "Add Heritage",
    description: "Share something missing",
    path: "/add-heritage",
    icon: PlusCircle
  },
  {
    name: "Upload Photo",
    description: "Add a heritage image",
    path: "/upload-photo",
    icon: Image
  },
  {
    name: "Upload Video",
    description: "Share a cultural story",
    path: "/upload-video",
    icon: Video
  },
  {
    name: "Upload Audio",
    description: "Share sounds & music",
    path: "/upload-audio",
    icon: Mic
  }
];

const communityLinks = [
  {
    name: "Heritage Verification",
    description: "Help keep discoveries trusted",
    path: "/verification",
    icon: ShieldCheck
  },
  {
    name: "Offline Heritage",
    description: "Explore without internet",
    path: "/offline",
    icon: Download
  }
];

  const renderLink = (item) => {
    const Icon = item.icon;

    return (
      <Link
        key={item.path}
        to={item.path}
        className={
          location.pathname === item.path
            ? "dropdown-link active-dropdown"
            : "dropdown-link"
        }
        onClick={() => {
          setMoreOpen(false);
          setMobileOpen(false);
        }}
      >
        <div className="dropdown-icon">
  <Icon size={16} />
</div>

<div className="dropdown-text">
  <strong>{item.name}</strong>
  <small>{item.description}</small>
</div>
      </Link>
    );
  };

  return (
    <header className="navbar">

      <Link to="/" className="logo">
        <span className="logo-mark">✦</span>
        <span>HeritageLens</span>
      </Link>

      <nav
        className={
          mobileOpen
            ? "nav-links mobile-open"
            : "nav-links"
        }
      >

        {mainLinks.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={
                location.pathname === item.path
                  ? "nav-link active"
                  : "nav-link"
              }
            >
              <Icon size={16} />
              {item.name}
            </Link>
          );
        })}

        {/* MORE */}

        <div className="more-wrapper">

          <button
            className="nav-link more-button"
            onClick={() => setMoreOpen(!moreOpen)}
          >
            More
            <ChevronDown
              size={15}
              className={
                moreOpen ? "rotate-icon" : ""
              }
            />
          </button>

          {moreOpen && (

            <div className="more-menu">

              <div className="menu-section-title">
                EXPLORE
              </div>

              {exploreLinks.map(renderLink)}

              <div className="menu-divider" />

              <div className="menu-section-title">
                CONTRIBUTE
              </div>

              {contributionLinks.map(renderLink)}

              <div className="menu-divider" />

              <div className="menu-section-title">
                COMMUNITY
              </div>

              {communityLinks.map(renderLink)}

            </div>

          )}

        </div>

      </nav>

      <div className="nav-right">

        <button className="language-button">
          <Globe size={16} />
          English
        </button>

        <button
          className="mobile-menu"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <X size={22} />
          ) : (
            <Menu size={22} />
          )}
        </button>

      </div>

    </header>
  );
}

export default Navbar;