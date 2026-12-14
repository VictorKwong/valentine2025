
"use client";

import { useState } from "react";

const verses = [
  {
    reference: "Philippians 4:13",
    text: "I can do all things through Christ which strengtheneth me."
  },
  {
    reference: "Proverbs 16:3",
    text: "Commit thy works unto the LORD, and thy thoughts shall be established."
  },
  {
    reference: "Matthew 6:33",
    text: "But seek ye first the kingdom of God, and his righteousness."
  },
  {
    reference: "Joshua 1:9",
    text: "Be strong and of a good courage; be not afraid."
  },
  {
    reference: "Galatians 6:9",
    text: "Let us not be weary in well doing: for in due season we shall reap."
  },
  {
    reference: "Colossians 3:23",
    text: "Whatsoever ye do, do it heartily, as to the Lord."
  },
  {
    reference: "Isaiah 40:31",
    text: "They that wait upon the LORD shall renew their strength."
  }
];

const goals = [
  { category: "FAITH", text: "Read the Bible and spend time with God" },
  { category: "HEALTH", text: "Exercise and take care of my body" },
  { category: "HEALTH", text: "Eat well and get enough sleep" },
  { category: "CAREER", text: "Develop my skills and career" },
  { category: "CHARACTER", text: "Build meaningful relationships" },
  { category: "CHARACTER", text: "Practice gratitude and self-discipline" }
];

export default function Home() {
  const [verseIndex, setVerseIndex] = useState(new Date().getDay());
  const [completed, setCompleted] = useState([]);
  const [reflection, setReflection] = useState("");

  const todayVerse = verses[verseIndex % verses.length];

  const today = new Date().toLocaleDateString("en-CA", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  const toggleGoal = (goal) => {
    setCompleted(prev =>
      prev.includes(goal)
        ? prev.filter(item => item !== goal)
        : [...prev, goal]
    );
  };

  const progress = Math.round(
    (completed.length / goals.length) * 100
  );

  return (
    <main className="journal">

      {/* NAVIGATION */}
      <nav className="nav">
        <a href="#" className="brand">V<span>.</span></a>

        <div className="nav-links">
          <a href="#scripture">Scripture</a>
          <a href="#growth">Growth</a>
          <a href="#reflection">Reflection</a>
        </div>

        <span className="nav-status">✦ WALKING BY FAITH</span>
      </nav>

      {/* HERO */}
      <section className="hero">

        <div className="hero-content">
          <p className="eyebrow">A NEW SEASON BEGINS · 2026</p>

          <h1>
            Becoming the man
            <br />
            <em>God calls me to be.</em>
          </h1>

          <p className="hero-description">
            My past does not define me. My future is in God's hands.
            Every day is an opportunity to grow in faith, strengthen
            my character, and build a meaningful life.
          </p>

          <div className="hero-actions">
            <a href="#growth" className="primary-btn">
              Begin today's journey ↗
            </a>
            <span className="hero-date">{today}</span>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-overlay">
            <span>FAITH OVER FEAR.</span>
            <span>GRACE OVER PERFECTION.</span>
          </div>
        </div>

      </section>

      {/* SCRIPTURE */}
      <section className="scripture-section" id="scripture">

        <div className="section-heading">
          <span className="eyebrow">01 — SPIRITUAL FOUNDATION</span>
          <h2>Rooted in His Word.</h2>
          <p>Let Scripture guide the way I live each day.</p>
        </div>

        <div className="verse-card">

          <div className="verse-top">
            <span>✦ WORD OF GOD</span>
            <span>DAILY SCRIPTURE</span>
          </div>

          <div className="verse-content">
            <span className="quote-mark">“</span>

            <h3>{todayVerse.text}</h3>

            <p>{todayVerse.reference}</p>

            <button
              className="text-btn"
              onClick={() =>
                setVerseIndex(prev => (prev + 1) % verses.length)
              }
            >
              Explore another verse ↗
            </button>
          </div>

        </div>
      </section>

      {/* FOUR PILLARS */}
      <section className="pillars-section">

        <div className="section-heading">
          <span className="eyebrow">02 — THE FOUNDATION</span>
          <h2>Four pillars. One purpose.</h2>
          <p>Building a life that reflects my faith.</p>
        </div>

        <div className="pillars-grid">

          <article className="pillar">
            <span className="pillar-number">01</span>
            <span className="pillar-icon">✝</span>
            <h3>Faith</h3>
            <p>Seek God first. Read Scripture, pray, worship, and grow closer to Him.</p>
            <span className="pillar-caption">SPIRITUAL GROWTH</span>
          </article>

          <article className="pillar">
            <span className="pillar-number">02</span>
            <span className="pillar-icon">↗</span>
            <h3>Health</h3>
            <p>Build a stronger body through exercise, nutrition, rest, and consistency.</p>
            <span className="pillar-caption">PHYSICAL WELLNESS</span>
          </article>

          <article className="pillar">
            <span className="pillar-number">03</span>
            <span className="pillar-icon">⌘</span>
            <h3>Career</h3>
            <p>Develop my skills, embrace opportunities, and work with excellence.</p>
            <span className="pillar-caption">PROFESSIONAL GROWTH</span>
          </article>

          <article className="pillar">
            <span className="pillar-number">04</span>
            <span className="pillar-icon">♡</span>
            <h3>Character</h3>
            <p>Practice humility, courage, kindness, discipline, and meaningful relationships.</p>
            <span className="pillar-caption">PERSONAL DEVELOPMENT</span>
          </article>

        </div>
      </section>

      {/* DAILY CHECKLIST */}
      <section className="growth-section" id="growth">

        <div className="section-heading">
          <span className="eyebrow">03 — DAILY DISCIPLINE</span>
          <h2>Progress, not perfection.</h2>
          <p>Small consistent actions create meaningful change.</p>
        </div>

        <div className="growth-card">

          <div className="growth-top">
            <div>
              <span className="eyebrow">TODAY'S COMMITMENT</span>
              <h3>My daily growth.</h3>
            </div>

            <div className="progress-number">
              {progress}<span>%</span>
            </div>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="goal-list">
            {goals.map((goal, index) => (
              <label
                key={goal.text}
                className={`goal-item ${
                  completed.includes(goal.text) ? "goal-done" : ""
                }`}
              >
                <span className="goal-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <input
                  type="checkbox"
                  checked={completed.includes(goal.text)}
                  onChange={() => toggleGoal(goal.text)}
                />

                <span className="goal-text">{goal.text}</span>

                <span className="goal-category">
                  {goal.category}
                </span>
              </label>
            ))}
          </div>

          <p className="growth-note">
            {completed.length === goals.length
              ? "Beautiful work. Give thanks to God for today's progress. ✦"
              : "Be faithful in the little things."}
          </p>

        </div>
      </section>

      {/* REFLECTION */}
      <section className="reflection-section" id="reflection">

        <div className="reflection-intro">
          <span className="eyebrow">04 — END OF DAY</span>
          <h2>Pause. Reflect. Give thanks.</h2>
          <p>
            Every day has something to teach me.
            Take a moment to reflect on today's journey.
          </p>
        </div>

        <div className="reflection-card">
          <label htmlFor="reflection">
            TODAY'S JOURNAL
          </label>

          <textarea
            id="reflection"
            value={reflection}
            onChange={e => setReflection(e.target.value)}
            placeholder="What am I grateful for today? What did I learn? How can I grow tomorrow?"
          />

          <p className="reflection-hint">
            A little progress each day adds up to remarkable results.
          </p>
        </div>

      </section>

      {/* FINAL DECLARATION */}
      <footer className="footer">

        <span className="eyebrow">MY DECLARATION</span>

        <h2>
          The past is behind me.
          <br />
          <em>My purpose is ahead of me.</em>
        </h2>

        <p>
          I will not chase the past or compare my journey with others.
          I will work hard, love sincerely, walk humbly, and trust
          God's timing. I will build my life with faith, one day at a time.
        </p>

        <div className="footer-divider" />

        <h3>JESUS FIRST. ALWAYS.</h3>
        <span className="footer-small">
          BUILT WITH FAITH · STRENGTHENED BY DISCIPLINE · GUIDED BY GOD
        </span>

        <span className="copyright">
          © 2026 · A NEW BEGINNING
        </span>

      </footer>

    </main>
  );
}
