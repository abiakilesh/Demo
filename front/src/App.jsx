import React from 'react';
import Card from './Card';

const cardData = [
  {
    icon: (
      <svg width="42" height="42" style={{display:'block'}}>
        <rect x="4" y="6" width="8" height="26" fill="#d8ff41"/>
        <rect x="16" y="6" width="8" height="26" fill="#d8ff41"/>
        <rect x="28" y="6" width="8" height="26" fill="#d8ff41"/>
      </svg>
    ),
    title: "Beginners friendly",
    desc: "Jump right in! Our resources cater to all skill levels, ensuring a smooth learning curve for newcomers."
  },
  {
    icon: (
      <svg width="42" height="42">
        <rect x="12" y="12" width="8" height="18" fill="#d8ff41"/>
        <rect x="22" y="22" width="8" height="8" fill="#d8ff41"/>
        <rect x="22" y="12" width="8" height="8" fill="#d8ff41"/>
      </svg>
    ),
    title: "Easy to implement",
    desc: "Get started effortlessly with our code snippets and integrate them into your project in no time."
  },
  {
    icon: (
      <svg width="42" height="42">
        <rect x="10" y="10" width="24" height="8" fill="#d8ff41"/>
        <rect x="10" y="22" width="8" height="8" fill="#d8ff41"/>
        <rect x="18" y="22" width="8" height="8" fill="#d8ff41"/>
        <rect x="26" y="22" width="8" height="8" fill="#d8ff41"/>
      </svg>
    ),
    title: "Performance optimized",
    desc: "Our effects are built with efficiency in mind: combining performance with creativity."
  }
];

function App() {
  return (
    <div className="container">
      <header className="header">
        <span className="logo">Made With Gsap</span>
        <nav className="nav">
          <span>Collection<sup>50</sup></span>
          <span>Pricing</span>
          <span>FAQ</span>
        </nav>
        <div className="right">
          <span className="signin">SIGN IN</span>
          <button className="start-btn">↳ START LEARNING NOW</button>
        </div>
      </header>
      <div className="card-row">
        {cardData.map((item, idx) =>
          <Card key={idx} {...item} />
        )}
      </div>
    </div>
  );
}

export default App;
