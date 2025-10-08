import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './header.css';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();


  const estaNaHome = location.pathname === '/';

  const irParaHome = () => {
    if (!estaNaHome) {
      setSelected(0);
      fecharPopups();
      navigate('/');
    }
  };


  const [selected, setSelected] = useState(0);
  const [mostrarCadastro, setMostrarCadastro] = useState(false);
  const [mostrarLogin, setMostrarLogin] = useState(false);

  const toggleCadastro = () => {
    setSelected(1);
    setMostrarCadastro(!mostrarCadastro);
    setMostrarLogin(false);
  };

  const toggleLogin = () => {
    setSelected(2);
    setMostrarLogin(!mostrarLogin);
    setMostrarCadastro(false);
  };

   const fecharPopups = () => {
  setMostrarCadastro(false);
  setMostrarLogin(false);
  setSelected(null); 
};

  return (
    <div className="header-container">
      <h1>T-Chef</h1>
      <div className="botoes">
        <button
          className={`btn-nav ${estaNaHome ? 'ativo' : 'inativo'}`}
          onClick={irParaHome}
        >
          Página Principal
        </button>

        <div className="botao-com-popup">
          <button
            className={`btn-nav ${selected === 1 ? 'ativo' : 'inativo'}`}
            onClick={toggleCadastro}
          >
            Cadastro
          </button>
          {mostrarCadastro && (
            <div className="caixa-modal">
              <h2>Cadastro</h2>
              <ul>
                <li><button>Funcionário</button></li>
                <li><button>Cliente</button></li>
                <li><button>Chef</button></li>
              </ul>
              <button className="botao-fechar" onClick={fecharPopups}>Fechar</button>
            </div>
          )}
        </div>

        <div className="botao-com-popup">
          <button
            className={`btn-nav ${selected === 2 ? 'ativo' : 'inativo'}`}
            onClick={toggleLogin}
          >
            Login
          </button>
          {mostrarLogin && (
            <div className="caixa-modal">
              <h2>Login</h2>
              <ul>
                <li><button>Entrar como Cliente</button></li>
                <li><button>Entrar como Empresa</button></li>
              </ul>
              <button className="botao-fechar" onClick={fecharPopups}>Fechar</button>
            </div>
          )}
        </div>

        <button
          className={`btn-nav ${selected === 3 ? 'ativo' : 'inativo'}`}
          onClick={() => { setSelected(3); fecharPopups(); }}
        >
          Sobre Nós
        </button>
      </div>
    </div>
  );
};

export default Header;