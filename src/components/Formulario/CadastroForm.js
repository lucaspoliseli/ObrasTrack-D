// src/components/Formulario/CadastroForm.jsx
import React, { useState } from "react";
import "./CadastroForm.css";

export default function CadastroForm({
  title = "Cadastro de Usuário",
  initialValues = {},
  onSubmit,
}) {
  const [nome, setNome] = useState(initialValues.nome || "");
  const [sobrenome, setSobrenome] = useState(initialValues.sobrenome || "");
  const [email, setEmail] = useState(initialValues.email || "");
  const [senha, setSenha] = useState(initialValues.senha || "");
  const [funcao, setFuncao] = useState(initialValues.funcao || "engenheiro");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!onSubmit) return; // opcional: evita erro se esquecer de passar a prop
    try {
      setLoading(true);
      await onSubmit({ nome, sobrenome, email, senha, funcao });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="cadastro-container">
      <h2
        style={{
          textAlign: "center",
          color: "#007f5f",
          marginBottom: "1.5rem",
        }}
      >
        {title}
      </h2>

      <form className="form-cadastro" onSubmit={handleSubmit}>
        {/* Nome / Sobrenome */}
        <div className="linha">
          <div>
            <label htmlFor="nome">Nome</label>
            <input
              id="nome"
              placeholder="Digite seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="sobrenome">Sobrenome</label>
            <input
              id="sobrenome"
              placeholder="Digite seu sobrenome"
              value={sobrenome}
              onChange={(e) => setSobrenome(e.target.value)}
            />
          </div>
        </div>

        {/* Email / Senha */}
        <div className="linha">
          <div>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="seu.email@exemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="senha">Senha</label>
            <input
              id="senha"
              type="password"
              placeholder="Crie uma senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Função (cards com emoji, centralizados) */}
        <div>
          <label className="titulo-secao">Função</label>
          <div className="funcoes centro">
            <div
              className={`funcao-card ${funcao === "proprietario" ? "ativo" : ""}`}
              onClick={() => setFuncao("proprietario")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setFuncao("proprietario")}
            >
              <span className="emoji" role="img" aria-label="proprietário">👤</span>
              <p>Proprietário</p>
              <small>Acompanha o progresso da obra</small>
            </div>

            <div
              className={`funcao-card ${funcao === "engenheiro" ? "ativo" : ""}`}
              onClick={() => setFuncao("engenheiro")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setFuncao("engenheiro")}
            >
              <span className="emoji" role="img" aria-label="engenheiro">🛠️</span>
              <p>Engenheiro</p>
              <small>Responsável técnico pela obra</small>
            </div>
          </div>
        </div>

        {/* Botão centralizado */}
        <button type="submit" className="botao" disabled={loading}>
          {loading ? "Criando..." : "Criar conta e entrar"}
        </button>
      </form>
    </div>
  );
}
