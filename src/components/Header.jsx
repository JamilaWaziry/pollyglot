import parrot from "../assets/parrot.png";
import worldMap from "../assets/World-Map.png";

function Header() {
  return (
    <header className="header">
      <img src={worldMap} className="world-map" alt="" />

      <div className="header-content">
        <img src={parrot} alt="Parrot" className="parrot" />

        <div>
          <h1>PollyGlot</h1>
          <p>Perfect Translation Every Time</p>
        </div>
      </div>
    </header>
  );
}

export default Header;
