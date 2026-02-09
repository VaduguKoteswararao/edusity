import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png'

const Hero = () => {
  return (
    <div className='hero container'>
    <div className="hero-text">
      <h1>Education is a fundamental pillar</h1>
      <p>providing individuals with the knowledge, skills, and critical thinking abilities necessary to navigate life's complexities and contribute to their communities.</p>
      <button className='btn'>Explore More<img src={dark_arrow} alt='' /></button>
      </div>
    </div>
  )
}
 
export default Hero