// src/Pages/DetalhesObras/ObraInfo.jsx
export default function ObraInfo({ obra }) {
  return (
    <div className="obra-info">
      <h2>{obra.nome}</h2>

      <div className="grid-info">
        <div><strong>Status:</strong> {obra.status || "—"}</div>
        <div><strong>Proprietário:</strong> {obra.proprietarioNome || "—"}</div>
        <div><strong>Responsável:</strong> {obra.responsavelNome || "—"}</div>
        <div><strong>Data início:</strong> {obra.dataInicio || "—"}</div>
        <div><strong>Data final:</strong> {obra.dataFinal || "—"}</div>
        <div><strong>Prazo (dias):</strong> {obra.prazo ?? "—"}</div>
      </div>

      {obra.endereco && (
        <p className="endereco">
          <strong>Endereço: </strong>
          {obra.endereco.rua}, {obra.endereco.numero} – {obra.endereco.bairro}, {obra.endereco.cidade} ({obra.endereco.cep})
        </p>
      )}
    </div>
  );
}
