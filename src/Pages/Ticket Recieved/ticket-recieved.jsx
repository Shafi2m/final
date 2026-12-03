import "./ticket-recieved.css";
import { Link } from "react-router-dom";
import Header from "../../components/header.jsx";
import greentick from "../../assets/resolved button.svg";
export default function DarkModeForm() {
  return (
    <>
      <Header title="Help & Support" date="Sunday, 24 November 2026" />

      <section className="dark-mode-section">
  <div className="dark-mode-container">
    
    {/* 1. Top Row */}
    <div className="ticket-header">
      <img src={greentick} alt="Green Tick" className="green-tick" />
      <div className="ticket-text">
        <h1>Your support ticket has been received</h1>
        <p>
          We'll help with your problem and work to resolve it as soon as possible.
        </p>
      </div>
    </div>

    {/* 2. Middle Box */}
    <div className="ticket-details-box">
      <div className="detail-item">
        <span className="detail-label">Ticket number</span>
        <span className="detail-value">#0000000</span>
      </div>
      <div className="detail-item">
        <span className="detail-label">Category</span>
        <span className="detail-value">Selected category</span>
      </div>
    </div>

    {/* 3. Email Notice */}
    <div className="email-notice">
      <h3>Keep an eye on your email</h3>
      <p>
        We'll send status updates and details of any fixes to the email address you provided. Please check your inbox, including your spam or junk folder.
      </p>
    </div>

    {/* 4. Bottom Button */}
    <div className="ticket-footer">
      <Link to="/Support-tickets" className="dashboard-btn">Back to ticket dashboard</Link>
      <p className="footer-note">Keep your ticket number handy if you need to contact us.</p>
    </div>

  </div> {/* <-- Make sure this closing tag is at the VERY END */}
</section>
    </>
  );
}
