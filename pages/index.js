import Navbar from '../components/Navbar';
import styles from '../styles/Home.module.css';

/**
 * Home page for the Epione website.  
 *
 * The page uses a full‑screen background image defined in the
 * global stylesheet. A glassmorphism navigation bar is layered on
 * top of the background and anchored at the top of the viewport.
 */
export default function Home() {
  return (
    <div className={styles.container}>
      {/* Navigation bar with logo, navigation links and Doctolib button */}
      <Navbar />
      <main className={styles.main}>
        {/* Main content can be added here in the future */}
      </main>
    </div>
  );
}