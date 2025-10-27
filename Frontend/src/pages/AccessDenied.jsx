import { Link } from "react-router-dom";
import "../styles/accessDenied.css";

export default function AccessDenied() {
  return (
    <div className="access-denied-container">
      <img
        src="/pixie-chief.png"
        alt="Pixie chief"
        className="access-denied-img"
      />
      <h1 className="access-denied-title">You shall not pass!</h1>
      <p className="access-denied-message">
       No one may pass but the Pixie Council, for this path is guarded by ancient magic.
      </p>
       <Link to="/" className="back-home-link">✨ Back to safe grounds ✨</Link>
    </div>
  );
}
