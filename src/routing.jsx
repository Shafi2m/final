import { Routes, Route } from "react-router-dom";
import Messages from "./Pages/Messages/Messages";
import Helpform from "./Pages/Helpform/Helpform";
import Support from "./Pages/Support/Support";
import SupportTickets from "./Pages/Support Tickets/support-tickets";
import TicketReview from "./Pages/Ticket Review/ticket-review";
import TicketError from "./Pages/Ticket Error/ticket-error"
import TicketRecieved from "./Pages/Ticket Recieved/ticket-recieved"

export default function Pages() {
    return (
        <Routes>
            <Route path="/helpform" element={<Helpform />} />
            <Route path="/messages/:threadId" element={<Messages />} />
            <Route path="/support/" element={<Support/>}/>
            <Route path="/Support-tickets" element={<SupportTickets />} />
            <Route path="/ticket-review" element={<TicketReview />} />
            <Route path="/ticket-error" element={<TicketError />} />
            <Route path="/ticket-recieved" element={<TicketRecieved/>}/>
        </Routes>
    );
}