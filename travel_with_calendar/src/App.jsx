import { useState } from 'react'
import './App.css'
import TravelList from './components/TravelList';
import TravelForm from './components/TravelForm';

function App() {
  const [travelData, setTravelData] = useState([]);

  const handleTravelData = (data) => {
    setTravelData((prevData) => [...prevData, data]);
  };

  return (
    <>
      <TravelForm sendDataToApp={handleTravelData} />
      <TravelList travels={travelData} />
    </>
  )
}

export default App
