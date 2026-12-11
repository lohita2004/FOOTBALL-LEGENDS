
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Trophy,
  Globe,
  Menu,
  X,
  ArrowUpRight,
  ArrowLeft,
  Target,
  Shield,
  Settings,
} from "lucide-react";
import Admin from "./Admin";
import "./App.css";

const playerList = [
  {
    id: 1,
    name: "Lionel Messi",
    country: "Argentina",
    flag: "🇦🇷",
    position: "Forward",
    goals: "850+",
    caps: "190",
    number: "10",
    wiki: "Lionel Messi",
    initials: "LM",
    born: "24 June 1987",
    career: "2003 – Present",
    achievements: ["8 Ballon d'Or awards", "2022 FIFA World Cup", "4 UEFA Champions League titles"],
    description: "A magical playmaker known for his incredible dribbling, vision and finishing.",
  },
  {
    id: 2,
    name: "Cristiano Ronaldo",
    country: "Portugal",
    flag: "🇵🇹",
    position: "Forward",
    goals: "950+",
    caps: "220",
    number: "7",
    wiki: "Cristiano Ronaldo",
    initials: "CR",
    born: "5 February 1985",
    career: "2002 – Present",
    achievements: ["5 Ballon d'Or awards", "UEFA Euro 2016", "5 UEFA Champions League titles"],
    description: "A legendary goal scorer celebrated for his athleticism, dedication and longevity.",
  },
  {
    id: 3,
    name: "Pelé",
    country: "Brazil",
    flag: "🇧🇷",
    position: "Forward",
    goals: "700+",
    caps: "92",
    number: "10",
    wiki: "Pelé",
    initials: "PE",
    born: "23 October 1940",
    career: "1956 – 1977",
    achievements: ["3 FIFA World Cups", "1958 World Cup Golden Ball", "Brazilian football icon"],
    description: "The Brazilian icon who became a global symbol of football excellence.",
  },
  {
    id: 4,
    name: "Diego Maradona",
    country: "Argentina",
    flag: "🇦🇷",
    position: "Midfielder",
    goals: "300+",
    caps: "91",
    number: "10",
    wiki: "Diego Maradona",
    initials: "DM",
    born: "30 October 1960",
    career: "1976 – 1997",
    achievements: ["1986 FIFA World Cup", "1986 World Cup Golden Ball", "Napoli legend"],
    description: "A gifted football genius remembered for his extraordinary control and creativity.",
  },
  {
    id: 5,
    name: "Zinedine Zidane",
    country: "France",
    flag: "🇫🇷",
    position: "Midfielder",
    goals: "125+",
    caps: "108",
    number: "10",
    wiki: "Zinedine Zidane",
    initials: "ZZ",
    born: "23 June 1972",
    career: "1989 – 2006",
    achievements: ["1998 FIFA World Cup", "Euro 2000", "1998 Ballon d'Or"],
    description: "A graceful midfielder known for his technique, elegance and big-game performances.",
  },
  {
    id: 6,
    name: "Ronaldo Nazário",
    country: "Brazil",
    flag: "🇧🇷",
    position: "Forward",
    goals: "400+",
    caps: "98",
    number: "9",
    wiki: "Ronaldo (Brazilian footballer)",
    initials: "RN",
    born: "18 September 1976",
    career: "1993 – 2011",
    achievements: ["2 FIFA World Cups", "2 Ballon d'Or awards", "2002 World Cup Golden Boot"],
    description: "One of the most explosive strikers football has ever seen.",
  },
  {
    id: 7,
    name: "Johan Cruyff",
    country: "Netherlands",
    flag: "🇳🇱",
    position: "Forward",
    goals: "300+",
    caps: "48",
    number: "14",
    wiki: "Johan Cruyff",
    initials: "JC",
    born: "25 April 1947",
    career: "1964 – 1984",
    achievements: ["3 Ballon d'Or awards", "1974 World Cup runner-up", "3 European Cups"],
    description: "A football revolutionary whose ideas transformed the modern game.",
  },
  {
    id: 8,
    name: "Ronaldinho",
    country: "Brazil",
    flag: "🇧🇷",
    position: "Forward",
    goals: "280+",
    caps: "97",
    number: "10",
    wiki: "Ronaldinho",
    initials: "RG",
    born: "21 March 1980",
    career: "1998 – 2015",
    achievements: ["2002 FIFA World Cup", "2005 Ballon d'Or", "2006 UEFA Champions League"],
    description: "A joyful entertainer famous for his creativity, tricks and magical skills.",
  },
  {
    id: 9,
    name: "Franz Beckenbauer",
    country: "Germany",
    flag: "🇩🇪",
    position: "Defender",
    goals: "100+",
    caps: "103",
    number: "5",
    wiki: "Franz Beckenbauer",
    initials: "FB",
    born: "11 September 1945",
    career: "1964 – 1983",
    achievements: ["1974 FIFA World Cup", "2 Ballon d'Or awards", "3 European Cups"],
    description: "The legendary defender who redefined the sweeper role in football.",
  },
  {
    id: 10,
    name: "Andrés Iniesta",
    country: "Spain",
    flag: "🇪🇸",
    position: "Midfielder",
    goals: "80+",
    caps: "131",
    number: "8",
    wiki: "Andrés Iniesta",
    initials: "AI",
    born: "11 May 1984",
    career: "2002 – 2024",
    achievements: ["2010 FIFA World Cup", "2 UEFA European Championships", "4 UEFA Champions League titles"],
    description: "A midfield maestro known for his intelligence, composure and decisive moments.",
  },
];

function PlayerCard({ player, index, onSelect }) {
  const [photo, setPhoto] = useState("");
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    let active = true;

    async function getPlayerImage() {
      try {
        const response = await fetch(
          `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(player.wiki)}`
        );

        if (!response.ok) throw new Error("Image unavailable");

        const data = await response.json();
        const imageUrl = data.thumbnail?.source || data.originalimage?.source;

        if (active && imageUrl) setPhoto(imageUrl);
        else if (active) setImageFailed(true);
      } catch {
        if (active) setImageFailed(true);
      }
    }

    getPlayerImage();

    return () => {
      active = false;
    };
  }, [player.wiki]);

  return (
    <article
      className="player-card"
      onClick={() => onSelect(player)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") onSelect(player);
      }}
    >
      <div className="player-art">
        <span className="player-number">{String(index + 1).padStart(2, "0")}</span>

        {!imageFailed && photo ? (
          <img
            className="player-photo"
            src={photo}
            alt={player.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="player-initials">{player.initials}</div>
        )}

        <span className="player-flag">{player.flag}</span>
        <span className="player-position">{player.position}</span>
      </div>

      <div className="player-info">
        <p className="player-country">{player.country}</p>
        <h3>{player.name}</h3>
        <p className="player-description">{player.description}</p>

        <div className="player-stats">
          <div><strong>{player.goals}</strong><span>Goals</span></div>
          <div><strong>{player.caps}</strong><span>Caps</span></div>
          <div><strong>#{player.number}</strong><span>Shirt</span></div>
        </div>

        <p className="view-profile">VIEW PROFILE <ArrowUpRight size={15} /></p>
      </div>
    </article>
  );
}

function PlayerDetails({ player, onBack }) {
  const [photo, setPhoto] = useState("");
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    let active = true;

    async function getImage() {
      try {
        const response = await fetch(
          `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(player.wiki)}`
        );

        if (!response.ok) throw new Error("Image unavailable");

        const data = await response.json();
        const imageUrl = data.originalimage?.source || data.thumbnail?.source;

        if (active && imageUrl) setPhoto(imageUrl);
        else if (active) setImageFailed(true);
      } catch {
        if (active) setImageFailed(true);
      }
    }

    getImage();

    return () => {
      active = false;
    };
  }, [player.wiki]);

  return (
    <section className="details-page">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={18} /> Back to all legends
      </button>

      <div className="details-hero">
        <div className="details-photo">
          {!imageFailed && photo ? (
            <img src={photo} alt={player.name} />
          ) : (
            <div className="details-initials">{player.initials}</div>
          )}
        </div>

        <div className="details-content">
          <p className="eyebrow">FOOTBALL LEGEND</p>
          <h1>{player.name}</h1>
          <p className="details-country">{player.flag} {player.country}</p>
          <p className="details-description">{player.description}</p>

          <div className="details-stats">
            <div><Target size={20} /><strong>{player.goals}</strong><span>Career Goals</span></div>
            <div><Globe size={20} /><strong>{player.caps}</strong><span>International Caps</span></div>
            <div><Shield size={20} /><strong>{player.position}</strong><span>Position</span></div>
          </div>
        </div>
      </div>

      <div className="details-information">
        <div className="details-box">
          <p className="eyebrow">PLAYER INFORMATION</p>
          <h2>Career Overview</h2>
          {[
            ["Full Name", player.name],
            ["Nationality", player.country],
            ["Position", player.position],
            ["Date of Birth", player.born],
            ["Career", player.career],
            ["Shirt Number", `#${player.number}`],
          ].map(([label, value]) => (
            <div className="info-row" key={label}>
              <span>{label}</span><strong>{value}</strong>
            </div>
          ))}
        </div>

        <div className="details-box achievements-box">
          <p className="eyebrow">CAREER HIGHLIGHTS</p>
          <h2>Major Achievements</h2>
          {player.achievements.map((achievement, index) => (
            <div className="achievement-item" key={index}>
              <Trophy size={19} /><span>{achievement}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function App() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [adminMode, setAdminMode] = useState(
    window.location.pathname === "/admin"
  );

  useEffect(() => {
    function handleHistory() {
      setAdminMode(window.location.pathname === "/admin");
      setSelectedPlayer(null);
    }

    window.addEventListener("popstate", handleHistory);
    return () => window.removeEventListener("popstate", handleHistory);
  }, []);

  const filters = ["All", "Forward", "Midfielder", "Defender"];

  const filteredPlayers = useMemo(() => {
    return playerList.filter((player) => {
      const matchesSearch =
        player.name.toLowerCase().includes(search.toLowerCase()) ||
        player.country.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        activeFilter === "All" || player.position === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [search, activeFilter]);

  function navigate(path) {
    window.history.pushState({}, "", path);
    setAdminMode(path === "/admin");
    setSelectedPlayer(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openPlayer(player) {
    setSelectedPlayer(player);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closePlayer() {
    setSelectedPlayer(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (adminMode) {
    return <Admin />;
  }

  return (
    <div className="app-shell">
      <header className="navbar">
        <a
          href="/"
          className="brand"
          onClick={(event) => {
            event.preventDefault();
            navigate("/");
          }}
        >
          <span className="brand-icon"><Trophy size={21} /></span>
          <span>FOOTBALL<span className="brand-gold"> LEGENDS</span></span>
        </a>

        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#legends" onClick={() => setMenuOpen(false)}>Legends</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        </nav>

        <button className="nav-button" onClick={() => navigate("/admin")}>
          <Settings size={16} /> Admin Dashboard
        </button>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        {selectedPlayer ? (
          <PlayerDetails player={selectedPlayer} onBack={closePlayer} />
        ) : (
          <>
            <section className="hero" id="home">
              <div className="hero-content">
                <p className="eyebrow"><span></span> THE BEAUTIFUL GAME</p>
                <h1>THE GREATEST<br /><span>OF ALL TIME.</span></h1>
                <p className="hero-copy">
                  Celebrating the extraordinary players who changed football
                  forever. Discover the stories, records and legacy of the
                  game's greatest legends.
                </p>
                <a href="#legends" className="hero-button">
                  Discover the legends <ArrowUpRight size={18} />
                </a>
                <div className="hero-stats">
                  <div><strong>10</strong><span>LEGENDS</span></div>
                  <div><strong>100+</strong><span>YEARS OF HISTORY</span></div>
                  <div><strong>1</strong><span>BEAUTIFUL GAME</span></div>
                </div>
              </div>

              <div className="hero-side">
                <div className="hero-circle">
                  <Trophy size={90} strokeWidth={1} />
                  <span>LEGENDS NEVER DIE</span>
                </div>
                <p className="hero-side-caption">EST. 2026 · FOOTBALL HISTORY</p>
              </div>
            </section>

            <section className="legends-section" id="legends">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">THE ICONS</p>
                  <h2>Meet the <span>Legends.</span></h2>
                  <p className="section-description">
                    Ten extraordinary names. One beautiful game.
                  </p>
                </div>
                <div className="player-count">
                  <Trophy size={18} /><span>TOP 10 PLAYERS</span>
                </div>
              </div>

              <div className="filter-bar">
                <div className="search-box">
                  <Search size={18} />
                  <input
                    type="text"
                    placeholder="Search player or country..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </div>

                <div className="filter-buttons">
                  {filters.map((filter) => (
                    <button
                      key={filter}
                      className={activeFilter === filter ? "filter-active" : ""}
                      onClick={() => setActiveFilter(filter)}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              <div className="player-grid">
                {filteredPlayers.length > 0 ? (
                  filteredPlayers.map((player) => (
                    <PlayerCard
                      key={player.id}
                      player={player}
                      index={playerList.findIndex((item) => item.id === player.id)}
                      onSelect={openPlayer}
                    />
                  ))
                ) : (
                  <div className="no-results">
                    <Search size={30} />
                    <h3>No players found</h3>
                    <p>Try another player name or country.</p>
                  </div>
                )}
              </div>
            </section>

            <section className="quote-section" id="about">
              <Globe size={28} />
              <p className="eyebrow">MORE THAN A GAME</p>
              <h2>
                "Some people believe football is a matter of life and death.
                I am very disappointed with that attitude."
              </h2>
              <span>— BILL SHANKLY</span>
            </section>
          </>
        )}
      </main>

      <footer className="footer">
        <a href="/" className="brand" onClick={(event) => {
          event.preventDefault();
          navigate("/");
        }}>
          <span className="brand-icon"><Trophy size={18} /></span>
          <span>FOOTBALL<span className="brand-gold"> LEGENDS</span></span>
        </a>
        <p>Celebrating the legends who made history.</p>
        <span className="footer-copy">© 2026 FOOTBALL LEGENDS</span>
      </footer>
    </div>
  );
}

export default App;
