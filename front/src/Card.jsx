import React, { useRef } from "react";
import { gsap } from "gsap";
import "./Card.css";

export default function Card({ icon, title, desc }) {
  const cardRef = useRef();

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const y = e.clientY - rect.top;
    const centerY = rect.height / 2;
    const deltaY = y - centerY;
    // limit movement (max 40px up/down)
    const maxMove = 40;
    const move = Math.max(-maxMove, Math.min(maxMove, deltaY / 2));
    gsap.to(card, { y: move, duration: 0.15, ease: "power3.out" });
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, { y: 0, duration: 0.3, ease: "power3.out" });
  };

  return (
    <div
      ref={cardRef}
      className="card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="icon">{icon}</div>
      <h2>{title}</h2>
      <p>{desc}</p>
    </div>
  );
}
