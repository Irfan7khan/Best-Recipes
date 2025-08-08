
import { useState } from 'react';
import Navbar from './component/Navbar';
import CardsData from './Pages/CardsData';
import { Routes, Route } from 'react-router-dom';
import CardDetailes from './Pages/CardDetailes';
import Footer from './Pages/Footer';
import Hero from './Pages/Hero';



function App() {
  const [inputData, setInputData] = useState("")
  const [buttonData, setbuttontData] = useState("")
  const [showResult, setShowResult] = useState(false)
  const handleButtonClick = () => {
    if (inputData.trim() !== "") {
      setbuttontData(inputData)
      setShowResult(true)
    }
  }
  return (
    <div className="App">
      <Navbar getData={setInputData} onSearchClick={handleButtonClick} />
      <Routes>
        <Route path='/' element={!showResult ? (<Hero />) : (<CardsData searchQure={buttonData} />)} />
        <Route path='/:id' element={<CardDetailes />} />
      </Routes>
      <Footer />
    </div>
  );
}


export default App;
