import { Link } from "react-router";
import { FiArrowRight, FiClock, FiEdit3, FiHeadphones } from "react-icons/fi";
import Header from "../components/Header";
import { findTask, task1, task2 } from "../data";
import { useAttempts } from "../hooks/LOCAL/useAttempts";
import "../css/home.css";

const TOTAL = task1.length + task2.length;

const TILES = [
  {
    href: "/test",
    icon: <FiClock />,
    title: "Real test",
    text: "A random Task 1 and Task 2 with one 60-minute clock, like the computer-delivered exam.",
    foot: "60 minutes",
  },
  {
    href: "/practice",
    icon: <FiEdit3 />,
    title: "Practice",
    text: "Pick one Academic Writing task and take it at your own pace. Drafts save as you type.",
    foot: `${task1.length} graphs, ${task2.length} essays`,
  },
  {
    href: "/answer-sheet",
    icon: <FiHeadphones />,
    title: "Listening & Reading",
    text: "Doing a test from a book? Type your 40 answers, check them against the key and get your band.",
    foot: "40 answers",
  },
];

// kept short on purpose: three ways to start. Numbers and recent work only appear once there are some,
// so a new visitor doesn't see a row of zeros
export default function Home() {
  const { attempts, doneIds } = useAttempts();
  const tests = attempts.filter((a) => a.mode === "test").length;
  const words = attempts.flatMap((a) => a.answers).reduce((sum, x) => sum + x.words, 0);

  const stats = [
    { label: "Tasks done", value: doneIds.length, of: `/ ${TOTAL}` },
    { label: "Real tests", value: tests },
    { label: "Words written", value: words.toLocaleString() },
  ];

  return (
    <div className="page-container home">
      <Header />

      {attempts.length > 0 && (
        <dl className="home-stats">
          {stats.map((s) => (
            <div key={s.label} className="home-stat">
              <dt>{s.label}</dt>
              <dd>
                {s.value} {s.of && <small>{s.of}</small>}
              </dd>
            </div>
          ))}
        </dl>
      )}

      <section>
        <h2 className="home-heading">What do you want to practise?</h2>
        <div className="tile-grid">
          {TILES.map((t) => (
            <Link key={t.href} to={t.href} className="tile">
              <span className="tile-icon">{t.icon}</span>
              <span className="tile-title">{t.title}</span>
              <span className="tile-text">{t.text}</span>
              <span className="tile-foot">
                {t.foot} <FiArrowRight className="tile-arrow" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {attempts.length > 0 && (
        <section>
          <h2 className="home-heading">
            Recent work <Link to="/history">See all</Link>
          </h2>
          <ul className="home-recent">
            {attempts.slice(0, 4).map((a) => (
              <li key={a.id}>
                <span className={`tag ${a.mode === "test" ? "" : "tag-soft"}`}>
                  {a.mode === "test" ? "Real test" : "Practice"}
                </span>
                <span className="home-recent-title">
                  {a.answers.map((x) => findTask(x.taskId)?.title ?? x.taskId).join(" + ")}
                </span>
                <time dateTime={a.date}>{new Date(a.date).toLocaleDateString(undefined, { dateStyle: "medium" })}</time>
              </li>
            ))}
          </ul>
        </section>
      )}

      <footer className="home-foot">
        <nav className="home-links" aria-label="More pages">
          <Link to="/history">History</Link>
          <Link to="/todo">To-do list</Link>
          <Link to="/feedback">Feedback</Link>
          <Link to="/info">Help</Link>
        </nav>
        <p>
          Made by <a href="https://jasurlive.uz">jasurlive</a>. Tasks follow the Cambridge IELTS Academic format. Your
          work is saved in this browser only.
        </p>
      </footer>
    </div>
  );
}
