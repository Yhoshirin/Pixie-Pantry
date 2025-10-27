import { Link } from "react-router-dom";
import "../styles/notfound.css";


export default function NotFound() {
  return (
    <div className="notfound-container">
      <img src="/pixie-notfind.png" alt="Pixie looking for page" className="pixie-img" />
      <h1 className="notfound-title">You wandered a bit too far...</h1>
      <p className="notfound-message">
        The pantry isn't here, but our Pixies are guiding you back!<br />
        <Link to="/" className="back-home-link">✨ Click here to return safely ✨</Link>
      </p>

    </div>
  );
}
