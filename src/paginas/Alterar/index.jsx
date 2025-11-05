import axios from 'axios';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './Alterar.module.css';

export default function Alterar() {
  const [idBusca, setIdBusca] = useState('');
  const [filme, setFilme] = useState(null);
  const [naoEncontrado, setNaoEncontrado] = useState(false);
  const [valores, setValores] = useState({
    nome: '',
    genero: '',
    ano: ''
  });
  const navegar = useNavigate();

  const buscarFilme = () => {
    if (!idBusca) return;
    
    axios.get(`https://690bb6076ad3beba00f5f5bd.mockapi.io/filmes/${idBusca}`)
      .then(res => {
        setFilme(res.data);
        setValores({
          nome: res.data.nome,
          genero: res.data.genero,
          ano: res.data.ano
        });
        setNaoEncontrado(false);
      })
      .catch(err => {
        console.log(err);
        setNaoEncontrado(true);
        setFilme(null);
      });
  };

  const handleAlterar = (evento) => {
    evento.preventDefault();
    axios.put(`https://690bb6076ad3beba00f5f5bd.mockapi.io/filmes/${filme.id}`, valores)
      .then(res => {
        navegar('/');
      })
      .catch(err => console.log(err));
  };

  if (!filme && !naoEncontrado) {
    return (
      <div className={styles.container}>
        <div className={styles.card}>
          <h1 className={styles.titulo}>Alterar Filme</h1>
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
        <h1 className={styles.titulo}>Alterar Filme</h1>
        <form onSubmit={handleAlterar}>
          <div className={styles.campo}>
            <label htmlFor="nome">Nome:</label>
            <input
              type="text"
              name="nome"
              id="nome"
              className={styles.input}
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
              value={valores.ano}
              onChange={e => setValores({ ...valores, ano: e.target.value })}
              required
            />
          </div>
          <div className={styles.botoes}>
            <button type="submit" className={styles.botaoAlterar}>Alterar</button>
            <Link to="/" className={styles.botaoCancelar}>Cancelar</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
