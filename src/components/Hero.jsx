import React, { useEffect, useState } from "react";
import "../assets/hero.css";
import "../assets/main.css";
import profilePic from "../assets/images/profile.jpg";
import { fetchGithubStats } from "../assets/services/fetchGithub.js";

function Hero() {
  const [fadeIn, setFadeIn] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const [stats, setStats] = useState({
    projects: 0,
    followers: 0,
    following: 0,
  });

  useEffect(() => {
    setTimeout(() => setFadeIn(true), 150);

    const handleScroll = () => {
      const element = document.querySelector(".stats");
      if (element) {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) setStatsVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!statsVisible) return;

    const duration = 1500;
    const start = performance.now();

    const animate = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      setStats((prev) => ({ ...prev, experience: Math.floor(progress * 12), projects: Math.floor(progress * 15) }));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [statsVisible]);

  // Fetch GitHub followers/following
  useEffect(() => {
    async function getGithubStats() {
      const githubStats = await fetchGithubStats("Danielmzurachima");
      setStats((prev) => ({ ...prev, followers: githubStats.followers, following: githubStats.following }));
    }
    getGithubStats();
  }, []);

  return (
    <section
      id="home"
      className="hero-section vh-100 d-flex flex-column flex-md-row justify-content-between align-items-center text-center text-md-start px-3"
    >
      {/* Left content */}
      <div className={`left order-1 order-md-0 w-100 w-md-50 ${fadeIn ? "fade-in" : ""}`}>
        <div className={`line mb-3 ${fadeIn ? "line-animate" : ""}`} />
        <h1 className="title display-4 fw-bold mb-3">
          Hi, I’m <span className="text-primary">Danielmzurachima</span>
        </h1>
        <p className="lead mb-4">
          I’m a <strong>Full Stack Developer</strong> passionate about building scalable and beautiful web applications.
        </p>

        <div className="stats d-flex flex-wrap gap-4 mt-4">
          
          <div className="stat-item text-start">
            <span className="stat-value display-6 fw-bold">{stats.projects}+</span>
            <div className="stat-label">Projects Completed</div>
          </div>
          <div className="stat-item text-start">
            <span className="stat-value display-6 fw-bold">{stats.followers}</span>
            <div className="stat-label">GitHub Followers</div>
          </div>
          <div className="stat-item text-start">
            <span className="stat-value display-6 fw-bold">{stats.following}</span>
            <div className="stat-label">Following</div>
          </div>
        </div>
      </div>

      {/* Right: Profile Image */}
      <div className={`right d-flex justify-content-center align-items-center order-0 order-md-1 w-100 w-md-50 ${fadeIn ? "fade-in" : ""}`}>
        <div className="profile-wrap position-relative">
          <img
            src={profilePic}
            alt="Profile"
            className="img-fluid rounded-circle shadow-lg"
            style={{ width: 280, height: 280, objectFit: "cover", border: "4px solid #0BC63B" }}
          />
          <div className="avatar-bg" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
