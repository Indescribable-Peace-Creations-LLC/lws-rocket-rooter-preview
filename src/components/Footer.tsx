import { BUSINESS } from "../data/business";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="footer-brand">
          <strong>{BUSINESS.name}</strong>
          <span>{BUSINESS.trade}</span>
          <span>{BUSINESS.address}</span>
        </p>
        <p className="footer-note">
          Live website preview prepared by Local Web Studio — ready to customize
          and launch on your domain.
        </p>
      </div>
    </footer>
  );
}
