import React from 'react'
import './Hero.css'
import profile_png from '../../assets/profile_img.png'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Hero = () => {
  return (
    <div id='home' className='hero'>
        <img src={profile_png} alt="profile" />
        <h1>
          {/* 👇 Typing केवल नाम तक, comma बाहर */}
          <span className="typing">I'm Satyajeet Singh Patel</span>, Full Stack Developer based in India.
        </h1>
        <p>
          Full Stack Developer | Java | Skilled in MERN Stack | DSA | Basic Knowledge of APIs, Databases & Git | 
          Eager to Learn | Passionate about Web Development | Ready to Build and Grow
        </p>
        <div className='hero-action'>
          <div className="hero-connect">
            <AnchorLink className='anchor-link' offset={50} href='#contact'>Connect with me</AnchorLink>
          </div>
          <div className="hero-resume">My resume</div>
        </div>
     </div>
  )
}

export default Hero
