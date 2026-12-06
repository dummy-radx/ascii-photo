import { PORTRAITS } from "../data/portraits";

export default function Gallery() {
  return (
    <div className="gallery-shell">
      <div className="ambient-bg" aria-hidden="true">
        <span className="orb orb-1" />
        <span className="orb orb-2" />
        <span className="orb orb-3" />
        <span className="float-mark m1">✦</span>
        <span className="float-mark m2">♡</span>
        <span className="float-mark m3">✧</span>
        <span className="float-mark m4">♡</span>
        <span className="float-mark m5">✦</span>
      </div>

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
          <span>pick any memory to watch it come alive ✦</span>
        </footer>
      </main>
    </div>
  );
}
