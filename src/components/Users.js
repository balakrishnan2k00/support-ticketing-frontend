import React, { useEffect, useState } from 'react';
import { getUsers } from '../api/userService';
 
function Users() {
  const [users, setUsers] = useState([]);
 
  useEffect(() => {
    getUsers()
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  }, []);
 
  return (
<div>
<h2>Users</h2>
<ul>
        {users.map(user => (
<li key={user.id}>{user.userName} ({user.role})</li>
        ))}
</ul>
</div>
  );
}
 
export default Users;