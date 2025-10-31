
import styles from "../../styles/Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>🛍️ Appscrip Store</div>
          <p>Home</p>
          <p>Shop</p>
          <p>Contact</p>
      
     
      <input className={styles.inputField} type="text" placeholder="Search products..." />
    </header>
  );
}
