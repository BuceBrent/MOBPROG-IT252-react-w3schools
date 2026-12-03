import { useState } from "react";
import "./App.css";

// ✏️ EDIT THESE: make the profile yours
const PLAYER = { first: "Faizal", last: "Saha", role: "Mobile Programming Student", school: "MOBPROG IT252 · AY 2026-2027" };
const SKILLS = [["React", 70], ["JavaScript", 75], ["HTML & CSS", 85], ["Git & GitHub", 65]];
const GAMES = [
  { name: "Mobile Legends", genre: "MOBA", hours: "2,000+", note: "Main role: Jungler" },
  { name: "Valorant", genre: "Tactical FPS", hours: "800", note: "Rank: Gold" },
  { name: "Minecraft", genre: "Sandbox", hours: "1,200", note: "Builds big redstone farms" },
  { name: "Genshin Impact", genre: "Action RPG", hours: "600", note: "AR 55 and counting" },
];
const QUESTS = ["Create a React app with Vite", "Push the project to GitHub", "Build the personal profile page", "Deploy the site on Vercel"];
const ACCENTS = [["Blue", "#4a3cff"], ["Orange", "#ff6a2b"], ["Pink", "#e8369b"], ["Teal", "#00a896"]];

function Letters({ text }) {
  return (
    <span className="word" aria-label={text}>
      {text.split("").map((c, i) => (
        <span key={i} aria-hidden="true" style={{ animationDelay: `${i * 70}ms` }}>{c}</span>
      ))}
    </span>
  );
}

export default function App() {
  const [accent, setAccent] = useState(ACCENTS[0][1]);
  const [game, setGame] = useState(GAMES[0]);
  const [done, setDone] = useState([true, true, true, false]);
  const count = done.filter(Boolean).length;
  const toggle = (i) => setDone(done.map((d, j) => (j === i ? !d : d)));

  return (
    <div className="app" style={{ "--accent": accent }}>
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {Array(4).fill("Player one is ready ★ Level 5 ★ Now building in React ★ ").map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>

      <main className="bento">
        <section className="tile name">
          <h1>
            <Letters text={PLAYER.first} />
            <Letters text={PLAYER.last} />
          </h1>
          <p>{PLAYER.role}</p>
          <p className="soft">{PLAYER.school}</p>
        </section>

        <section className="tile theme">
          <h2>Pick your color</h2>
          <div className="swatches">
            {ACCENTS.map(([n, c]) => (
              <button key={n} aria-label={n} aria-pressed={accent === c} className="swatch" style={{ background: c }} onClick={() => setAccent(c)} />
            ))}
          </div>
        </section>

        <section className="tile skills">
          <h2>Skills</h2>
          {SKILLS.map(([n, v]) => (
            <div className="skill" key={n}>
              <span>{n}</span>
              <div className="track"><div className="fill" style={{ width: `${v}%` }} /></div>
              <b>{v}</b>
            </div>
          ))}
        </section>

        <section className="tile games">
          <h2>Game library</h2>
          <div className="chips">
            {GAMES.map((g) => (
              <button key={g.name} className={g.name === game.name ? "chip on" : "chip"} onClick={() => setGame(g)}>{g.name}</button>
            ))}
          </div>
          <div className="detail">
            <strong>{game.name}</strong>
            <span>{game.genre} · {game.hours} hours</span>
            <span>{game.note}</span>
          </div>
        </section>

        <section className="tile quests">
          <h2>Quests</h2>
          <p className="soft">{count} of {QUESTS.length} complete</p>
          {QUESTS.map((q, i) => (
            <label key={q} className={done[i] ? "quest done" : "quest"}>
              <input type="checkbox" checked={done[i]} onChange={() => toggle(i)} />
              {q}
            </label>
          ))}
        </section>

        <section className="tile level">
          <span className="big">5</span>
          <span>Current level</span>
        </section>
      </main>
    </div>
  );
}