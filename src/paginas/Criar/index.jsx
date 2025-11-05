import axios from 'axios';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './Criar.module.css';

export default function Criar() {
  const [valores, setValores] = useState({
    nome: '',
    genero: '',
    ano: ''
  });
  const navegar = useNavigate();

  const handleSubmit = (evento) => {
    evento.preventDefault();
    axios.post('https://690bb6076ad3beba00f5f5bd.mockapi.io/filmes', valores)
      .then(res => {
        console.log(res);
        navegar('/');
      })
      .catch(err => console.log(err));
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.titulo}>Adicionar Filme</h1>
        <form onSubmit={handleSubmit}>
          <div className={styles.campo}>
            <label htmlFor="nome">Nome:</label>
            <input
              type="text"
              name="nome"
              id="nome"
              className={styles.input}
              placeholder="Digite o nome do filme"
              value={valores.nome}
              onChange={e => setValores({ ...valores, nome: e.target.value })}
              required
            />
          </div>
          <div className={styles.campo}>
            <label htmlFor="genero">Gênero:</label>
            <input
              type="text"
              name="genero"
              id="genero"
              className={styles.input}
              placeholder="Digite o gênero"
              value={valores.genero}
              onChange={e => setValores({ ...valores, genero: e.target.value })}
              required
            />
          </div>
          <div className={styles.campo}>
            <label htmlFor="ano">Ano:</label>
            <input
              type="text"
              name="ano"
              id="ano"
              className={styles.input}
              placeholder="Digite o ano"
              value={valores.ano}
              onChange={e => setValores({ ...valores, ano: e.target.value })}
              required
            />
          </div>
          <div className={styles.botoes}>
            <button type="submit" className={styles.botaoCriar}>Criar</button>
            <Link to="/" className={styles.botaoCancelar}>Cancelar</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
