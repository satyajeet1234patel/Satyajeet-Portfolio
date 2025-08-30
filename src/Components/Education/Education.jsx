import React from 'react';
import './Education.css';
import theme_pattern from "../../assets/theme_pattern.svg";

const Education = () => {
  const data = [
    {
      title: "Lnct University - B.Tech CSE",
      details: "Batch: 2022 - 2026 | CGPA: 7.83",
      location: "Bhopal"
    },
    {
      title: "G B Pant H S School - Class XII",
      details: "Year: 2020 - 2021 | Percentage: 80.2%",
      location: "Bhopal"
    },
    {
      title: "G B Pant H S School - Class X",
      details: "Year: 2018 - 2019 | Percentage: 81.8%",
      location: "Bhopal"
    }
  ];

  return (
    <div id='education' className='education'>
      <div className="education-title">
        <h1>Education</h1>
        <img src={theme_pattern} alt="pattern" />
      </div>

      <div className="timeline">
        {data.map((item, index) => (
          <div
            key={index}
            className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
          >
            <div className="content">
              <h2>{item.title}</h2>
              <div className="details-box">
                <p>{item.details}</p>
                <p>{item.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;
