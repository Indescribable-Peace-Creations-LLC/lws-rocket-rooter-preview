import { BUSINESS } from "../data/business";

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <div className="hero-inner">
        <h1 id="hero-heading">
          Emergency plumbing and water heaters in Puyallup.
        </h1>
        <div className="hero-copy">
          <p className="hero-lead">
            Call Rocket Rooter at {BUSINESS.phoneDisplay}. This locally owned
            plumber has a {BUSINESS.rating} / 5 rating from {BUSINESS.reviewCount}{" "}
            {BUSINESS.ratingSource} reviews.
          </p>
          <div className="hero-actions">
            <a className="button button-copper" href={BUSINESS.phoneTel}>
              Call Rocket Rooter
            </a>
            <a className="button button-line" href="#estimate">
              Preview estimate form
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
