import "./App.css";

import TopSpot from "./TopSpot";

const TopSpots = ({ spots, userLat, userLong }) => {
  return (
    <div data-testid="topspots">
      {spots.map((spot) => (
        <TopSpot
          key={spot.id}
          name={spot.name}
          description={spot.description}
          location={spot.location}
          userLat={userLat}
          userLong={userLong}
        />
      ))}
    </div>
  );
};

export default TopSpots;
