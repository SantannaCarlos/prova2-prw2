import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Inicio.module.css';

export default function Inicio() {
  const [filmes, setFilmes] = useState([]);

  useEffect(() => {
    axios.get('https://690bb6076ad3beba00f5f5bd.mockapi.io/filmes')
      .then(res => setFilmes(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className={styles.container}>
      <h1 className={styles.titulo}>Lista de Filmes</h1>
      <div className={styles.lista}>
        {filmes.map((filme) => (
          <Link 
            to={`/ler/${filme.id}`} 
            key={filme.id} 
            className={styles.card}
          >
            <div className={styles.cardBody}>
              <p className={styles.id}>#{filme.id}</p>
              <h3 className={styles.nome}>{filme.nome}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
