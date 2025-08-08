import React from 'react'
import './Home.css'
import { NavLink } from 'react-router-dom'
import Loader from './Loader'

const Home = ({ cardData }) => {
 
  return (
    <div className='card-box'>
      <div className="img-List-Container">

        { cardData && cardData.length > 0 ? cardData.map((list, index) => {
          return (
            <div key={index} className='card-container'>
              <div className="img-container">

                <img className="img-container" src={list.strMealThumb} alt="" />
              </div>
              <div className="description">

                <h3 className='foodtitle'>{list.strMeal} </h3>
                <div className="paradiv">
                  <NavLink to={`/${list.idMeal}`}>
                    <button className='dataIdButton'>  Recipe</button>
                  </NavLink>

                </div>
              </div>

            </div>
          )
        }) :
      
          <div className="loaderDiv">
<Loader/>
           
          </div>}
      </div>

    </div>
  )
}

export default Home
