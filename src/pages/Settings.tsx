import { Link } from "react-router";
import { FiCheck, FiChevronRight, FiInfo, FiMaximize, FiMinimize } from "react-icons/fi";
import { useTheme } from "../hooks/LOCAL/useTheme";
import { useFullscreen } from "../hooks/LOCAL/useFullscreen";
import { THEME_LABELS, isDarkTheme, type Theme } from "../lib/themes";
import { THEME_ICONS } from "../shared/ThemeIcons";
import Section from "../shared/Section";
import "../css/settings.css";

// a tile that renders in its own palette (data-theme scopes the CSS variables)
function ThemeTile({ t, active, onPick }: { t: Theme; active: boolean; onPick: () => void }) {
  const label = THEME_LABELS[t];
  return (
    <button type="button" role="radio" aria-checked={active} aria-label={label} className="theme-tile" onClick={onPick}>
      <span className="theme-preview" data-theme={t} aria-hidden="true">
        <span className="theme-preview-side" />
        <span className="theme-preview-body">
          <span className="theme-preview-line is-strong" />
          <span className="theme-preview-line" />
          <span className="theme-preview-chip" />
        </span>
      </span>
      <span className="theme-tile-label">
        {THEME_ICONS[t]}
        {label}
        {active && <FiCheck className="theme-tile-check" />}
      </span>
    </button>
  );
}

export default function Settings() {
  const { theme, setTheme, themes } = useTheme();
  const { fullscreen, toggleFullscreen, supported } = useFullscreen();

  const groups = [
    { label: "Light", list: themes.filter((t) => !isDarkTheme(t)) },
    { label: "Dark", list: themes.filter(isDarkTheme) },
  ];

  return (
    <div className="page-container settings">
      <header className="settings-head">
        <h1 className="page-title">Settings</h1>
      </header>

      <Section title="Theme">
        <div role="radiogroup" aria-label="Theme" className="settings-card theme-groups">
          {groups.map((g) => (
            <div key={g.label}>
              <span className="settings-label">{g.label}</span>
              <div className="theme-grid">
                {g.list.map((t) => (
                  <ThemeTile key={t} t={t} active={t === theme} onPick={() => setTheme(t)} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="settings-note settings-shortcuts">Ctrl+J switches to the next theme.</p>
      </Section>

      <Section title="Display">
        {supported ? (
          <button
            type="button"
            role="switch"
            aria-checked={fullscreen}
            className="settings-card settings-switch"
            onClick={toggleFullscreen}
          >
            <span className="settings-switch-icon">{fullscreen ? <FiMinimize /> : <FiMaximize />}</span>
            <span className="settings-switch-text">
              Fullscreen
              <small>Hide browser bars, like in the exam room</small>
            </span>
            <span className="settings-knob" />
          </button>
        ) : (
          <p className="settings-card page-text">Fullscreen isn't supported in this browser.</p>
        )}
      </Section>

      <Section title="About">
        <Link to="/info" className="settings-card settings-switch">
          <span className="settings-switch-icon"><FiInfo /></span>
          <span className="settings-switch-text">
            Help
            <small>Shortcuts, tips and feedback</small>
          </span>
          <FiChevronRight className="settings-chevron" aria-hidden />
        </Link>
      </Section>
    </div>
  );
}
