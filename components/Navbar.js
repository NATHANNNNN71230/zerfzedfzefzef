import styles from '../styles/Navbar.module.css';

/**
 * Navigation bar component for Epione.
 *
 * The bar implements a glassmorphism effect using semi‑transparent
 * backgrounds and a backdrop blur. It contains the clinic’s logo on
 * the left, two anchor links in the middle and a Doctolib button on
 * the right. The Doctolib logo is rendered from a public asset
 * (stored in the `public` folder). Links can be updated once the
 * corresponding pages are available.
 */
export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.left}>
        <img src="/logo.png" alt="Epione logo" className={styles.logo} />
      </div>
      <div className={styles.center}>
        {/* Anchor links point to sections that will be defined later */}
        <a href="#contact">Contact</a>
        <a href="#apropos">À&nbsp;Propos</a>
      </div>
      <div className={styles.right}>
        <a
          href="https://www.doctolib.fr/"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.doctolibButton}
        >
          <img
            src="/doctolib.svg"
            alt="Doctolib"
            className={styles.doctolibLogo}
          />
        </a>
      </div>
    </nav>
  );
}