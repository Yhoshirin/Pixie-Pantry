import ReactDOM from "react-dom";
import "../styles/recipeDetail.css"; // o donde tengas tu estilo

export default function PixieReportModal({
  comentarioId,
  onClose,
  razonReporte,
  setRazonReporte,
  onReportar,
  mensajePixie,
}) {
  return ReactDOM.createPortal(
    <div className="pixie-overlay">
      <div className="pixie-modal">
        {mensajePixie ? (
          <>
            <h4>✨ Message from the Council ✨</h4>
            <img
              src="/fairy-council.png"
              alt="Fairy Council"
              className="modal-fairy-img"
            />
            <p>{mensajePixie}</p>
            <div className="pixie-modal-buttons">
              <button className="confirm-btn" onClick={onClose}>
                🌟 Okay
              </button>
            </div>
          </>
        ) : (
          <>
            <h4>Are you sure?</h4>
            <img
              src="/fairy-council.png"
              alt="Fairy Council"
              className="modal-fairy-img"
            />
            <p>
              Do you want to report this comment to the Fairy Council? ⚖️
              <br />
              Please explain your reason. It will be reviewed with care. ✨
            </p>

            <textarea
              className="textarea-reason"
              placeholder="Why are you reporting this comment?"
              value={razonReporte}
              onChange={(e) => setRazonReporte(e.target.value)}
              required
            />

            <div className="pixie-modal-buttons">
              <button className="confirm-btn" onClick={onReportar}>
                ✅ Yes, report it
              </button>
              <button className="cancel-btn" onClick={onClose}>
                ❌ No, go back
              </button>
            </div>
          </>
        )}
      </div>
    </div>,
    document.body
  );
}
