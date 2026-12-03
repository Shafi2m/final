import "./header.css";
import notificationBell from "../assets/Component 1.svg";

export default function Header({ title, date }) {
  return (
    <header className="full-header">
      <button className="logout-btn">Log Out</button>

      <div className="dark-mode-header">
        <p>{date}</p>
        <h2>{title}</h2>
      </div>

      <div className="notification-bell">
        <img src={notificationBell} alt="Notification Bell" />
      </div>
    </header>
  );
}
