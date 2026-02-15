//import logo from './logo.svg';
//import './App.css';
//
//function App() {
//  return (
//    <div className="App">
//      <header className="App-header">
//        <img src={logo} className="App-logo" alt="logo" />
//        <p>
//          Edit <code>src/App.js</code> and save to reload.
//        </p>
//        <a
//          className="App-link"
//          href="https://reactjs.org"
//          target="_blank"
//          rel="noopener noreferrer"
//        >
//          Learn React
//        </a>
//      </header>
//    </div>
//  );
//}
//
//export default App;
import React from 'react';
import Users from './components/Users';
import Tickets from './components/Tickets';
import TicketComments from './components/TicketComments';
 
function App() {
  return (
<div>
<h1>Support Ticketing System</h1>
<Users />
<Tickets />
<TicketComments />
</div>
  );
}
 
export default App;