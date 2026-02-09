import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Programs from './Components/Programs/Programs'
import Title from './Components/Title/Title'
import About from './Components/About/About'
import Campus from './Components/Campus/Campus'
import Testimonials from './Components/Testimonials/Testimonials'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <div className='container'>
        <Title subtitle='OUR PROGRAMS' title='What We Offer'/>
        <Programs/>
        <About/>
        <Title subtitle='OUR GALLARY' title='Campuus Photos'/>
        <Campus/>
        <Title subtitle='OUR TESTIMONIALS' title='What Student Says'/>
        <Testimonials/>
        <Title subtitle='CONTACT US' title='GET IN TOUCH'/>
        <Contact/>
        <Footer/> 
      </div>
      
      
      
    </div>
  )
}

export default App