import { BUSINESS } from "../data/business";

export function WhyUs() {
  return (
    <section className="section section-navy" id="why" aria-labelledby="why-heading">
      <div className="section-inner why-layout">
        <div>
          <h2 id="why-heading">Why homeowners call Rocket Rooter</h2>
          <p className="why-rating">
            <span className="why-score">{BUSINESS.rating} / 5</span>
            from {BUSINESS.reviewCount} reviews on {BUSINESS.ratingSource}
          </p>
        </div>
        <div className="why-facts">
          <p>
            Rocket Rooter is a locally owned plumbing team in Puyallup, serving
            homeowners in Puyallup and Pierce County.
          </p>
          <p>
            Customer reviews highlight water heater replacement and responsive
            emergency plumbing service.
          </p>
        </div>
      </div>
    </section>
  );
}
