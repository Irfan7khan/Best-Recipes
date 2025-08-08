import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import './CardDetailes.css'

const CardDetailes = () => {
    let { id } = useParams()
    const [idData, setIdData] = useState(null)
    useEffect(() => {
        let URL = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`

        let infoId = async () => {
            let promise = await fetch(URL)
            let receive = await promise.json()
            setIdData(receive.meals[0])
        }
        infoId()
    }, [id])
    if (!idData) {
        return <p>Loading... or No data found for this ID</p>
    }
    return (
        <div className='idimg-container'>
            
                <div className="img-div">
                    <img className='idImg' src={idData.strMealThumb} alt="" />
                </div>
                <div className="infoImg">
                    <span className='idImgTitle'>{idData.strMeal}</span>
                    <div className="paraDiv">
                        <p className="paraDiv">
                            {idData.strInstructions}
                        </p>
                    </div>
                    <a href={idData.strYoutube}> <button className='idVideoBtn'>Recipe Video</button></a>
                </div>
           
        </div>
    )
}

export default CardDetailes
