import React from 'react'
import './About.css'
import theme_pattern from "../../assets/theme_pattern.svg";
import profile_img from "../../assets/profile_img.png";



const About = () => {
  return (
    <div id='about' className='about'>
       <div className="about-title">
        <h1>About me </h1>
        <img src={theme_pattern} alt="pattern" />
       </div>
       <div className="about-sections">
        <div className="about-left">
            <img src={profile_img} alt="" />
        </div>
        <div className="about-right">
            <div className="about-para">
                <p>I am a passionate and dedicated Java Full Stack Developer, currently starting my journey as a fresher. I have hands-on knowledge of Core Java, Spring Boot for backend development, and front-end technologies like HTML, CSS, and JavaScript.</p>
                <p>I’m also familiar with MySQL, RESTful APIs, and version control using Git. I am eager to apply my skills in real-world projects, continuously learn new technologies, and grow as a developer. I’m highly motivated to contribute to team success through hard work and a strong learning attitude.</p>
            </div>
            <div className="about-skills">
                <div className="about-skill"><p>HTML & CSS </p><hr style={{width:"70%"}} /></div>
                <div className="about-skill"><p>JAVA </p><hr style={{width:"50%"}} /></div>
                <div className="about-skill"><p>JavaScript</p><hr style={{width:"60%"}} /></div>
                <div className="about-skill"><p>DSA </p><hr style={{width:"40%"}} /></div>
                <div className="about-skill"><p>MySql</p><hr style={{width:"55%"}} /></div>
                <div className="about-skill"><p>JDBC & JSP</p><hr style={{width:"50%"}} /></div>
                <div className="about-skill"><p>React JS </p><hr style={{width:"40%"}} /></div>
            </div>
        </div>
       </div>
       <div className="about-achievements">
        <div className="about-achievement">
            <h1>FRESHER</h1>
            <p>READY TO LEARN & GROW</p>
        </div>
        <hr />
        <div className="about-achievement">
            <h1>6+</h1>
            <p>PROJECTS COMPLETED</p>
        </div>
        <hr />
        <div className="about-achievement">
            <h1>JAVA</h1>
            <p>FULL STACK DEVELOPER</p>
        </div>
       </div>      
    </div>
  )
}

export default About