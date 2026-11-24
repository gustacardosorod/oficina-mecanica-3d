/* Modo de avaliação: tarefas de usabilidade + medição de desempenho sem dados pessoais.
 * Registro local em memória; exportação explícita, sem telemetria nem envio remoto.
 */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    const cena = document.querySelector('a-scene');
    const painel = document.getElementById('painel-testes');
    const toggle = document.getElementById('alternar-testes');
    const fechar = document.getElementById('teste-fechar');
    const iniciar = document.getElementById('teste-iniciar');
    const finalizar = document.getElementById('teste-finalizar');
    const exportar = document.getElementById('teste-exportar');
    const resumo = document.getElementById('teste-resumo');
    const metricas = document.getElementById('metricas-curtas');
    const tarefas = ['portao', 'luz', 'carro', 'ferramenta', 'pneu', 'teleporte', 'seguranca'];
    let sessao = null;
    let emAndamento = false;

    function atualizarInterface() {
      for (const li of document.querySelectorAll('[data-tarefa]')) {
        li.classList.toggle('concluida', Boolean(sessao && sessao.tarefas[li.dataset.tarefa]));
      }
      if (!sessao) { resumo.textContent = 'Aguardando início do teste.'; return; }
      const qtd = tarefas.filter(t => sessao.tarefas[t]).length;
      const tempo = Math.round(((sessao.fim || Date.now()) - sessao.inicio) / 1000);
      resumo.textContent = `${qtd}/${tarefas.length} tarefas reconhecidas · ${tempo}s · ${emAndamento ? 'em andamento' : 'finalizado'}`;
    }
    function abrirPainel(abrir) {
      painel.hidden = !abrir;
      toggle.setAttribute('aria-expanded', String(abrir));
    }
    toggle.addEventListener('click', () => abrirPainel(painel.hidden));
    fechar.addEventListener('click', () => abrirPainel(false));

    iniciar.addEventListener('click', () => {
      sessao = { tipo: 'teste_tecnico_usabilidade', versao: 'Etapa 4',
        inicio: Date.now(), fim: null, tarefas: {}, eventos: [], dispositivo: navigator.userAgent,
        observacoes: 'Completar o relatório qualitativo e o consentimento fora deste instrumento.' };
      emAndamento = true;
      iniciar.disabled = true;
      finalizar.disabled = false;
      exportar.disabled = true;
      cena.emit('monitor-reiniciar', { reiniciar: true });
      atualizarInterface();
    });
    finalizar.addEventListener('click', () => {
      if (!sessao || !emAndamento) return;
      sessao.fim = Date.now();
      sessao.desempenho = cena.components['monitor-desempenho']?.resumo() || {};
      sessao.marcador = 'Resultado de execução real no dispositivo; o operador deve validar a realização das tarefas.';
      emAndamento = false;
      iniciar.disabled = false;
      finalizar.disabled = true;
      exportar.disabled = false;
      atualizarInterface();
    });

    const classificacoes = [
      ['portao', /Portão aberto/i], ['luz', /Iluminação central ligada/i],
      ['carro', /Veículo inspecionado/i], ['ferramenta', /Ferramenta retirada para inspeção/i],
      ['pneu', /Pneu retirado do estoque/i], ['teleporte', /Teletransporte realizado/i]
    ];
    cena.addEventListener('visita-atualizada', (evento) => {
      if (!emAndamento || !sessao) return;
      const descricao = evento.detail.descricao || '';
      for (const [nome, regex] of classificacoes) {
        if (regex.test(descricao) && sessao.tarefas[nome] == null) sessao.tarefas[nome] = Date.now() - sessao.inicio;
      }
      sessao.eventos.push({ ms: Date.now() - sessao.inicio, descricao });
      atualizarInterface();
    });
    cena.addEventListener('zona-seguranca-alterada', (evento) => {
      if (!emAndamento || !sessao || !evento.detail.perto) return;
      if (sessao.tarefas.seguranca == null) sessao.tarefas.seguranca = Date.now() - sessao.inicio;
      atualizarInterface();
    });
    cena.addEventListener('desempenho-atualizado', (evento) => {
      const x = evento.detail.leitura;
      metricas.textContent = `FPS: ${x.fps} · Draw calls: ${x.drawCalls ?? '—'} · Tris: ${x.triangulos ?? '—'}`;
      if (emAndamento) atualizarInterface();
    });
    exportar.addEventListener('click', () => {
      if (!sessao || emAndamento) return;
      const blob = new Blob([JSON.stringify(sessao, null, 2)], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `teste-oficina-${new Date(sessao.inicio).toISOString().replace(/[:.]/g,'-')}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  });
})();
