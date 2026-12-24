import { Link } from "react-router";
import Section from "../shared/Section";
import "../css/settings.css";

// how to use the app: keep this in sync when you add shortcuts (see Sidebar.tsx, ToDo.tsx) or features
const SHORTCUTS = [
  { keys: ["`"], action: "Collapse or expand the sidebar" },
  { keys: ["Space"], action: "Collapse or expand the sidebar (when nothing is selected)" },
  { keys: ["Ctrl", "J"], action: "Switch to the next theme" },
  { keys: ["Enter"], action: "Answer sheet: jump to the next answer (Shift+Enter goes back)" },
  { keys: ["Ctrl", "Z"], action: "To-do list: undo" },
  { keys: ["Ctrl", "Y"], action: "To-do list: redo (also Ctrl+Shift+Z)" },
];

const TIPS = [
  "Real test gives you a random Task 1 and Task 2 with a 60-minute timer, like the computer-delivered exam.",
  "Practice lets you pick any Task 1 graph or Task 2 essay and write it without the full test.",
  "Your essays are saved as drafts in this browser while you type, and finished attempts show up in History.",
  "Listening & Reading is an answer sheet for book tests: type your answers, paste the key and check them.",
  "Click the top of the sidebar to collapse or expand it, and a group title to fold that group. Both are remembered.",
  "Pick a theme in Settings. It's saved in this browser. Settings also has a fullscreen button (Esc leaves it).",
  "On phones the menu is a bar at the bottom. One icon rotates between History, To-do, Info and Feedback: swipe it up or down for the next one.",
  "Everything is stored in this browser only. Clearing site data removes your drafts and history.",
];

export default function Info() {
  return (
    <div className="page-container settings">
      <header className="settings-head">
        <h1 className="page-title">Info</h1>
      </header>

      <Section title="Using the app">
        <ol className="settings-card settings-rows tip-list">
          {TIPS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
      </Section>

      <Section title="Keyboard shortcuts" className="settings-shortcuts">
        <ul className="settings-card settings-rows">
          {SHORTCUTS.map((s) => (
            <li key={s.action}>
              <span>{s.action}</span>
              <span className="shortcut-keys">
                {s.keys.map((k) => (
                  <kbd key={k}>{k}</kbd>
                ))}
              </span>
            </li>
          ))}
        </ul>
        <p className="settings-note">On Mac, use ⌘ instead of Ctrl. Shortcuts are ignored while typing in a field.</p>
      </Section>

      <footer className="settings-footer">
        <Link to="/todo">To-do list</Link> · <Link to="/feedback">Send feedback</Link> · © 2026 Jasur ·{" "}
        <a href="https://jasurlive.uz">jasurlive.uz</a>
      </footer>
    </div>
  );
}
