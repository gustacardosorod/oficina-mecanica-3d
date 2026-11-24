/* Etapa 4 — Componentes ECS independentes: ficha, manipulação e teletransporte.
 * Sem bibliotecas adicionais. Eventos propagados para o sistema de visita e HUD.
 */
(function () {
  'use strict';
  if (typeof AFRAME === 'undefined') return;

  AFRAME.registerComponent('ficha-interativa', {
    schema: {
      titulo: { type: 'string', default: 'Equipamento' },
      descricao: { type: 'string', default: 'Observe este equipamento durante a visita.' }
    },
    init: function () {
      this.aoClicar = () => {
        this.el.sceneEl.emit('ficha-aberta', { titulo: this.data.titulo, descricao: this.data.descricao });
        this.el.sceneEl.emit('visita-interacao', { descricao: 'Ficha consultada: ' + this.data.titulo });
      };
      this.el.addEventListener('click', this.aoClicar);
    },
    remove: function () { this.el.removeEventListener('click', this.aoClicar); }
  });

  AFRAME.registerComponent('manipulavel', {
    schema: {
      x: { type: 'number', default: 0 },
      y: { type: 'number', default: 1.5 },
      z: { type: 'number', default: -4 }
    },
    init: function () {
      this.origem = this.el.object3D.position.clone();
      this.movido = false;
      this.aoClicar = () => {
        this.movido = !this.movido;
        const destino = this.movido ? this.data : this.origem;
        this.el.setAttribute('animation__manipulacao', {
          property: 'position',
          to: `${destino.x} ${destino.y} ${destino.z}`,
          dur: 550,
          easing: 'easeInOutQuad'
        });
        this.el.sceneEl.emit('visita-interacao', {
          descricao: this.movido ? 'Ferramenta retirada para inspeção' : 'Ferramenta devolvida à bancada'
        });
        this.el.sceneEl.emit('ficha-aberta', {
          titulo: 'Ferramenta da bancada',
          descricao: this.movido
            ? 'A ferramenta foi movimentada para inspeção. Clique novamente para devolvê-la ao local de origem.'
            : 'A ferramenta retornou à bancada, concluindo a manipulação controlada.'
        });
      };
      this.el.addEventListener('click', this.aoClicar);
    },
    remove: function () { this.el.removeEventListener('click', this.aoClicar); }
  });

  // Teletransporte por marcadores 3D, por menu HTML e por laser de controle WebXR.
  // Em RV preserva o deslocamento físico do HMD em relação ao rig, quando disponível.
  AFRAME.registerComponent('teleporte-estacao', {
    schema: {
      x: { type: 'number', default: 0 },
      z: { type: 'number', default: 0 },
      titulo: { type: 'string', default: 'Estação' }
    },
    init: function () {
      this.aoClicar = () => this.ativar();
      this.el.addEventListener('click', this.aoClicar);
      this.el.addEventListener('mouseenter', this.realcar = () => this.el.setAttribute('material', 'color', '#7FE4FF'));
      this.el.addEventListener('mouseleave', this.normalizar = () => this.el.setAttribute('material', 'color', '#1DA8DC'));
    },
    ativar: function () {
      const cena = this.el.sceneEl;
      const rig = document.getElementById('rig');
      const camera = document.getElementById('camera-usuario');
      if (!rig || !camera) return;
      const x = THREE.MathUtils.clamp(this.data.x, -11.1, 11.1);
      const z = THREE.MathUtils.clamp(this.data.z, -10.3, 6.0);
      const pos = rig.object3D.position;
      if (cena.is('vr-mode')) {
        const cabeca = new THREE.Vector3();
        camera.object3D.getWorldPosition(cabeca);
        pos.x += x - cabeca.x;
        pos.z += z - cabeca.z;
      } else {
        pos.x = x;
        pos.z = z;
      }
      cena.emit('estacao-visitada', { titulo: this.data.titulo, id: this.el.id });
      cena.emit('visita-interacao', { descricao: 'Teletransporte realizado: ' + this.data.titulo });
    },
    remove: function () {
      this.el.removeEventListener('click', this.aoClicar);
      this.el.removeEventListener('mouseenter', this.realcar);
      this.el.removeEventListener('mouseleave', this.normalizar);
    }
  });
})();
