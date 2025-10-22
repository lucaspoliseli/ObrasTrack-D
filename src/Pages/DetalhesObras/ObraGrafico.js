// src/Pages/DetalhesObras/ObraGrafico.js
import React from "react";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, ReferenceLine, CartesianGrid
} from "recharts";

// ---- utils
const toDays = (ms) => Math.max(0, Math.round(ms / (1000 * 60 * 60 * 24)));
const parseDate = (d) => (d ? new Date(d) : null);

// ---- KPIs
function KPICards({ iniObra, fimObra, hoje }) {
  const duracao = iniObra && fimObra ? Math.max(1, toDays(fimObra - iniObra)) : 0;
  const decorridos = iniObra ? toDays(hoje - iniObra) : 0;
  const restantes = duracao ? Math.max(0, duracao - Math.min(decorridos, duracao)) : 0;
  const atraso = fimObra ? Math.max(0, toDays(hoje - fimObra)) : 0;

  const Item = ({ label, value, sufixo }) => (
    <div style={{
      background: "#fff",
      borderRadius: 14,
      boxShadow: "0 6px 24px rgba(0,0,0,.06)",
      padding: "18px 20px",
      display: "flex",
      flexDirection: "column",
      gap: 6,
      minWidth: 180
    }}>
      <div style={{ fontSize: 12, color: "#6b7280", letterSpacing: .2 }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1 }}>{value}{sufixo}</div>
    </div>
  );

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(4, minmax(180px, 1fr))",
      gap: 18
    }}>
      <Item label="Duração planejada" value={duracao} sufixo=" d" />
      <Item label="Dias decorridos" value={decorridos} sufixo=" d" />
      <Item label="Dias restantes" value={restantes} sufixo=" d" />
      <Item label="Atraso" value={atraso} sufixo=" d" />
    </div>
  );
}

// ---- Barra de cronograma (Planejado x Hoje)
function ScheduleStrip({ iniObra, fimObra, hoje }) {
  if (!iniObra || !fimObra) {
    return <div style={{ padding: 12, color: "#6b7280" }}>Defina início e final previstos da obra para visualizar o cronograma.</div>;
  }

  const duracao = Math.max(1, toDays(fimObra - iniObra));
  const dec = toDays(hoje - iniObra);
  const decLimitado = Math.min(dec, duracao);
  const atraso = Math.max(0, toDays(hoje - fimObra));

  const data = [{
    nome: "Cronograma",
    offset: 0,
    decorrido: decLimitado,
    restante: Math.max(0, duracao - decLimitado),
    atraso,
  }];

  // Domínio considera o atraso para não “apertar” as barras
  const xMax = Math.max(duracao, dec, duracao + atraso);
  const hojeX = dec;

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart
        data={data}
        layout="vertical"
        barCategoryGap={8}
        margin={{ top: 20, right: 28, left: 20, bottom: 16 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" domain={[0, xMax]} tickFormatter={(d) => `${d}d`} />
        {/* escondemos rótulos da categoria pra dar mais respiro */}
        <YAxis type="category" dataKey="nome" width={0} tick={false} axisLine={false} />
        {/* faixa planejada (cinza claro) */}
        <Bar dataKey="restante" stackId="a" fill="#e5e7eb" isAnimationActive={false} radius={[0, 10, 10, 0]} />
        <Bar dataKey="decorrido" stackId="a" fill="#3b82f6" isAnimationActive={false} radius={[10, 0, 0, 10]} />
        {/* atraso (vermelho), aparece somente quando > 0 */}
        {atraso > 0 && (
          <Bar
            dataKey="atraso"
            stackId="b"
            fill="#ef4444"
            isAnimationActive={false}
            radius={[10, 10, 10, 10]}
          />
        )}
        {/* linha "Hoje" */}
        <ReferenceLine x={hojeX} stroke="#111827" strokeWidth={1.25} strokeDasharray="6 6" label={{ value: "Hoje", position: "top", fill: "#111827" }} />
        <Tooltip
          wrapperStyle={{ borderRadius: 10, boxShadow: "0 8px 28px rgba(0,0,0,.08)" }}
          formatter={(val, key) => {
            const map = { decorrido: "Decorrido", restante: "Restante", atraso: "Atraso" };
            return [`${val} dia(s)`, map[key] || key];
          }}
          labelFormatter={() => "Cronograma"}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

// ---- Donut de atraso (opcional, só quando há atraso)
function DelayDonut({ iniObra, fimObra, hoje }) {
  if (!iniObra || !fimObra) return null;
  const atraso = Math.max(0, toDays(hoje - fimObra));
  if (atraso === 0) return null;

  const duracao = Math.max(1, toDays(fimObra - iniObra));
  const pct = Math.min(100, Math.round((atraso / duracao) * 100));
  const data = [
    { name: "Atraso", value: pct },
    { name: "Plano", value: 100 - pct },
  ];

  return (
    <div style={{ background: "#fff", borderRadius: 14, boxShadow: "0 6px 24px rgba(0,0,0,.06)", padding: 16 }}>
      <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 8 }}>Atraso vs Duração</div>
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%" cy="50%"
            innerRadius={64} outerRadius={96}
            paddingAngle={2}
          >
            <Cell fill="#ef4444" />
            <Cell fill="#e5e7eb" />
          </Pie>
          <Tooltip formatter={(v, k) => [`${v}%`, k]} />
        </PieChart>
      </ResponsiveContainer>
      <div style={{ textAlign: "center", marginTop: -2, fontSize: 14 }}>
        {atraso} dia(s) de atraso — {pct}% da duração planejada
      </div>
    </div>
  );
}

// ---- Componente principal
function ObraGrafico({ obra }) {
  if (!obra) {
    return <div style={{ padding: 12, color: "#6b7280" }}>Sem dados da obra.</div>;
  }

  const iniObra = parseDate(obra.dataInicio);
  const fimObra = parseDate(obra.dataFinal);
  const hoje = new Date();

  return (
    <div style={{
      display: "grid",
      gap: 24,
      gridTemplateColumns: "1fr",
      maxWidth: 1100,
      margin: "16px auto 32px",
    }}>
      <KPICards iniObra={iniObra} fimObra={fimObra} hoje={hoje} />

      <div style={{ background: "#fff", borderRadius: 14, boxShadow: "0 6px 24px rgba(0,0,0,.06)", padding: 18 }}>
        <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 8 }}>Cronograma (Planejado x Hoje)</div>
        <ScheduleStrip iniObra={iniObra} fimObra={fimObra} hoje={hoje} />
      </div>

      <DelayDonut iniObra={iniObra} fimObra={fimObra} hoje={hoje} />
    </div>
  );
}

export default ObraGrafico;
