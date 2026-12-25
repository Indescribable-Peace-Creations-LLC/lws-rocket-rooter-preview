import { BUSINESS } from "../data/business";

export function MobileBar() {
  return (
    <nav className="mobile-bar" aria-label="Call or preview an estimate">
      <a className="button button-copper" href={BUSINESS.phoneTel}>
        Call {BUSINESS.phoneDisplay}
      </a>
      <a className="button button-navy" href="#estimate">
        Request Estimate
      </a>
    </nav>
  );
}
