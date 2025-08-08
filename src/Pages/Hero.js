import React from 'react'
import './Hero.css'
import food_img from '../Images/brooke-lark-4J059aGa5s4-unsplash.jpg'
const Hero = () => {
  return (
    <div className='HeroContainer'>
      <div className="text-container">
      <h2 className='herotitlesection'>Every recipe hides a secret of taste</h2>
      <p className='sectionText' >🍲 Welcome to Your Food Recipe App!
        Just type your favorite dish and get delicious recipes – something new every time.
        Whether it’s spicy Indian curry or tangy Chinese noodles, you’ll find everything here.
        Every search brings a new flavor, a new experience.
         To view the recipe, click on the "Recipe" button.</p>

      </div>
      <img className='heroImg' src={food_img} alt="" />
    </div>
  )
}

export default Hero

