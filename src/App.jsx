import React from "react";
import Card from "./components/Card";
import "./App.css";

const cardData = [
  {
    id: 1,
    title: "React Basics",
    text: "Learn about components, props, and state.",
    imageUrl: "https://via.placeholder.com/300x180",
  },
  {
    id: 2,
    title: "React Router",
    text: "Understand navigation in React apps.",
    imageUrl: "https://via.placeholder.com/300x180",
  },
  {
    id: 3,
    title: "State Management",
    text: "Learn how to manage state with Context or Redux.",
    imageUrl: "https://via.placeholder.com/300x180",
  },
];

export default function App() {
  return (
    <div className="app-root">
      <Navbar />

      <main className="container">
        <h1 className="page-title">Learning React Cards</h1>
        <div className="cards-grid">
          {cardData.map((card) => (
            <Card
              key={card.id}
              title={card.title}
              text={card.text}
              imageUrl={card.imageUrl}
            />
          ))}
        </div>
      </main>

      <footer className="footer">
        &copy; {new Date().getFullYear()} My React App
      </footer>
    </div>
  );
}
