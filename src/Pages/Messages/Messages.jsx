
import "./Messages.css";
import attachIcon from "../../assets/attachIcon.png";
import sendIcon from "../../assets/sendIcon.png";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";

const WS_URL = import.meta.env.VITE_WS_BASE_URL || "ws://localhost:8000";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = new Set([
    "png", "jpg", "jpeg", "gif", "webp",
    "pdf", "txt", "csv", "docx", "xlsx", "pptx"
]);

async function fileToBase64(file) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    let binary = "";
    const chunkSize = 0x8000;

    for (let i = 0; i < bytes.length; i += chunkSize) {
        binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
    }

    return window.btoa(binary);
}

function Messages() {
    const { threadId } = useParams();

    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);
    const [status, setStatus] = useState("Connecting...");
    const [error, setError] = useState("");
    const [sending, setSending] = useState(false);

    const socketRef = useRef(null);
    const fileInputRef = useRef(null);
    const bottomRef = useRef(null);
    const pendingClientIdRef = useRef(null);

    useEffect(() => {
        if (!threadId) {
            setStatus("No ticket selected");
            setError("Open a chat using /messages/YOUR_TICKET_ID");
            return undefined;
        }

        setMessages([]);
        setError("");
        setStatus("Connecting...");

        const socket = new WebSocket(
            `${WS_URL.replace(/\/$/, "")}/tickets/${encodeURIComponent(threadId)}/ws`
        );

        socketRef.current = socket;

        socket.onopen = () => {
            setStatus("Connected");
            setError("");
        };

        socket.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);

                if (data.type === "history") {
                    setMessages(data.messages || []);
                }

                else if (data.type === "new_message" && data.message) {
                    const incoming = data.message;

                    setMessages((previous) => {
                        if (previous.some(
                            (item) => item.message_id === incoming.message_id
                        )) {
                            return previous;
                        }

                        return [...previous, incoming];
                    });

                    // Clear the draft only when the server confirms delivery.
                    if (
                        incoming.client_id &&
                        incoming.client_id === pendingClientIdRef.current
                    ) {
                        pendingClientIdRef.current = null;
                        setMessage("");
                        setSelectedFile(null);
                        setSending(false);

                        if (fileInputRef.current) {
                            fileInputRef.current.value = "";
                        }
                    }

                    setError("");
                }

                else if (data.type === "error") {
                    pendingClientIdRef.current = null;
                    setError(data.detail || "The message could not be sent.");
                    setSending(false);
                }

                else if (data.type === "status_change") {
                    setStatus(`Ticket ${data.status}`);
                }

            } catch (err) {
                console.error("Invalid WebSocket response:", err);
                setError("Received an invalid response from the server.");
                setSending(false);
            }
        };

        socket.onerror = () => {
            setStatus("Connection error");
            setError("Could not connect to the messaging server.");
        };

        socket.onclose = (event) => {
            setStatus("Disconnected");
            pendingClientIdRef.current = null;
            setSending(false);

            if (event.code === 4404) {
                setError("This ticket was not found in MongoDB.");
            } else if (event.code === 4403) {
                setError("This website origin is not allowed by the backend.");
            } else if (event.code === 4400) {
                setError("The ticket ID is invalid.");
            } else if (event.code !== 1000) {
                setError(`Connection closed (code ${event.code}).`);
            }
        };

        return () => {
            socket.onopen = null;
            socket.onmessage = null;
            socket.onerror = null;
            socket.onclose = null;
            socket.close();

            if (socketRef.current === socket) {
                socketRef.current = null;
            }
        };
    }, [threadId]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages]);

    // Handle selecting a file.
    const handleFileChange = (event) => {
        const file = event.target.files?.[0];

        event.target.value = "";

        if (!file) return;

        const extension = file.name.includes(".")
            ? file.name.split(".").pop().toLowerCase()
            : "";

        if (!ALLOWED_EXTENSIONS.has(extension)) {
            setError(
                "Allowed files: PNG, JPG, GIF, WEBP, PDF, TXT, CSV, DOCX, XLSX and PPTX."
            );
            return;
        }

        if (file.size > MAX_FILE_SIZE) {
            setError("Attachments must be 5 MB or smaller.");
            return;
        }

        setSelectedFile(file);
        setError("");
    };

    // Send text, a file, or both through the WebSocket.
    const sendMessage = async () => {
        const text = message.trim();
        const file = selectedFile;

        if ((!text && !file) || sending) return;

        const socket = socketRef.current;

        if (!socket || socket.readyState !== WebSocket.OPEN) {
            setError("Not connected. Please wait for the chat to connect.");
            return;
        }

        setSending(true);
        setError("");

        try {
            const clientId =
                `${Date.now()}-${Math.random().toString(36).slice(2)}`;

            pendingClientIdRef.current = clientId;

            const payload = {
                type: "message",
                client_id: clientId,
                message: text,
                attachment: null
            };

            if (file) {
                if (file.size > MAX_FILE_SIZE) {
                    throw new Error("Attachments must be 5 MB or smaller.");
                }

                payload.attachment = {
                    filename: file.name,
                    content_type: file.type || "application/octet-stream",
                    data: await fileToBase64(file)
                };
            }

            // Keep the draft until the backend confirms delivery.
            socket.send(JSON.stringify(payload));

        } catch (err) {
            pendingClientIdRef.current = null;
            setError(err.message || "Could not send the message.");
            setSending(false);
        }
    };

    const getTime = (item) => {
        if (!item.timestamp_utc) return "";

        const date = new Date(item.timestamp_utc);

        return Number.isNaN(date.getTime()) ? "" : date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    return (
        <div className="chat-page">

            <div className="chat-header">
                <div className="profile"></div>
                <span>Ticket #{threadId}</span>
            </div>

            <div className="chat-messages">

                {messages.map((item, index) => {
                    const isCustomer =
                        item.sender === "customer" ||
                        item.author_id === "website";

                    const sender = isCustomer ? "me" : "other";

                    return (
                        <div
                            key={item.message_id || index}
                            className={`message-wrap ${sender}`}
                        >
                            <div className={`message-bubble ${sender}`}>

                                {(item.message || item.text) && (
                                    <div>{item.message || item.text}</div>
                                )}

                                {item.attachments?.map((attachment, fileIndex) => (
                                    <a
                                        key={`${attachment.filename}-${fileIndex}`}
                                        href={attachment.url}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        {attachment.filename || "Open attachment"}
                                    </a>
                                ))}

                            </div>

                            <span className="message-time">
                                {getTime(item)}
                            </span>
                        </div>
                    );
                })}

                {messages.length === 0 && status === "Connected" && (
                    <p>No messages yet. Send the first message!</p>
                )}

                <div ref={bottomRef}></div>

            </div>

            {error && (
                <p role="alert" style={{ color: "#ff6878" }}>
                    {error}
                </p>
            )}

            {selectedFile && (
                <div
                    className="selected-attachment"
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        padding: "8px 12px"
                    }}
                >
                    <span>📎 {selectedFile.name}</span>

                    <button
                        type="button"
                        onClick={() => setSelectedFile(null)}
                        disabled={sending}
                    >
                        Remove
                    </button>
                </div>
            )}

            <div className="chat-input-area">

                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden-file"
                    accept=".png,.jpg,.jpeg,.gif,.webp,.pdf,.txt,.csv,.docx,.xlsx,.pptx"
                    onChange={handleFileChange}
                />

                {/* Attachment button */}
                <button
                    type="button"
                    className="action-button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={status !== "Connected" || sending}
                    title="Attach a file (maximum 5 MB)"
                >
                    <img src={attachIcon} alt="Attach file" />
                </button>

                <input
                    type="text"
                    placeholder="Type your message..."
                    value={message}
                    maxLength={2000}
                    onChange={(event) => setMessage(event.target.value)}
                    onKeyDown={(event) => {
                        if (event.key === "Enter") {
                            event.preventDefault();
                            sendMessage();
                        }
                    }}
                    disabled={status !== "Connected" || sending}
                />

                {/* Send button */}
                <button
                    type="button"
                    className="action-button"
                    onClick={sendMessage}
                    disabled={
                        status !== "Connected" ||
                        sending ||
                        (!message.trim() && !selectedFile)
                    }
                    title="Send message"
                >
                    <img src={sendIcon} alt="Send" />
                </button>

            </div>

            <p className="connection-status">
                {sending ? "Sending..." : status}
            </p>

        </div>
    );
}

export default Messages;
