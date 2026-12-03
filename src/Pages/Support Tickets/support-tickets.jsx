import { useState } from "react";
import { Link } from "react-router-dom";
import "./support-tickets.css";
import Header from "../../components/header.jsx";
import messageIcon from "../../assets/message button.svg";
import redCross from "../../assets/resolved button (1).svg";
import viewIcon from "../../assets/View form Button.svg";

const initialUncompletedLogs = [
  { id: "TKT-SHLNCSUM", date: "22/11/2026", status: "Pending", statusClass: "status-pending" },
  { id: "TKT-Z6W8VD4H", date: "22/11/2026", status: "On Hold", statusClass: "status-hold" },
  { id: "TKT-SZVF8TV7", date: "22/11/2026", status: "Unopened", statusClass: "status-unopened" },
  { id: "TKT-B3UV9X6Z", date: "22/11/2026", status: "In Progress", statusClass: "status-progress" },
];

const initialCompletedLogs = [
  { id: "TKT-WM219X0X", date: "22/11/2026", status: "Completed", previousStatus: "Pending", previousStatusClass: "status-pending" },
  { id: "TKT-94827165", date: "22/11/2026", status: "Completed", previousStatus: "In Progress", previousStatusClass: "status-progress" },
];

export default function SupportDashboard() {
  const [showCompleted, setShowCompleted] = useState(true);
  const [uncompletedLogs, setUncompletedLogs] = useState(initialUncompletedLogs);
  const [completedLogs, setCompletedLogs] = useState(initialCompletedLogs);

  // Move from Completed -> Uncompleted when clicking the red cross
  const handleMarkUncompleted = (ticket) => {
    setCompletedLogs((prev) => prev.filter((item) => item.id !== ticket.id));
    setUncompletedLogs((prev) => [
      ...prev,
      {
        ...ticket,
        status: ticket.previousStatus || "Pending",
        statusClass: ticket.previousStatusClass || "status-pending",
      },
    ]);
  };

  return (
    <div className="dashboard-main">
      <Header title="Support Tickets" date="Thursday, 19 November 2026" />

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Top Bar: Title + Show Completed Toggle */}
        <div className="tickets-top-bar">
          <h3>Tickets</h3>
          <div className="toggle-wrapper">
            <span>Show completed tickets:</span>
            <div className="toggle-group">
              <button
                className={`toggle-btn ${showCompleted ? "active" : ""}`}
                onClick={() => setShowCompleted(true)}
              >
                Yes
              </button>
              <button
                className={`toggle-btn ${!showCompleted ? "active" : ""}`}
                onClick={() => setShowCompleted(false)}
              >
                No
              </button>
            </div>
          </div>
        </div>

        {/* Section 1: Uncompleted Tickets */}
        <div className="divider-title first-divider">
          <span>Uncompleted</span>
        </div>

        <div className="ticket-list">
          {uncompletedLogs.map((log) => (
            <div key={log.id} className="log-row">
              <div className="log-id">
                <input type="checkbox" />
                <span>Category - {log.id}</span>
              </div>
              <span>{log.date}</span>
              <div className="status-col">
                <span className={`status-pill ${log.statusClass}`}>{log.status}</span>
              </div>
              <div className="action-icons">
                <Link className="svg-action-btn" title="View Form" aria-label="View Form" to="/ticket-review">
                  <img src={viewIcon} alt="View Form" />
                </Link>
                <Link
                  className="svg-action-btn"
                  title="Message"
                  aria-label="Message"
                  to={`/messages/${encodeURIComponent(log.id)}`}
                >
                  <img src={messageIcon} alt="Message" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Section 2: Completed Tickets */}
        {showCompleted && (
          <>
            <div className="divider-title">
              <span>Completed</span>
            </div>

            <div className="ticket-list">
              {completedLogs.map((log) => (
                <div key={log.id} className="log-row">
                  <div className="log-id">
                    <input type="checkbox" />
                    <span>Category - {log.id}</span>
                  </div>
                  <span>{log.date}</span>
                  <div className="status-col">
                    <span className="status-pill status-completed">{log.status}</span>
                  </div>
                  <div className="action-icons">
                    <Link className="svg-action-btn" title="View Form" aria-label="View Form" to="/ticket-review">
                      <img src={viewIcon} alt="View Form" />
                    </Link>
                    <Link
                      className="svg-action-btn"
                      title="Message"
                      aria-label="Message"
                      to={`/messages/${encodeURIComponent(log.id)}`}
                    >
                      <img src={messageIcon} alt="Message" />
                    </Link>
                    <button
                      className="svg-action-btn"
                      title="Move to Uncompleted"
                      onClick={() => handleMarkUncompleted(log)}
                    >
                      <img src={redCross} alt="Uncomplete" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
