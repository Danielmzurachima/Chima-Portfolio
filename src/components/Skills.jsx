import React from "react";

function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Bootstrap", "Git"];

  return (
    <section id="skills" className="py-5 bg-light">
      <div className="container text-center">
        <h2 className="fw-bold mb-4">Skills</h2>
        <div className="d-flex flex-wrap justify-content-center gap-3">
          {skills.map((skill) => (
            <span key={skill} className="badge bg-primary p-3 fs-6">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
