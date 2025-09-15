import React from "react";
import "./Card.css";

export default function Card({ title, text, imageUrl }) {
  return (
    <div className="card">
      <img src={imageUrl} alt={title} className="card-image" />
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <p className="card-text">{text}</p>
        <button className="card-btn">Read more</button>
      </div>
    </div>
  );
}
