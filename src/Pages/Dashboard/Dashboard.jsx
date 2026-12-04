
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";

import Header from "../../components/header.jsx";
import messageIcon from "../../assets/message button.svg";
import redCross from "../../assets/resolved button (1).svg";
import viewIcon from "../../assets/View form Button.svg";

const API_URL =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

function getStatus(status) {
    const value = String(status || "open")
        .toLowerCase()
        .replace(/[\s-]+/g, "_");

    const statuses = {
        open: {
            label: "Open",
            statusClass: "status-unopened",
            completed: false
        },
        pending: {
            label: "Pending",
            statusClass: "status-pending",
            completed: false
        },
        unopened: {
            label: "Unopened",
            statusClass: "status-unopened",
            completed: false
        },
        in_progress: {
            label: "In Progress",
            statusClass: "status-progress",
            completed: false
        },
        on_hold: {
            label: "On Hold",
            statusClass: "status-hold",
            completed: false
        },
        resolved: {
            label: "Completed",
            statusClass: "status-completed",
            completed: true
        },
        completed: {
            label: "Completed",
            statusClass: "status-completed",
            completed: true
        },
        closed: {
            label: "Completed",
            statusClass: "status-completed",
            completed: true
        }
    };

    return statuses[value] || {
        label: value.replace(/_/g, " "),
        statusClass: "status-pending",
        completed: false
    };
}

function getSeverity(severity) {
    const value = String(severity || "medium").toLowerCase();

    const severities = {
        low: {
            label: "Low",
            className: "severity-low"
        },
        medium: {
            label: "Medium",
            className: "severity-medium"
        },
        high: {
            label: "High",
            className: "severity-high"
        },
        critical: {
            label: "Critical",
            className: "severity-critical"
        }
    };

    return severities[value] || severities.medium;
}

function formatDate(dateValue) {
    if (!dateValue) return "Date unavailable";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
        return "Date unavailable";
    }

    return date.toLocaleDateString("en-GB");
}

export default function SupportDashboard() {
    const [showCompleted, setShowCompleted] = useState(true);
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [reopeningId, setReopeningId] = useState(null);

    // Load real tickets from MongoDB through FastAPI.
    useEffect(() => {
        let active = true;

        const loadTickets = async () => {
            try {
                const response = await fetch(`${API_URL}/tickets/`);

                const data = await response.json().catch(() => ({}));

                if (!response.ok) {
                    throw new Error(
                        data.detail || "Could not load tickets."
                    );
                }

                const records = Array.isArray(data)
                    ? data
                    : data.tickets || [];

                const formattedTickets = records
                    .map((ticket) => {
                        const ticketId = String(
                            ticket.ticket_id ?? ticket.thread_id ?? ""
                        );

                        const status = getStatus(ticket.status);
                        const severity = getSeverity(ticket.severity);

                        return {
                            id: ticketId,
                            displayId: `TKT-${ticketId.slice(-8).toUpperCase()}`,
                            category: ticket.category || "Other",
                            email: ticket.email || "",
                            description: ticket.description || "",
                            date: formatDate(ticket.created_at),
                            status: status.label,
                            statusClass: status.statusClass,
                            completed: status.completed,
                            severity: severity.label,
                            severityClass: severity.className
                        };
                    })
                    .filter((ticket) => ticket.id);

                if (active) {
                    setTickets(formattedTickets);
                    setError("");
                }

            } catch (err) {
                if (active) {
                    setError(err.message || "Could not connect to the backend.");
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        loadTickets();

        // Refresh the dashboard every 15 seconds.
        const interval = setInterval(loadTickets, 15000);

        return () => {
            active = false;
            clearInterval(interval);
        };
    }, []);

    // Separate real tickets into completed and uncompleted.
    const uncompletedLogs = tickets.filter(
        (ticket) => !ticket.completed
    );

    const completedLogs = tickets.filter(
        (ticket) => ticket.completed
    );

    // Re-open a completed ticket through the backend and Discord.
    const handleMarkUncompleted = async (ticket) => {
        try {
            setReopeningId(ticket.id);
            setError("");

            const response = await fetch(
                `${API_URL}/tickets/${encodeURIComponent(ticket.id)}/reopen`,
                {
                    method: "POST"
                }
            );

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(
                    data.detail || "Could not reopen this ticket."
                );
            }

            setTickets((previous) =>
                previous.map((item) =>
                    item.id === ticket.id
                        ? {
                            ...item,
                            status: "Open",
                            statusClass: "status-unopened",
                            completed: false
                        }
                        : item
                )
            );

        } catch (err) {
            setError(err.message);
        } finally {
            setReopeningId(null);
        }
    };

    const today = new Date().toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    const renderTicket = (log) => (
        <div key={log.id} className="log-row">

            <div className="log-id">
                <input type="checkbox" />

                <div className="log-ticket-meta">
                    <span>
                        Category - {log.category}
                    </span>

                    <small title={log.id}>
                        {log.displayId}
                    </small>

                    {log.email && (
                        <small>{log.email}</small>
                    )}
                </div>
            </div>

            <span>{log.date}</span>

            <div className="status-col">
                <span className={`status-pill ${log.statusClass}`}>
                    {log.status}
                </span>

                <span className={`severity-pill ${log.severityClass}`}>
                    {log.severity}
                </span>
            </div>

            <div className="action-icons">

                <Link
                    className="svg-action-btn"
                    title="View Form"
                    aria-label="View Form"
                    to="/ticket-review"
                    state={{ ticketId: log.id }}
                >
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

                {log.completed && (
                    <button
                        className="svg-action-btn"
                        title="Re-open Ticket"
                        aria-label="Re-open Ticket"
                        onClick={() => handleMarkUncompleted(log)}
                        disabled={reopeningId === log.id}
                    >
                        <img src={redCross} alt="Re-open Ticket" />
                    </button>
                )}

            </div>
        </div>
    );

    return (
        <div className="dashboard-main">

            <Header
                title="Dashboard"
                date={today}
            />

            <div className="dashboard-content">

                <div className="tickets-top-bar">
                    <h3>Tickets</h3>

                    <div className="toggle-wrapper">
                        <span>Show completed tickets:</span>

                        <div className="toggle-group">
                            <button
                                className={`toggle-btn ${
                                    showCompleted ? "active" : ""
                                }`}
                                onClick={() => setShowCompleted(true)}
                            >
                                Yes
                            </button>

                            <button
                                className={`toggle-btn ${
                                    !showCompleted ? "active" : ""
                                }`}
                                onClick={() => setShowCompleted(false)}
                            >
                                No
                            </button>
                        </div>
                    </div>
                </div>

                {error && (
                    <div className="dashboard-feedback error" role="alert">
                        {error}
                    </div>
                )}

                {loading && (
                    <div className="dashboard-feedback">
                        Loading tickets...
                    </div>
                )}

                {!loading && !error && tickets.length === 0 && (
                    <div className="dashboard-feedback">
                        No tickets have been created yet.
                    </div>
                )}

                {!loading && (
                    <>
                        <div className="divider-title first-divider">
                            <span>Uncompleted</span>
                        </div>

                        <div className="ticket-list">
                            {uncompletedLogs.length > 0
                                ? uncompletedLogs.map(renderTicket)
                                : (
                                    <div className="dashboard-feedback">
                                        No uncompleted tickets.
                                    </div>
                                )}
                        </div>

                        {showCompleted && (
                            <>
                                <div className="divider-title">
                                    <span>Completed</span>
                                </div>

                                <div className="ticket-list">
                                    {completedLogs.length > 0
                                        ? completedLogs.map(renderTicket)
                                        : (
                                            <div className="dashboard-feedback">
                                                No completed tickets.
                                            </div>
                                        )}
                                </div>
                            </>
                        )}
                    </>
                )}

            </div>
        </div>
    );
}
