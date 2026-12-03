import { Link } from "react-router-dom";
import Header from "../../components/header.jsx";
import greenCheck from "../../assets/resolved button.svg";
import "./ticket-review.css";

export default function TicketReview({ ticket, onMarkCompleted }) {
  const ticketNumber = ticket?.number || "#0000000";
  const category = ticket?.category || "Selected category";
  const description = ticket?.description || "";
  const attachmentUrl = ticket?.attachmentUrl || null;

  return (
    <div className="ticket-review-page">
      <Header title="Ticket Review" date="Thursday, 19 November 2026" />

      <main className="ticket-review-wrapper">
        <div className="ticket-card">
          {/* Top summary bar */}
          <div className="ticket-summary-bar">
            <div className="summary-item">
              <span className="summary-label">Ticket number</span>
              <span className="summary-value">{ticketNumber}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Category</span>
              <span className="summary-value">{category}</span>
            </div>
          </div>

          {/* Details section */}
          <div className="ticket-details-section">
            <h2 className="details-heading">Details you gave</h2>
            <div className="details-grid">
              <div className="detail-box text-box">
                {description ? (
                  <p className="ticket-description">{description}</p>
                ) : null}
              </div>

              <div className="detail-box attachment-box">
                {attachmentUrl ? (
                  <img
                    src={attachmentUrl}
                    alt="Ticket attachment"
                    className="attached-image"
                  />
                ) : (
                  <div className="attachment-placeholder">
                    <svg
                      width="36"
                      height="36"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                    <span>Attached image preview</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Footer CTA with Back button shifted left & Green tick to its right */}
          <div className="ticket-actions">
            <div className="action-buttons-row">
              <Link to="/Support-tickets" className="dashboard-btn">
                Back to ticket dashboard
              </Link>
              <button
                type="button"
                className="complete-tick-btn"
                title="Mark as completed"
                onClick={onMarkCompleted}
              >
                <img src={greenCheck} alt="Mark as completed" />
              </button>
            </div>
            <p className="helper-text">
              Keep your ticket number handy if you need to contact us.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
