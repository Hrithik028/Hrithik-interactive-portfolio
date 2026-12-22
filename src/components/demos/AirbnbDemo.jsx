import { useState } from "react";
import map from "../../assets/overview/fig-map.webp";
import rooms from "../../assets/overview/fig-rooms.webp";
import amenities from "../../assets/overview/fig-amenities.webp";
import styles from "../../styles/Demos.module.css";

const FIGURES = [
  { label: "By neighbourhood", src: map, alt: "Map of Sydney neighbourhoods coloured by average nightly Airbnb price. The northern beaches and the harbour's east are the most expensive." },
  { label: "By room type", src: rooms, alt: "Violin and box plots of nightly price for each Airbnb room type." },
  { label: "By amenity and host", src: amenities, alt: "Grouped bars comparing average price by amenity and by how many listings the host has." },
];

export default function AirbnbDemo() {
  const [active, setActive] = useState(0);
  const figure = FIGURES[active];

  return (
    <div className={styles.stack}>
      <div className={styles.buttonRowFlush}>
        {FIGURES.map((f, i) => (
          <button
            key={f.label}
            type="button"
            className={i === active ? styles.primary : styles.button}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <img className={styles.figure} src={figure.src} alt={figure.alt} />
    </div>
  );
}
