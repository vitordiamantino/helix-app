import React, { useState } from 'react';
import { StatusBadge } from '../../components/StatusBadge';

// Portal do médico cooperado — lista de pacientes do dia com status Helix
// RF07 — Portal Médico: Lista de Pacientes do Dia
export default function ListaPacientes({ medico, data, pacientes }) {
  const [filtro, setFiltro] = useState('todos'); // 'todos' | 'alerta' | 'ok'

  const counts = {
    todos: pacientes.length,
    alerta: pacientes.filter(p => p.statusHelix === 'alerta').length,
    ok: pacientes.filter(p => p.statusHelix === 'ok').length,
  };

  const pacientesFiltrados =
    filtro === 'todos' ? pacientes : pacientes.filter(p => p.statusHelix === filtro);

  return (
    <div className="portal-container">
      <div className="medico-header">
        <div>
          <strong>{medico.nome}</strong>
          <span className="badge-cooperado">Helix Cooperado</span>
        </div>
        <div>CRM-{medico.uf} {medico.crm} · {medico.especialidade}</div>
        <div>{data} · {medico.local}</div>
      </div>

      <h2>Prescrições do dia</h2>
      <p>{counts.todos} pacientes</p>

      <div className="filtros" role="group" aria-label="Filtrar pacientes por status">
        {[
          { valor: 'todos', label: `Todos ${counts.todos}` },
          { valor: 'alerta', label: `⚠ Alertas ${counts.alerta}` },
          { valor: 'ok', label: `✓ OK ${counts.ok}` },
        ].map(f => (
          <button
            key={f.valor}
            onClick={() => setFiltro(f.valor)}
            className={filtro === f.valor ? 'filtro-ativo' : 'filtro'}
            aria-pressed={filtro === f.valor}
            style={{ minHeight: 44 }}
          >
            {f.label}
          </button>
        ))}
      </div>

      <table aria-label="Lista de pacientes do dia">
        <thead>
          <tr>
            <th scope="col">Paciente</th>
            <th scope="col">Medicamento</th>
            <th scope="col">HLX Status</th>
          </tr>
        </thead>
        <tbody>
          {pacientesFiltrados.map(paciente => (
            <tr key={paciente.id}>
              <td>{paciente.nome}</td>
              <td>{paciente.medicamentoPrincipal}</td>
              <td>
                <span style={{ fontSize: 11, color: '#94A3B8' }}>{paciente.hlxId}</span>
                <StatusBadge status={paciente.statusHelix} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {counts.alerta > 0 && (
        <button
          className="btn-primary"
          onClick={() => setFiltro('alerta')}
          style={{ marginTop: 16 }}
        >
          Ver pacientes com alerta
        </button>
      )}
    </div>
  );
}
