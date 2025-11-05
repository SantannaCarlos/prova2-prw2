import axios from 'axios';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './Apagar.module.css';

export default function Apagar() {
  const [idBusca, setIdBusca] = useState('');
  const [filme, setFilme] = useState(null);
  const [naoEncontrado, setNaoEncontrado] = useState(false);
  const navegar = useNavigate();

  const buscarFilme = () => {
    if (!idBusca) return;
    
    axios.get(`https://690bb6076ad3beba00f5f5bd.mockapi.io/filmes/${idBusca}`)
      .then(res => {
        setFilme(res.data);
        setNaoEncontrado(false);
      })
      .catch(err => {
        console.log(err);
        setNaoEncontrado(true);
        setFilme(null);
      });
  };

  const handleApagar = () => {
    const confirmacao = window.confirm('Tem certeza que deseja apagar este filme?');
    if (confirmacao) {
      axios.delete(`https://690bb6076ad3beba00f5f5bd.mockapi.io/filmes/${filme.id}`)
        .then(() => {
          navegar('/');
        })
        .catch(err => console.log(err));
    }
  };

  if (!filme && !naoEncontrado) {
    return (
      <div className={styles.container}>
        <div className={styles.card}>
          <h1 className={styles.titulo}>Apagar Filme</h1>
          <div className={styles.busca}>
            <label htmlFor="idBusca">Digite o ID do filme:</label>
            <input
              type="text"
              id="idBusca"
              className={styles.input}
              placeholder="ID do filme"
              value={idBusca}
              onChange={e => setIdBusca(e.target.value)}
            />
            <div className={styles.botoes}>
              <button onClick={buscarFilme} className={styles.botaoProcurar}>
                Procurar
              </button>
              <Link to="/" className={styles.botaoCancelar}>Cancelar</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (naoEncontrado) {
    return (
      <div className={styles.container}>
        <div className={styles.card}>
          <h1 className={styles.titulo}>Filme não encontrado</h1>
          <p className={styles.mensagem}>
            Não foi possível encontrar um filme com o ID informado.
          </p>
          <div className={styles.botoes}>
            <Link to="/" className={styles.botaoVoltar}>Voltar</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.titulo}>Apagar Filme</h1>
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
        <p className={styles.aviso}>
          Tem certeza que deseja apagar este filme?
        </p>
        <div className={styles.botoes}>
          <button onClick={handleApagar} className={styles.botaoApagar}>
            Apagar
          </button>
          <Link to="/" className={styles.botaoCancelar}>Cancelar</Link>
        </div>
      </div>
    </div>
  );
}
