import "./App.css";
import React from "react";
import hera from "./assets/hera.png";
import mypic from "./assets/mypic.png";
 
export default function App() {
  return (
    <div>
 
      <header className="header">
        <nav className="nav">
          <ul className="nav-list">
            <li><a href="#mypic">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
 
          <div className="logo-container">
            <img src={hera} alt="Logo" className="logo" />
          </div>
        </nav>
      </header>
 
      <section id="mypic" className="mypic">
        <div className="mypic-text">
          <h1>Hello, I'm Zhairris Surell</h1>
          <button className="btn">View my work</button>
        </div>
        <div className="mypic-image">
          <img src={mypic} alt="My Picture" />
        </div>
      </section>
 
      <section id="about" className="about">
        <h2>About Me</h2>
        <p>
            I am a student at National University MOA taking BSIT-MWA. I am 21 years old
            and I really enjoy eating good food. I also have the best grandmother because
            she has always supported me and encouraged me. I like learning new things
            about programming and I am currently practicing React and web development to
            improve my coding skills.
        </p>
      </section>
 
        <section id="projects" className="projects">
        <h2>My Projects</h2>
        <ul className="project-list">
          <li>
            <h3>Quizfy</h3>
            <p>A Quiz App that me and my friend created for our 2nd year project.</p>
          </li>
          <li>
            <h3>Sharky Bank </h3>
            <p>A bank i created for our 1st year project.</p>
          </li>
          <li>
            <h3>Lost and found</h3>
            <p>This was created by me and my groupmates for our 3rd year project</p>
          </li>
        </ul>
      </section>
 
      <section id="contact" className="contact">
        <h2>Contact me here: Number:099189238238
          Email: reese.manoban@gmai.com
        </h2>
     
      </section>
 
    </div>
   
  );
}