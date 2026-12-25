import { Contact } from "./components/Contact";
import { EstimateForm } from "./components/EstimateForm";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { MobileBar } from "./components/MobileBar";
import { Services } from "./components/Services";
import { WhyUs } from "./components/WhyUs";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Services />
        <WhyUs />
        <EstimateForm />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
