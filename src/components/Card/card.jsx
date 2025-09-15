import React from "react";
import "./Card.css";

export default function Card({ title, text, imageUrl }) {
  return (
    <article className="card">
      <div className="card-media">
        <img src={imageUrl} alt={title} />
      </div>

      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <p className="card-text">{text}</p>
        <a className="card-btn" href="#">
          Read more
        </a>
      </div>
    </article>
  );
}
