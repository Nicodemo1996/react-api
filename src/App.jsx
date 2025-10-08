import { useEffect, useState } from "react";
import ActorCard from "./ActorCard";
import "./App.css";

function App() {
  const [actors, setActors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://lanciweb.github.io/demo/api/actors/")
      .then((res) => res.json())
      .then((data) => {
        setActors(data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <h2>🎬 Caricamento in corso...</h2>
      </div>
    );
  }

  return (
    <div className="app">
      <h1>CAST CINEMATOGRAFICO 🎭</h1>

      <div className="grid">
        {actors.map((actor) => (
          <ActorCard key={actor.name} actor={actor} />
        ))}
      </div>
    </div>
  );
}

export default App;
