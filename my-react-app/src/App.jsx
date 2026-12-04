import { useState } from "react";
import "./App.css";

const COLORS = [
  { name: "Blue", value: "#4a3aff" },
  { name: "Orange", value: "#ff6b22" },
  { name: "Pink", value: "#e8369a" },
  { name: "Teal", value: "#00a389" },
];

const SKILLS = [
  { name: "React", level: 70 },
  { name: "JavaScript", level: 75 },
  { name: "HTML & CSS", level: 85 },
  { name: "Git & GitHub", level: 65 },
];

const GAMES = [
  { name: "Mobile Legends", genre: "MOBA", hours: "2,000+ hours", role: "Jungler" },
  { name: "Valorant", genre: "FPS", hours: "500+ hours", role: "Duelist" },
  { name: "Minecraft", genre: "Sandbox", hours: "800+ hours", role: "Builder" },
  { name: "Genshin Impact", genre: "Action RPG", hours: "600+ hours", role: "Main DPS" },
];

const BANNER = "Player one is ready ★ Level 5 ★ Now building in React ★";

function App() {
  const [accent, setAccent] = useState(COLORS[0].value);
  const [selectedGame, setSelectedGame] = useState(GAMES[0]);

  return (
    <div className="app" style={{ "--accent": accent }}>
      {/* Scrolling banner */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[1, 2, 3, 4].map((n) => (
            <span key={n}>{BANNER}</span>
          ))}
        </div>
      </div>

      <main className="layout">
        {/* Name card */}
        <section className="card hero">
          <h1>
            Brent Yram
            <br />
            Buce
          </h1>
          <p className="hero-role">Mobile Programming Student</p>
          <p className="hero-sub">MOBPROG IT252 · AY 2026-2027</p>
        </section>

        {/* Color picker */}
        <section className="card picker">
          <h2>Pick your color</h2>
          <div className="swatches">
            {COLORS.map((c) => (
              <button
                key={c.value}
                type="button"
                aria-label={c.name}
                aria-pressed={accent === c.value}
                className={"swatch" + (accent === c.value ? " active" : "")}
                style={{ background: c.value }}
                onClick={() => setAccent(c.value)}
              />
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="card skills">
          <h2>Skills</h2>
          {SKILLS.map((s) => (
            <div className="skill-row" key={s.name}>
              <span className="skill-name">{s.name}</span>
              <div className="bar">
                <div className="bar-fill" style={{ width: `${s.level}%` }} />
              </div>
              <span className="skill-level">{s.level}</span>
            </div>
          ))}
        </section>

        {/* Game library */}
        <section className="card games">
          <h2>Game library</h2>
          <div className="chips">
            {GAMES.map((g) => (
              <button
                key={g.name}
                type="button"
                className={"chip" + (selectedGame.name === g.name ? " selected" : "")}
                onClick={() => setSelectedGame(g)}
              >
                {g.name}
              </button>
            ))}
          </div>
          <div className="game-detail">
            <h3>{selectedGame.name}</h3>
            <p>
              {selectedGame.genre} · {selectedGame.hours}
            </p>
            <p>Main role: {selectedGame.role}</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;