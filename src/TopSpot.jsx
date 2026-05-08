import "./App.css";

const earthRadius = 3958.8;
function calculateDistance(lat1, long1, lat2, long2) {
  const rlat2 = (lat2 * Math.PI) / 180; //convert spot location to radians for Haversine formula
  const rlong2 = (long2 * Math.PI) / 180;

  let distance =
    2 *
    earthRadius *
    Math.asin(
      Math.sqrt(
        Math.sin((rlat2 - lat1) / 2) ** 2 +
          Math.cos(lat1) *
            Math.cos(rlat2) *
            Math.sin((rlong2 - long1) / 2) ** 2,
      ),
    );
  return Number(distance.toFixed(2));
}

const TopSpot = ({ name, description, userLat, userLong, location }) => (
  <div data-testid="topspot">
    <a
      href={`https://maps.google.com/?q=${location[0]},${location[1]}`}
      target="_blank"
      className="btn">
      <div className="spot">
        <h4>{name}</h4>
        <p>{description}</p>
        <p>
          Distance from current location:{" "}
          {calculateDistance(userLat, userLong, location[0], location[1])} miles
        </p>
      </div>
    </a>
  </div>
);

export default TopSpot;
