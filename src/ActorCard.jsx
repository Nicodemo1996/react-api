function ActorCard({ actor }) {
  // Fix per Tom Hardy e altri con URL relativi
  const imageUrl = actor.image.startsWith("http")
    ? actor.image
    : `https://lanciweb.github.io/demo/${actor.image}`;

  return (
    <div className="card">
      <div className="image-container">
        <img src={imageUrl} alt={actor.name} />
      </div>

      <div className="content">
        <h2>{actor.name}</h2>
        <p className="info">
          🎂 {actor.birth_year} • 🌍 {actor.nationality}
        </p>
        <p className="bio">{actor.bio}</p>
        <p className="awards">🏆 {actor.awards}</p>
      </div>
    </div>
  );
}

export default ActorCard;
