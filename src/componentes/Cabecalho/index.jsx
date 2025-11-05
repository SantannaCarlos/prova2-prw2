import { Link } from 'react-router-dom';
import styles from './Cabecalho.module.css';

export default function Cabecalho() {
  return (
    <header className={styles.cabecalho}>
      <nav>
        <h1 className={styles.titulo}>Catálogo de Filmes</h1>
        <ul className={styles.menu}>
          <li>
            <Link to="/" className={styles.link}>Início</Link>
          </li>
          <li>
            <Link to="/criar" className={styles.link}>Criar</Link>
          </li>
          <li>
            <Link to="/alterar" className={styles.link}>Alterar</Link>
          </li>
          <li>
            <Link to="/apagar" className={styles.link}>Apagar</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
