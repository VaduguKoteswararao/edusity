import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user_1 from '../../assets/user-1.png'
import user_2 from '../../assets/user-2.png'
import user_3 from '../../assets/user-3.png'
import user_4 from '../../assets/user-4.png'

const Testimonials = () => {
  const slider = useRef();
  let tx = 0;

const slideforword =()=>{
  if(tx > -50){
    tx -= 25;
  }
  slider.current.style.transform = `translatex(${tx}%)`;
}
const slidebackword =()=>{
  if(tx < 0){
    tx += 25;
  }
  slider.current.style.transform = `translatex(${tx}%)`;
}

  return (
    <div className='testimonials'>
      <img src={next_icon} alt='' className='next-btn' onClick={slideforword} />
      <img src={back_icon} alt='' className='back-btn' onClick={slidebackword} />
      <div className="slider">
        <ul ref={slider}>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={user_1} alt='' />
                <div>
                  <h3>Willam Jackson</h3>
                  <span>America, usa</span>
                </div>
              </div>
              <p>A master's degree is an advanced postgraduate academic degree, signifying a high level of expertise in a specific field of study or professional practice. It often involves in-depth research, specialized coursework, and culminates in a thesis or dissertation.</p>
            </div>
          </li>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={user_2} alt='' />
                <div>
                  <h3>Willam Henry</h3>
                  <span>America, usa</span>
                </div>
              </div>
              <p>A master's degree is an advanced postgraduate academic degree, signifying a high level of expertise in a specific field of study or professional practice. It often involves in-depth research, specialized coursework, and culminates in a thesis or dissertation.</p>
            </div>
          </li>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={user_3} alt='' />
                <div>
                  <h3>Willam Parker</h3>
                  <span>America, usa</span>
                </div>
              </div>
              <p>A master's degree is an advanced postgraduate academic degree, signifying a high level of expertise in a specific field of study or professional practice. It often involves in-depth research, specialized coursework, and culminates in a thesis or dissertation.</p>
            </div>
          </li>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src={user_4} alt='' />
                <div>
                  <h3>Willam Mark</h3>
                  <span>America, usa</span>
                </div>
              </div>
              <p>A master's degree is an advanced postgraduate academic degree, signifying a high level of expertise in a specific field of study or professional practice. It often involves in-depth research, specialized coursework, and culminates in a thesis or dissertation.</p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Testimonials