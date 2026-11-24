/* Integração da interface 2D, áudio posicional, teletransporte e eventos ECS.
   O HUD é apenas apresentação: não possui a lógica da oficina. */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const cena = document.querySelector('a-scene');
    const entrada = document.getElementById('tela-inicial');
    const botaoIniciar = document.getElementById('iniciar');
    const botaoAudio = document.getElementById('alternar-audio');
    const botaoReiniciar = document.getElementById('reiniciar');
    const botaoAjuda = document.getElementById('alternar-ajuda');
    const instrucoes = document.getElementById('instrucoes');
    const mensagem = document.getElementById('mensagem');
    const contador = document.getElementById('contador');
    const indicador = document.getElementById('indicador-risco');
    const fonte = document.getElementById('som-ambiente');
    const ficha = document.getElementById('painel-ficha');
    const tituloFicha = document.getElementById('ficha-titulo');
    const descricaoFicha = document.getElementById('ficha-descricao');
    const fecharFicha = document.getElementById('fechar-ficha');
    const seletorEstacao = document.getElementById('destino-estacao');
    const botaoIr = document.getElementById('ir-estacao');
    const teclasMoveis = document.querySelectorAll('[data-movimento]');
    let iniciada = false;
    let audioAtivo = false;
    let cenaPronta = false;

    function definirMensagem(texto) { mensagem.textContent = texto; }

    function componenteSom() {
      return fonte && fonte.components && fonte.components.sound;
    }

    function prepararAudio() {
      if (!cenaPronta || !componenteSom()) return;
      const som = componenteSom();
      const contexto = som.listener && som.listener.context;
      if (contexto && contexto.state === 'suspended') contexto.resume().catch(() => {});
      if (audioAtivo) {
        try {
          som.playSound();
        } catch (erro) {
          definirMensagem('Não foi possível reproduzir o áudio neste navegador.');
          console.warn('Áudio não iniciado:', erro);
        }
      } else {
        som.pauseSound();
      }
    }

    function atualizarBotaoAudio() {
      botaoAudio.textContent = audioAtivo ? '🔊 Som ligado' : '🔇 Som desligado';
      botaoAudio.setAttribute('aria-pressed', String(audioAtivo));
    }

    function marcarCenaPronta() {
      cenaPronta = true;
      document.getElementById('status-carregamento').textContent = 'Cena pronta para explorar';
      botaoIniciar.disabled = false;
    }

    if (cena.hasLoaded) marcarCenaPronta();
    else cena.addEventListener('loaded', marcarCenaPronta, { once: true });

    botaoIniciar.addEventListener('click', function () {
      if (!cenaPronta) return;
      iniciada = true;
      audioAtivo = document.getElementById('audio-inicial').checked;
      entrada.classList.add('oculto');
      entrada.setAttribute('aria-hidden', 'true');
      atualizarBotaoAudio();
      prepararAudio();
      definirMensagem('Bem-vindo! Abra o portão para começar a visita.');
    });

    botaoAudio.addEventListener('click', function () {
      if (!iniciada) return;
      audioAtivo = !audioAtivo;
      atualizarBotaoAudio();
      prepararAudio();
    });

    fecharFicha.addEventListener('click', function () { ficha.hidden = true; });
    cena.addEventListener('ficha-aberta', function (evento) {
      tituloFicha.textContent = evento.detail.titulo || 'Equipamento';
      descricaoFicha.textContent = evento.detail.descricao || '';
      ficha.hidden = false;
    });
    botaoIr.addEventListener('click', function () {
      if (!iniciada) { definirMensagem('Inicie a visita antes de teletransportar.'); return; }
      const marcador = document.getElementById('estacao-' + seletorEstacao.value);
      const componente = marcador && marcador.components['teleporte-estacao'];
      if (componente) componente.ativar();
      else definirMensagem('Ponto de visita ainda não está pronto.');
    });
    cena.addEventListener('estacao-visitada', function (evento) {
      const id = (evento.detail.id || '').replace('estacao-', '');
      if (id) seletorEstacao.value = id;
    });

    botaoReiniciar.addEventListener('click', function () {
      window.location.reload();
    });

    botaoAjuda.addEventListener('click', function () {
      const aberta = instrucoes.hidden;
      instrucoes.hidden = !aberta;
      botaoAjuda.setAttribute('aria-expanded', String(aberta));
    });

    // O player de áudio A-Frame pode ficar pronto após o evento de carga da cena.
    fonte.addEventListener('sound-loaded', function () {
      if (iniciada && audioAtivo) prepararAudio();
    });

    cena.addEventListener('visita-atualizada', function (evento) {
      contador.textContent = evento.detail.total + ' interações';
      definirMensagem(evento.detail.descricao);
    });

    cena.addEventListener('zona-seguranca-alterada', function (evento) {
      indicador.textContent = evento.detail.perto ? 'Atenção: área do elevador' : 'Área de circulação';
      indicador.classList.toggle('perigo', evento.detail.perto);
      if (evento.detail.perto) definirMensagem('Área de risco: mantenha distância do elevador.');
    });

    // Direcional simples para celulares: olhar = arrastar; andar = pressionar botão.
    const rig = document.getElementById('rig');
    for (const botao of teclasMoveis) {
      const direcao = botao.dataset.movimento;
      const definir = (ativa) => {
        const locomocao = rig.components.locomocao;
        if (locomocao) locomocao.definirDirecao(direcao, ativa);
        botao.classList.toggle('pressionado', ativa);
      };
      botao.addEventListener('pointerdown', (evento) => {
        evento.preventDefault();
        botao.setPointerCapture(evento.pointerId);
        definir(true);
      });
      botao.addEventListener('pointerup', () => definir(false));
      botao.addEventListener('pointercancel', () => definir(false));
      botao.addEventListener('lostpointercapture', () => definir(false));
    }

    atualizarBotaoAudio();
    // Aviso explícito quando a CDN oficial não está acessível.
    window.addEventListener('load', function () {
      if (typeof window.AFRAME === 'undefined') {
        const status = document.getElementById('status-carregamento');
        status.textContent = 'Não foi possível carregar A-Frame. Verifique sua conexão com a internet.';
        definirMensagem('Falha ao carregar a biblioteca 3D.');
      }
    });
  });
})();
