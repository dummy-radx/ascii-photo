import { PORTRAITS } from "../data/portraits";
import AsciiBackdrop from "./AsciiBackdrop";

export default function Gallery() {
  return (
    <div className="gallery-shell">
      <AsciiBackdrop />

      <main className="gallery">
        <header className="hero">
          <span className="eyebrow">made with love ♡</span>
          <h1>
            For <em>Sreeparna</em>
          </h1>
          <p className="subtitle">
            a little corner of our favourite moments,
            <br />
            softly drawn in living characters
          </p>
        </header>

        <nav className="photo-grid" aria-label="Portraits for Sreeparna">
          {PORTRAITS.map((portrait) => (
            <a
              key={portrait.id}
              className="photo-card"
              href={`#/image/${portrait.id}`}
            >
              <span className="card-num">{portrait.num}</span>
              <span className="card-title">{portrait.title}</span>
              <span className="card-icon" aria-hidden="true">
                ♡
              </span>
            </a>
          ))}
        </nav>

        <footer className="gallery-footer">
          <span>pick any memory to watch it come alive</span>
        </footer>
      </main>
    </div>
  );
}
