import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'

const About = () => {
  return (
    <div className='about'>
        <div className="about-left">
            <img src={about_img} alt='' className='about-img'/>
            <img src={play_icon} alt='' className='play-icon'/>
        </div>
        <div className="about-right">
            <h3>About University</h3>
            <h2>Upgrade Your Skills And Talent For Your Feature</h2>
            <p>Education is more than just the acquisition of facts and figures; it's a holistic process that shapes character, instills values, and encourages a lifelong love of learning. It equips individuals with the tools to understand the world around them, develop problem-solving skills, and adapt to changing circumstances.</p>
            <p>Beyond individual benefits, education plays a vital role in the development of nations. A well-educated populace is essential for economic growth, social progress, and the advancement of democracy. By providing access to quality education for all, regardless of background, societies can create a more equitable.</p>
            <p>Education is a fundamental pillar of individual and societal progress, providing individuals with the knowledge, skills, and critical thinking abilities necessary to navigate life's complexities and contribute to their communities. It empowers individuals to make informed decisions, pursue fulfilling career.</p>
        </div>
    </div>
  )
}

export default About