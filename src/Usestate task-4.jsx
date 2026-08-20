import React, { useState } from "react";
import "./Usestate task-4.css";

export default function Usestate() {
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <header className="header">
        <div>
          <span className="small-title">REACT USESTATE</span>
          <h1>useState</h1>
          <p>Explore state management with React</p>
        </div>

        <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀ Light Mode" : "☾ Dark Mode"}
        </button>
      </header>

      <main className="container">

        <div className="welcome-card">
          <div className="welcome-icon">{isSignedIn ? "👋" : "🔐"}</div>

          <div className="welcome-content">
            <span className="label">
              {isSignedIn ? "WELCOME BACK" : "ACCOUNT"}
            </span>
            <h2>{isSignedIn ? "Welcome Naveenraj S!" : "Ready to get started?"}</h2>
            <p>
              {isSignedIn
                ? "You are successfully signed in."
                : "Sign in to continue."}
            </p>
          </div>

          {!isSignedIn ? (
            <button className="signin-btn" onClick={() => setIsSignedIn(true)}>
              Sign In
            </button>
          ) : (
            <button className="signout-btn" onClick={() => setIsSignedIn(false)}>
              Sign Out
            </button>
          )}
        </div>

        <div className="card">
          <div className="card-top">
            <div>
              <span className="label">STATE 01</span>
              <h2>Counter</h2>
            </div>
            <span className="state-tag">useState</span>
          </div>

          <div className="count">{count}</div>
          <span className="count-label">CURRENT COUNT</span>

          <div className="counter-buttons">
            <button className="minus" onClick={() => setCount(count - 1)}>−</button>
            <button className="reset" onClick={() => setCount(0)}>Reset</button>
            <button className="plus" onClick={() => setCount(count + 1)}>+</button>
          </div>
        </div>

        <div className="card">
          <div className="card-top">
            <div>
              <span className="label">STATE 02</span>
              <h2>Theme</h2>
            </div>
            <span className="light-tag">{darkMode ? "DARK" : "LIGHT"}</span>
          </div>

          <div className="theme-content">
            <div className="theme-icon">{darkMode ? "🌙" : "☀️"}</div>
            <div>
              <h3>{darkMode ? "Dark Theme" : "Light Theme"}</h3>
              <p>Change the appearance of the application.</p>
            </div>
          </div>

          <button className="switch-btn" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "Switch to Light" : "Switch to Dark"}
          </button>
        </div>

        <div className="state-card">
          <div className="state-heading">
            <div>
              <span className="label">STATE 03</span>
              <h2>Current State</h2>
            </div>
            <span className="active-tag">● LIVE</span>
          </div>

          <div className="state-info">
            <div><span>Count</span><strong>{count}</strong></div>
            <div><span>Theme</span><strong>{darkMode ? "Dark" : "Light"}</strong></div>
            <div><span>Account</span><strong>{isSignedIn ? "Signed In" : "Signed Out"}</strong></div>
          </div>
        </div>
      </main>

      <footer>React State Practice • useState • Events • Conditional Rendering</footer>
    </div>
  );
}