import React, { useEffect, useState } from "react";
import githubIcon from "../assets/images/github-icon.png";
import "../assets/projects.css";
import { fetchGithubRepos } from  "../assets/services/fetchGithub.js";

function Projects() {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    const username = "Danielmzurachima";

    // Function to fetch and update repos
    const updateRepos = async () => {
      const data = await fetchGithubRepos(username, 6);
      setRepos(data);
    };

    updateRepos(); // initial fetch

    // Update every second (1000ms)
    const interval = setInterval(updateRepos, 1000);

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  return (
    <section id="projects" className="py-5 text-white">
      <div className="container">
        <h2 className="fw-bold text-center mb-5">My Projects</h2>
        <div className="row g-3 justify-content-center">
          {repos.length === 0 && <p className="text-center">Loading projects...</p>}
          {repos.map((repo) => (
            <div className="col-sm-6 col-md-4 col-lg-3" key={repo.id}>
              <div className="card project-card text-center border-0 shadow-sm bg-secondary">
                <img src={githubIcon} alt="GitHub" className="card-img-top" />
                <div className="card-body p-3">
                  <h5 className="card-title mb-2"><b>{repo.name}</b></h5>
                  <p className="card-text mb-2">{repo.description || "No description"}</p>
                  <div className="mb-2">
                    <span className="badge bg-success me-1">{repo.language || "N/A"}</span>
                    ⭐ {repo.stargazers_count}
                  </div>
                  <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                    View
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
