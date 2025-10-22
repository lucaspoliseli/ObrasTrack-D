// src/Pages/DetalhesObras/DetalhesObra.js
import React from "react";
import { useParams, Link } from "react-router-dom";
import "./DetalhesObras.css";
import ObraInfo from "./ObraInfo";
import ObraGrafico from "./ObraGrafico";

function DetalhesObra() {
  const { id } = useParams();

  // ----------------- Obras fixas (com ETAPAS) -----------------
  const obrasFixas = [
    {
      id: 1,
      nome: "Reforma da Escola Municipal",
      responsavel: "Eng. João Silva",
      status: "Em Andamento",
      prazo: "2025-07-15",
      dataFinal: "2025-05-28",
      etapas: [
        { titulo: "Fundação", status: "Concluída", dataInicio: "2025-04-20", dataLimite: "2025-04-30" },
        { titulo: "Alvenaria", status: "Em andamento", dataInicio: "2025-05-01", dataLimite: "2025-05-20" },
        { titulo: "Elétrica", aguardandoMaterial: true, dataLimite: "2025-06-05" },
        { titulo: "Pintura", dataInicio: "2025-06-25", dataLimite: "2025-07-05" }
      ]
    },
    {
      id: 2,
      nome: "Construção do Posto de Saúde",
      responsavel: "Arq. Marina Costa",
      status: "Finalizada",
      prazo: "2025-05-30",
      dataFinal: "2025-05-28",
      etapas: [
        { titulo: "Terraplanagem", status: "Concluída" },
        { titulo: "Estrutura", status: "Concluída" },
        { titulo: "Instalações", status: "Concluída" },
        { titulo: "Acabamento", status: "Concluída" }
      ]
    },
    {
      id: 3,
      nome: "Duplicação da Avenida Central",
      responsavel: "Eng. Carlos Lima",
      status: "Atrasada",
      prazo: "2025-06-01",
      dataFinal: "2025-05-28",
      etapas: [
        { titulo: "Sondagem", status: "Concluída", dataInicio: "2025-04-10", dataLimite: "2025-04-12" },
        { titulo: "Terraplanagem", status: "Em andamento", dataInicio: "2025-04-15", dataLimite: "2025-05-05" },
        { titulo: "Pavimentação", dataInicio: "2025-05-10", dataLimite: "2025-05-20" },
        { titulo: "Sinalização", dataLimite: "2025-05-18" }
      ]
    },
    {
      id: 4,
      nome: "Obra da Praça do Bairro",
      responsavel: "Eng. Ana Ribeiro",
      status: "Finalizada",
      prazo: "2025-04-20",
      dataFinal: "2025-04-19",
      etapas: [
        { titulo: "Demolição", status: "Concluída" },
        { titulo: "Paisagismo", status: "Concluída" },
        { titulo: "Mobiliário Urbano", status: "Concluída" }
      ]
    },
    {
      id: 5,
      nome: "Construção de Creche Municipal",
      responsavel: "Eng. Rodrigo Melo",
      status: "Em Andamento",
      prazo: "2025-09-10",
      dataFinal: "2025-05-28",
      etapas: [
        { titulo: "Fundação", status: "Concluída", dataInicio: "2025-04-05", dataLimite: "2025-04-15" },
        { titulo: "Estrutura", status: "Em andamento", dataInicio: "2025-04-16", dataLimite: "2025-05-30" },
        { titulo: "Hidrossanitário", aguardandoMaterial: true, dataLimite: "2025-06-10" },
        { titulo: "Acabamento", dataInicio: "2025-08-01", dataLimite: "2025-08-25" }
      ]
    }
  ];
  // ------------------------------------------------------------

  // Fonte de verdade: 'obras' (fallback para 'obrasSalvas' e fixas)
  const obras = JSON.parse(localStorage.getItem("obras") || "[]");
  const obrasSalvas = JSON.parse(localStorage.getItem("obrasSalvas") || "[]");

  const obraLocal = obras.find((o) => String(o.id) === String(id));
  const obraSalva = obrasSalvas.find((o) => String(o.id) === String(id));
  const obraFixa  = obrasFixas.find((o) => String(o.id) === String(id));
  const obraOriginal = obraLocal || obraSalva || obraFixa || null;

  // ---------- Normalização de datas ----------
  const parseDate = (d) => (d ? new Date(d) : null);
  const isDateString = (val) =>
    typeof val === "string" && /^\d{4}-\d{2}-\d{2}$/.test(val);

  let obra = null;
  if (obraOriginal) {
    const hojeISO = new Date().toISOString().slice(0, 10);
    const dataInicioISO =
      obraOriginal.dataInicio && isDateString(obraOriginal.dataInicio)
        ? obraOriginal.dataInicio
        : hojeISO;

    let prazoDias = Number(obraOriginal.prazo);
    if (Number.isNaN(prazoDias) && isDateString(obraOriginal.prazo)) {
      const dInicio = parseDate(dataInicioISO);
      const dPrazo = parseDate(obraOriginal.prazo);
      const diffMs = dPrazo - dInicio;
      prazoDias = Math.max(0, Math.round(diffMs / (1000 * 60 * 60 * 24)));
    } else if (Number.isNaN(prazoDias)) {
      prazoDias = 0;
    }

    const dataFinalISO =
      obraOriginal.dataFinal && isDateString(obraOriginal.dataFinal)
        ? obraOriginal.dataFinal
        : isDateString(obraOriginal.prazo)
        ? obraOriginal.prazo
        : null;

    obra = {
      ...obraOriginal,
      dataInicio: dataInicioISO,
      prazo: prazoDias,
      dataFinal: dataFinalISO || obraOriginal.dataFinal || null
    };
  }
  // -------------------------------------------

  if (!obra) {
    return (
      <div className="container">
        <h2>Obra não encontrada</h2>
        <Link to="/obras" className="link-voltar">Voltar</Link>
      </div>
    );
  }

  // ---------- Resolver nomes de Proprietário/Responsável ----------
  const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");

  const getUserById = (id) => usuarios.find((u) => u.id === id) || null;
  const getUserByEmail = (email) =>
    usuarios.find(
      (u) => (u.email || "").toLowerCase() === (email || "").toLowerCase()
    ) || null;

  const getFullName = (u) => {
    if (!u) return null;
    const full = `${u.nome || ""} ${u.sobrenome || ""}`.replace(/\s+/g, " ").trim();
    return full || u.nome || null;
  };

  // ✅ NÃO usa mais o e-mail como fallback visível
  const proprietarioNome =
    (obra.proprietarioNome && obra.proprietarioNome.trim()) ||
    getFullName(getUserById(obra.proprietarioId)) ||
    getFullName(getUserByEmail(obra.proprietarioEmail)) ||
    (obra.proprietario && obra.proprietario.trim()) ||
    "—";

  const responsavelNome =
    (obra.responsavelNome && obra.responsavelNome.trim()) ||
    getFullName(getUserById(obra.createdById)) ||
    getFullName(getUserById(obra.engenheiroId)) ||
    (obra.responsavel && obra.responsavel.toString().trim()) ||
    "—";

  const obraDisplay = { ...obra, proprietarioNome, responsavelNome };
  // ---------------------------------------------------------------

  return (
    <div className="container">
      <ObraInfo obra={obraDisplay} />
      <ObraGrafico obra={obraDisplay} />

      <br />
      <Link to="/obras" className="link-voltar">Voltar para lista</Link>
    </div>
  );
}

export default DetalhesObra;
