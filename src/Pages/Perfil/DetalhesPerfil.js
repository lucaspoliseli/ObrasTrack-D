import React from 'react';
import { useNavigate } from 'react-router-dom';
import Botao from '../../components/Botao/Botao';
import InputForm from '../../components/Formulario/InputForm';
import './DetalhesPerfil.css';
import { useAuth } from '../../AuthContext/AuthContext';

function DetalhesPerfil() {
  const navigate = useNavigate();
  const { user } = useAuth(); // novo: tenta pegar do contexto

  // fallback: se ainda não tiver no contexto, tenta pegar das chaves antigas
  const legacy =
    user ||
    JSON.parse(
      localStorage.getItem('currentUser') ||
      localStorage.getItem('usuarioLogado') ||
      'null'
    );

  const u = legacy; // usamos "u" no restante do componente

  if (!u) {
    return <p>Usuário não logado.</p>;
  }

  const nomeCompleto = `${u.nome || ''} ${u.sobrenome || ''}`.trim();
  const funcaoLabel =
    (u.funcao || u.role || u.papel || '')
      .toString()
      .toLowerCase() === 'engenheiro'
      ? 'Engenheiro'
      : 'Proprietário';

  return (
    <div className="container-detalhes-perfil">
      <h2>Perfil do Usuário</h2>

      <InputForm label="Nome" value={nomeCompleto} disabled />
      <InputForm label="Cargo" value={funcaoLabel} disabled />
      <InputForm label="Email" value={u.email || ''} disabled />
      <InputForm label="Telefone" value={u.telefone || ''} disabled />

      <Botao onClick={() => navigate('/editar-perfil')}>Editar</Botao>
    </div>
  );
}

export default DetalhesPerfil;
