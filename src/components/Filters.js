// src/components/Filters.js
import styles from "../../styles/Filters.module.css";

export default function Filters() {
  return (
    <div className={styles.filters}>
      <h2 className={styles.filterTitle}>Filters</h2>;
      <label>
        Category:
        <select>
          <option>All</option>
          <option>Men’s clothing</option>
          <option>Women’s clothing</option>
          <option>Electronics</option>
          <option>Jewelry</option>
        </select>
      </label>
      <label>
        Price Range:
        <input type="range" min="0" max="200" />
      </label>
    </div>
  );
}
