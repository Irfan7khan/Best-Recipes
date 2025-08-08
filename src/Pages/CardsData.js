import React, { useEffect, useState } from 'react'
import Home from './Home';
const CardsData = ({ searchQure, }) => {
  const [data, setData] = useState([])
  useEffect(() => {
    if (!searchQure) return;
    let URL = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchQure}`
    let apiFunction = async () => {
      let receive = await fetch(URL)
      let promise = await receive.json()
      setData(promise.meals)
      console.log(promise)
    }
    apiFunction()
  }, [searchQure])
  return (
    <div>
      <Home cardData={data} />
    </div>
  )
}

export default CardsData
