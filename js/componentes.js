/* Componentes ECS da Oficina Mecânica 3D — Etapas 3 e 4.
   Entidades ficam em index.html; comportamento é encapsulado por componentes.
   Não requer frameworks adicionais além de A-Frame. */
(function () {
  'use strict';

  if (typeof AFRAME === 'undefined') {
    throw new Error('A-Frame não foi carregado. Verifique o acesso à internet.');
  }

  // SISTEMA: centraliza notificações de estado, sem acoplar a lógica à interface.
  AFRAME.registerSystem('visita', {
    init: function () {
      this.interacoes = 0;
      this.el.addEventListener('visita-interacao', (evento) => {
        this.interacoes += 1;
        this.el.emit('visita-atualizada', {
          total: this.interacoes,
          descricao: evento.detail.descricao || 'Interação registrada'
        });
      });
    }
  });

  // COMPONENTE: movimento sobre o piso usando WASD, setas ou botões móveis.
  // A direção segue o ângulo de visão, mas não a inclinação vertical da câmera.
  AFRAME.registerComponent('locomocao', {
    schema: {
      velocidade: { type: 'number', default: 3.0 },
      limiteX: { type: 'number', default: 11.1 },
      limiteFundo: { type: 'number', default: -10.3 },
      limiteEntrada: { type: 'number', default: 6.0 }
    },
    init: function () {
      this.pressionadas = new Set();
      this.mobile = new Set();
      this.frente = new THREE.Vector3();
      this.direita = new THREE.Vector3();
      this.movimento = new THREE.Vector3();
      this.quaternion = new THREE.Quaternion();
      this.camera = document.getElementById('camera-usuario');
      this.aoPressionar = (evento) => {
        if (evento.target && /^(INPUT|TEXTAREA|SELECT)$/.test(evento.target.tagName)) return;
        if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(evento.code)) {
          this.pressionadas.add(evento.code);
          evento.preventDefault();
        }
      };
      this.aoSoltar = (evento) => this.pressionadas.delete(evento.code);
      this.aoPerderFoco = () => this.pressionadas.clear();
      window.addEventListener('keydown', this.aoPressionar);
      window.addEventListener('keyup', this.aoSoltar);
      window.addEventListener('blur', this.aoPerderFoco);
    },
    definirDirecao: function (direcao, ativa) {
      if (ativa) this.mobile.add(direcao);
      else this.mobile.delete(direcao);
    },
    tick: function (time, delta) {
      if (!this.camera || delta <= 0 || delta > 120) return;
      if (this.el.sceneEl.is('vr-mode')) return; // Em RV, não alteramos rastreamento físico.
      const pressionado = (codigo, movel) => this.pressionadas.has(codigo) || this.mobile.has(movel);
      const eixoFrente = Number(pressionado('KeyW', 'forward') || pressionado('ArrowUp', 'forward'))
        - Number(pressionado('KeyS', 'backward') || pressionado('ArrowDown', 'backward'));
      const eixoLado = Number(pressionado('KeyD', 'right') || pressionado('ArrowRight', 'right'))
        - Number(pressionado('KeyA', 'left') || pressionado('ArrowLeft', 'left'));
      if (!eixoFrente && !eixoLado) return;

      this.camera.object3D.getWorldQuaternion(this.quaternion);
      this.frente.set(0, 0, -1).applyQuaternion(this.quaternion);
      this.frente.y = 0;
      this.frente.normalize();
      this.direita.set(1, 0, 0).applyQuaternion(this.quaternion);
      this.direita.y = 0;
      this.direita.normalize();
      this.movimento.copy(this.frente).multiplyScalar(eixoFrente)
        .addScaledVector(this.direita, eixoLado).normalize();
      const deslocamento = this.data.velocidade * Math.min(delta / 1000, 0.05);
      const posicao = this.el.object3D.position;
      posicao.x = THREE.MathUtils.clamp(posicao.x + this.movimento.x * deslocamento,
        -this.data.limiteX, this.data.limiteX);
      posicao.z = THREE.MathUtils.clamp(posicao.z + this.movimento.z * deslocamento,
        this.data.limiteFundo, this.data.limiteEntrada);
    },
    remove: function () {
      window.removeEventListener('keydown', this.aoPressionar);
      window.removeEventListener('keyup', this.aoSoltar);
      window.removeEventListener('blur', this.aoPerderFoco);
    }
  });

  // COMPONENTE: rotação contínua em torno do eixo local Z, para esmeril.
  AFRAME.registerComponent('girar', {
    schema: { velocidade: { type: 'number', default: 90 } },
    tick: function (time, delta) {
      this.el.object3D.rotation.z += THREE.MathUtils.degToRad(this.data.velocidade * Math.min(delta, 80) / 1000);
    }
  });

  // COMPONENTE: destaque reversível da carroceria ao clicar.
  AFRAME.registerComponent('destacar-carro', {
    init: function () {
      this.ativo = false;
      this.corOriginal = this.el.getAttribute('material').color || '#C0392B';
      this.aoClicar = () => {
        this.ativo = !this.ativo;
        this.el.setAttribute('material', 'color', this.ativo ? '#FF8E4A' : this.corOriginal);
        this.el.setAttribute('animation__destaque', {
          property: 'scale', to: this.ativo ? '1.10 1.10 1.10' : '1 1 1', dur: 220
        });
        this.el.sceneEl.emit('visita-interacao', { descricao: 'Veículo inspecionado' });
        this.el.sceneEl.emit('ficha-aberta', {
          titulo: 'Veículo em manutenção',
          descricao: 'Observe a carroceria, as rodas e a área de trabalho. O destaque visual pode ser revertido com outro clique.'
        });
      };
      this.el.addEventListener('click', this.aoClicar);
    },
    remove: function () { this.el.removeEventListener('click', this.aoClicar); }
  });

  // COMPONENTE: retirada e devolução reversíveis do pneu (interação não destrutiva).
  AFRAME.registerComponent('retirar-pneu', {
    init: function () {
      this.retirado = false;
      this.posicaoOriginal = this.el.object3D.position.clone();
      this.aoClicar = () => {
        this.retirado = !this.retirado;
        const destino = this.retirado
          ? { x: this.posicaoOriginal.x, y: this.posicaoOriginal.y + 0.9, z: this.posicaoOriginal.z + 0.5 }
          : this.posicaoOriginal;
        this.el.setAttribute('animation__retirar', {
          property: 'position', to: `${destino.x} ${destino.y} ${destino.z}`,
          dur: 600, easing: 'easeInOutQuad'
        });
        this.el.sceneEl.emit('visita-interacao', {
          descricao: this.retirado ? 'Pneu retirado do estoque' : 'Pneu devolvido ao estoque'
        });
      };
      this.el.addEventListener('click', this.aoClicar);
    },
    remove: function () { this.el.removeEventListener('click', this.aoClicar); }
  });

  // COMPONENTE: interruptor desacoplado da luminária via evento da cena.
  AFRAME.registerComponent('interruptor', {
    init: function () {
      this.ligado = false;
      this.aoClicar = () => {
        this.ligado = !this.ligado;
        this.el.setAttribute('material', 'color', this.ligado ? '#F6CC62' : '#505A67');
        this.el.sceneEl.emit(this.ligado ? 'luz-ligou' : 'luz-desligou');
        this.el.sceneEl.emit('visita-interacao', {
          descricao: this.ligado ? 'Iluminação central ligada' : 'Iluminação central desligada'
        });
      };
      this.el.addEventListener('click', this.aoClicar);
    },
    remove: function () { this.el.removeEventListener('click', this.aoClicar); }
  });

  // COMPONENTE: luminária reage a eventos do sistema, não conhece o interruptor.
  AFRAME.registerComponent('luminaria', {
    init: function () {
      this.aoLigar = () => this.atualizar(true);
      this.aoDesligar = () => this.atualizar(false);
      this.el.sceneEl.addEventListener('luz-ligou', this.aoLigar);
      this.el.sceneEl.addEventListener('luz-desligou', this.aoDesligar);
    },
    atualizar: function (ligada) {
      this.el.setAttribute('material', 'color', ligada ? '#FFF3BE' : '#75808C');
      this.el.setAttribute('light', 'intensity', ligada ? 1.45 : 0);
    },
    remove: function () {
      this.el.sceneEl.removeEventListener('luz-ligou', this.aoLigar);
      this.el.sceneEl.removeEventListener('luz-desligou', this.aoDesligar);
    }
  });

  // COMPONENTE: zona de perigo mede posições MUNDIAIS (corrige erro da AP1).
  AFRAME.registerComponent('gatilho-proximidade', {
    schema: { distancia: { type: 'number', default: 2.5 } },
    init: function () {
      this.camera = document.getElementById('camera-usuario');
      this.posicaoCone = new THREE.Vector3();
      this.posicaoUsuario = new THREE.Vector3();
      this.ativo = false;
      this.corOriginal = this.el.getAttribute('material').color || '#F1C40F';
    },
    tick: function () {
      if (!this.camera) return;
      this.el.object3D.getWorldPosition(this.posicaoCone);
      this.camera.object3D.getWorldPosition(this.posicaoUsuario);
      const perto = this.posicaoCone.distanceTo(this.posicaoUsuario) <= this.data.distancia;
      if (perto === this.ativo) return;
      this.ativo = perto;
      this.el.setAttribute('material', 'color', perto ? '#E5484D' : this.corOriginal);
      this.el.sceneEl.emit('zona-seguranca-alterada', { perto: perto });
    }
  });

  // COMPONENTE: pivô posicionado na borda do portão para abertura correta.
  AFRAME.registerComponent('porta', {
    schema: { angulo: { type: 'number', default: 100 } },
    init: function () {
      this.aberta = false;
      this.folha = this.el.querySelector('.folha-portao');
      // Evita dois toggles quando cursores/raycasters diferentes emitem o mesmo clique.
      this.ultimoClique = -Infinity;
      this.aoClicar = () => {
        const agora = performance.now();
        if (agora - this.ultimoClique < 300) return;
        this.ultimoClique = agora;
        this.aberta = !this.aberta;
        this.el.setAttribute('animation__abrir', {
          property: 'rotation', to: '0 ' + (this.aberta ? this.data.angulo : 0) + ' 0',
          dur: 650, easing: 'easeInOutCubic'
        });
        this.el.sceneEl.emit(this.aberta ? 'porta-abriu' : 'porta-fechou');
        this.el.sceneEl.emit('visita-interacao', {
          descricao: this.aberta ? 'Portão aberto' : 'Portão fechado'
        });
      };
      if (this.folha) this.folha.addEventListener('click', this.aoClicar);
    },
    remove: function () {
      if (this.folha) this.folha.removeEventListener('click', this.aoClicar);
    }
  });

  // COMPONENTE: feedback de ferramenta, usando animações do A-Frame.
  AFRAME.registerComponent('ferramenta-feedback', {
    init: function () {
      this.aoClicar = () => this.el.sceneEl.emit('visita-interacao', {
        descricao: 'Ferramenta da bancada observada'
      });
      this.el.addEventListener('click', this.aoClicar);
    },
    remove: function () { this.el.removeEventListener('click', this.aoClicar); }
  });

  // COMPONENTE: altera cursor por dispositivo; em toque usa mira com permanência.
  AFRAME.registerComponent('cursor-adaptativo', {
    init: function () {
      if (AFRAME.utils.device.isMobile()) {
        this.el.setAttribute('cursor', 'fuse', true);
        this.el.setAttribute('cursor', 'fuseTimeout', 1700);
        this.el.setAttribute('visible', true);
      } else {
        // Ocultar a mira não desativa os eventos de cursor do A-Frame.
        // É necessário remover ambos os componentes para não duplicar cliques com o mouse.
        this.el.removeAttribute('cursor');
        this.el.removeAttribute('raycaster');
        this.el.setAttribute('visible', false);
      }
    }
  });

  // No celular, somente a mira por permanência fica ativa; o cursor de mouse é desativado.
  AFRAME.registerComponent('cursor-mouse-desktop', {
    init: function () {
      if (AFRAME.utils.device.isMobile()) {
        this.el.removeAttribute('cursor');
        this.el.removeAttribute('raycaster');
      }
    }
  });
})();
