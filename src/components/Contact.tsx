import { BUSINESS } from "../data/business";

export function Contact() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-heading">
      <div className="section-inner contact-layout">
        <div>
          <h2 id="contact-heading">Contact and service area</h2>
          <p className="section-lead">
            Rocket Rooter serves homeowners in Puyallup and Pierce County.
          </p>
        </div>
        <div className="contact-details">
          <p>
            <strong>Address</strong>
            {BUSINESS.addressLine}
            <br />
            {BUSINESS.cityStateZip}
          </p>
          <p>
            <strong>Phone</strong>
            <a href={BUSINESS.phoneTel}>{BUSINESS.phoneDisplay}</a>
          </p>
          <p>
            <strong>Service area</strong>
            Puyallup and Pierce County
          </p>
          <p className="social-row">
            <a
              href={BUSINESS.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
