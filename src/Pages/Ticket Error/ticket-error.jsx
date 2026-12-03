import "./ticket-error.css"
import { Link } from "react-router-dom";
import notibell from "../../assets/Component 1.svg";
import redcross from "../../assets/resolved button (1).svg";
export default function DarkModeForm() {
  return (
    <>
      <div className="full-header">
        <button>Log Out</button>

        <div className="dark-mode-header">
          <p>Sunday, 24 November 2026</p>
          <h2>Help & Support</h2>
        </div>

        <div className="notification-bell">
          <img src={notibell} alt="Notification Bell" />
        </div>
      </div>

      <section className="dark-mode-section">
  <div className="dark-mode-container">
    
    
    <div className="ticket-header">
      <img src={redcross} alt="Red Cross" className="red-cross" />
      <div className="ticket-text">
        <h1>Your support ticket has not been sent</h1>
        <p>
          Please try again in 5 mins
        </p>
      </div>
    </div>

    
    <div className="ticket-details-box">
      <div className="detail-item">
        <span className="detail-label">If your issue is urgent please call us at: </span>
        <span className="detail-value">071234972449</span>
      </div>
      <div className="detail-item">
        <span className="detail-label">If error continues contact us at: </span>
        <span className="detail-value">support@posperity.com</span>
      </div>
    </div>

    
    <div className="email-notice">
      <h3>Our team is working very hard on resolving any issue that have been sent</h3>
      <p>
       so please keep in mind that emails can take up to 3 days to recieve a reply
      </p>
    </div>


    <div className="ticket-footer">
      <Link to="/Support-tickets" className="dashboard-btn">Back to ticket dashboard</Link>
      <p className="footer-note">Keep your ticket number handy if you need to contact us.</p>
    </div>

  </div>
</section>
    </>
  );
}