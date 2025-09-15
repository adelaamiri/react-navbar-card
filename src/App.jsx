import React from "react";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Card from "./components/Card/card";

const cardData = [
  {
    id: 1,
    title: "React Basics",
    text: "Introduction to React: JSX, components, props and how React renders UI.",
    imageUrl: "https://picsum.photos/seed/react-basics/800/450",
  },
  {
    id: 2,
    title: "State & Hooks",
    text: "useState and useEffect explained with practical examples and patterns.",
    imageUrl: "https://picsum.photos/seed/hooks/800/450",
  },
  {
    id: 3,
    title: "Routing with React Router",
    text: "Client-side routing, nested routes, Link vs NavLink, and parameters.",
    imageUrl: "https://picsum.photos/seed/router/800/450",
  },
  {
    id: 4,
    title: "Component Composition",
    text: "Designing reusable components, children, render props and composition patterns.",
    imageUrl: "https://picsum.photos/seed/components/800/450",
  },
  {
    id: 5,
    title: "Context API",
    text: "Share state across the tree with Context: provider, consumer, and pitfalls.",
    imageUrl: "https://picsum.photos/seed/context/800/450",
  },
  {
    id: 6,
    title: "State Management (Redux)",
    text: "When to use Redux or alternatives, actions, reducers, and async flows.",
    imageUrl: "https://picsum.photos/seed/redux/800/450",
  },
  {
    id: 7,
    title: "Testing (Jest + React Testing Library)",
    text: "Write unit and integration tests for components and hooks.",
    imageUrl: "https://picsum.photos/seed/testing/800/450",
  },
  {
    id: 8,
    title: "Build & Deploy",
    text: "Optimize bundle, set up CI/CD, and deploy to Netlify / Vercel.",
    imageUrl: "https://picsum.photos/seed/deploy/800/450",
  },
];

export default function App() {
  return (
    <div className="app-root">
      <Navbar />

      <main className="container">
        <h1 className="page-title">React Learning Roadmap</h1>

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
        &copy; {new Date().getFullYear()} React Study • All rights reserved
      </footer>
    </div>
  );
}
