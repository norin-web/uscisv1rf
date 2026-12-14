import { ArrowLeft } from "lucide-react";
import Btn from "../components/Btn";

export default function NotFound() {
  return (
    <div className="inner-page">
      <section className="dossier-head">
        <div className="container">
          <h1 className="dossier-title">Page not found.</h1>
          <p className="dossier-lead">
            The page you requested does not exist or may have moved.
          </p>
          <div className="notfound-actions">
            <Btn to="/" variant="primary" badge={<ArrowLeft size={14} />}>
              Back to Home
            </Btn>
            <Btn to="/app" variant="ghost">
              Explore the app
            </Btn>
          </div>
        </div>
      </section>
    </div>
  );
}
