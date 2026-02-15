import React,{useEffect,useState} from 'react';
import { getTickets } from '../api/ticketService';

function TicketsLists(){
const [tickets,setTickets] = useState([]);

useEffect(()=>{
    getTickets()
    .then(response => setTickets(response.data))
    .catch(err => console.error(err));
},[]);

return(
    <div><h2>Tickets</h2>
    <ul>
        {tickets.map(ticket=>(
            <li key={ticket.id}>{ticket.title} - {ticket.status}</li>
        ))}
    </ul>
    </div>
);
}

export default TicketsLists