import { Link } from "react-router-dom";
import "./home.css";

function Home() {
  return (
    <section id="home-header">
      <p className="eyebrow">Senior Full-Stack Engineer</p>
      <h1>Building fast, revenue-ready web apps.</h1>
      <p className="homeCopy">
        I help startups and teams ship reliable products across frontend,
        backend, and integrations—without the usual bottlenecks.
      </p>

      <div className="homeCtaRow">
        <Link className="ctaButton primary" to="/contact">
          Let&apos;s talk about your project
        </Link>
        <Link className="ctaButton secondary" to="/contact">
          Start a conversation
        </Link>
      </div>
    </section>
  );
}

export default Home;
