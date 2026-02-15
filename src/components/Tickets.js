import React, { useEffect, useState } from 'react';
import { getTickets } from '../api/ticketService';
 
function Tickets() {
  const [tickets, setTickets] = useState([]);
 
  useEffect(() => {
    getTickets()
      .then(res => setTickets(res.data))
      .catch(err => console.error(err));
  }, []);
 
  return (
<div>
<h2>Tickets</h2>
<ul>
        {tickets.map(ticket => (
<li key={ticket.id}>
            {ticket.title} - {ticket.status} (Created by: {ticket.createdByUser.userName})
</li>
        ))}
</ul>
</div>
  );
}
 
export default Tickets;