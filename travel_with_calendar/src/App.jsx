import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import './App.css'
import TravelList from './components/TravelList';
import TravelForm from './components/TravelForm';
import NavBar from './components/NavBar';
import Calendar from './components/Calendar';
import { AuthProvider } from './context/context';
import ProtectedRoute from './components/Protected';
import Login from './components/Login';

function App() {
  const [travelData, setTravelData] = useState([]);

  const handleTravelData = (data) => {
    setTravelData((prevData) => [...prevData, data]);
  };

  return (
    <>
      <AuthProvider>
      <NavBar />
        <Routes>

          <Route path="/" element={<TravelList travels={travelData} />} />

          <Route path="/form" element={<ProtectedRoute><TravelForm sendDataToApp={handleTravelData} /></ProtectedRoute>} />

          <Route path="/calendar" element={<Calendar travels={travelData} />} />

          <Route path="/login" element={<Login />} />

        </Routes>
      </AuthProvider>
    </>
  )
}

export default App
