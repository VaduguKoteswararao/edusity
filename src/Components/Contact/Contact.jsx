import React from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'

const Contact = () => {

  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "53176609-8aa3-4f82-b2f7-19ff3250b0f2");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className='contact'>
      <div className='contact-col'>
        <h3>Send Us A Message <img src={msg_icon} alt="" /></h3>
        <p>Contact us pages are a bit undervalued in website design. Some designers save up all their creative energy for the homepage, the shop or the portfolio. While these pages are certainly the priority,
           the humble contact page is also worthy of attention.A contact page is the place where you provide information such as your email address, phone number, mailing address and location, created using an online form builder. Using attractive and compelling design ideas</p>
        <ul>
          <li><img src={mail_icon} alt="" />contact@vkrvkr065@gmail.com</li>
          <li><img src={phone_icon} alt="" />+1 123-456-7890</li>
          <li><img src={location_icon} alt="" />777 Kphb,Hyderabad,Telangana</li>
        </ul>
      </div>
      <div className='contact-col'>
          <form onSubmit={onSubmit}>
            <label>Your Name</label>
            <input type="text" name='name' placeholder='Enter Your Name' required/>
            <label>Your Mobile Number</label>
            <input type="tel" name='phone' placeholder='Enter Your Mobile Number' required />
            <label>Enter Your Message Here</label>
            <textarea name='message' rows='6' placeholder='Enter Your Message' required></textarea>
            <button type='submit' className='btn dark-btn'>Submit Now <img src={white_arrow} alt="" /></button>
          </form>
          <span>{result}</span>
      </div>
    </div>
  )
}

export default Contact