/* Instrumentação com métricas reais fornecidas pelo WebGL renderer (THREE.RendererInfo).
 * Valores referem-se ao dispositivo em uso: não são resultados inventados ou universais.
 */
(function () {
  'use strict';
  if (typeof AFRAME === 'undefined') return;

  AFRAME.registerComponent('monitor-desempenho', {
    init: function () {
      this.frames = 0;
      this.ms = 0;
      this.janelas = [];
      this.amostras = [];
      this.ultimo = null;
      this.inicio = null;
      this.coletaAtiva = true;
      this.onEvento = (e) => {
        if (e.detail && e.detail.reiniciar) {
          this.janelas = [];
          this.amostras = [];
          this.frames = 0;
          this.ms = 0;
          this.inicio = null;
        }
      };
      this.el.addEventListener('monitor-reiniciar', this.onEvento);
    },
    tick: function (tempo, delta) {
      if (!this.coletaAtiva || !this.el.renderer || !delta || delta > 5000) return;
      if (this.inicio === null) this.inicio = performance.now();
      this.frames++;
      this.ms += delta;
      if (this.ms < 1000) return;
      const renderer = this.el.renderer;
      const info = renderer.info || {};
      const render = info.render || {};
      const memory = info.memory || {};
      const fps = Math.round((this.frames * 1000 / this.ms) * 10) / 10;
      const leitura = {
        segundos: Math.round((performance.now() - this.inicio) / 1000),
        fps,
        drawCalls: render.calls ?? null,
        triangulos: render.triangles ?? null,
        geometriasGPU: memory.geometries ?? null,
        texturasGPU: memory.textures ?? null
      };
      this.ultimo = leitura;
      this.amostras.push(leitura);
      if (this.amostras.length > 600) this.amostras.shift(); // limita até 10 minutos em memória
      this.el.emit('desempenho-atualizado', { leitura });
      this.frames = 0;
      this.ms = 0;
    },
    resumo: function () {
      const valores = this.amostras.map(x => x.fps).sort((a,b) => a - b);
      const media = valores.length ? valores.reduce((a,b) => a+b, 0)/valores.length : null;
      return {
        amostras: this.amostras.length,
        fpsMedio: media === null ? null : Math.round(media * 10)/10,
        fpsMinimo: valores.length ? valores[0] : null,
        fpsP05: valores.length ? valores[Math.floor((valores.length-1)*0.05)] : null,
        ultimaLeitura: this.ultimo,
        observacao: 'Amostras de execução no navegador atual. Não comprovam teste com usuários ou outro dispositivo.'
      };
    },
    remove: function () { this.el.removeEventListener('monitor-reiniciar', this.onEvento); }
  });
})();
