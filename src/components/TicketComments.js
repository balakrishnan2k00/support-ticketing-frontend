import React, { useEffect, useState } from 'react';
import { getComments } from '../api/commentService';
 
function TicketComments() {
  const [comments, setComments] = useState([]);
 
  useEffect(() => {
    getComments()
      .then(res => setComments(res.data))
      .catch(err => console.error(err));
  }, []);
 
  return (
<div>
<h2>Ticket Comments</h2>
<ul>
        {comments.map(comment => (
<li key={comment.id}>
            {comment.commentText} (By: {comment.user.userName} on Ticket: {comment.ticket.title})
</li>
        ))}
</ul>
</div>
  );
}
 
export default TicketComments;