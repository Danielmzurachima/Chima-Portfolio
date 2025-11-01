import React from "react";
import "../assets/about.css";
import "../assets/images/profile.jpg";

function About() {
  return (
    <section id="about" className="py-5 ">
      <div className="container">
        <div className="row align-items-center">
          {/* Left: About Text */}
          <div className="col-md-6">
            <h2 className="fw-bold mb-4">About Me</h2>
            <p className="lead mb-3">
              I’m <strong>Daniel David Chima</strong>, a passionate <strong>Full Stack Developer</strong> 
              with expertise in building scalable, responsive, and visually appealing web applications.
            </p>
            <p className="mb-3">
              Experienced in <strong>React, Node.js, C#, Go, PHP, and MySQL</strong>, I love creating seamless 
              user experiences and bringing ideas to life through clean, maintainable code.
            </p>
            <p>
              I thrive on solving complex problems, collaborating with teams, and constantly learning 
              new technologies to stay ahead in the ever-evolving web development landscape.
            </p>
          </div>

          {/* Right: Image / Illustration */}
          <div className="col-md-6 text-center">
            <img 
              src="profile.jpg" 
              alt="About Daniel" 
              className="img-fluid rounded shadow-lg"
              style={{ maxWidth: "300px", border: "4px solid #0BC63B" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
