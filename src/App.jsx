import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './App.css';
import AddRoom from './components/room/AddRoom';

function App() {
   return (
      <div className="app-root">
         <AddRoom />
      </div>
   );
}

export default App;
