import { useState } from 'react';
import './App.css';

// Main website content
import EventsComponent from "./components/EventsComponent";
import ContactUs from "./components/ContactUs/ContactUs"; // Contact Us section

function App() {
  const [count, setCount] = useState(0); // optional, can remove if not needed

  return (
    <div className="App">
      {/* ----- Main Website ----- */}
      <EventsComponent />

      {/* ----- Contact Us Section ----- */}
      <ContactUs />
    </div>
  );
}

export default App;
