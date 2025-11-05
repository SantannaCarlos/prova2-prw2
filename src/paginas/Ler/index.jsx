import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import styles from './Ler.module.css';

export default function Ler() {
  const [filme, setFilme] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    axios.get(`https://690bb6076ad3beba00f5f5bd.mockapi.io/filmes/${id}`)
      .then(res => setFilme(res.data))
      .catch(err => console.log(err));
  }, [id]);

  if (!filme) {
    return <div className={styles.loading}>Carregando...</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.titulo}>Detalhes do Filme</h1>
        <div className={styles.detalhes}>
          <div className={styles.campo}>
            <strong>ID:</strong>
            <span>{filme.id}</span>
          </div>
          <div className={styles.campo}>
            <strong>Nome:</strong>
            <span>{filme.nome}</span>
          </div>
          <div className={styles.campo}>
            <strong>Gênero:</strong>
            <span>{filme.genero}</span>
          </div>
          <div className={styles.campo}>
            <strong>Ano:</strong>
            <span>{filme.ano}</span>
          </div>
        </div>
        <div className={styles.botoes}>
          <Link to="/" className={styles.botaoVoltar}>Voltar</Link>
        </div>
      </div>
    </div>
  );
}
