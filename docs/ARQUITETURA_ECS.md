# Arquitetura ECS e separação de responsabilidades

## ECS: Entity — Component — System

O A-Frame oferece uma arquitetura **entidade-componente-sistema**. Na cena, cada elemento com uma posição e possível geometria é uma entidade. O comportamento é adicionado por atributos de componentes. O sistema oferece um recurso compartilhado para comunicação/estado da experiência.

### Entidades (`index.html`)

- `<a-scene>`: mundo, renderer, sombras e fog.
- `#portao`: entidade pai, usada como eixo de rotação; a `folha-portao` é sua filha clicável.
- `#carro`: entidade pai que agrupa carroceria, cabine e rodas.
- Elevador, cone de segurança, bancada, ferramenta, pneus, esmeril, tambores e extintor: primitivas (`a-box`, `a-torus`, `a-cone`, `a-cylinder`, `a-plane`, `a-sphere`).
- `#rig` e `#camera-usuario`: hierarquia da perspectiva do visitante.
- `#som-ambiente`: emissor de áudio espacial ligado à oficina.

### Componentes (`js/componentes.js`)

| Componente | Entidade principal | Responsabilidade |
| --- | --- | --- |
| `locomocao` | `#rig` | Mover o visitante segundo a direção horizontal da câmera. |
| `cursor-adaptativo` | `#mira` | Habilitar cursor de permanência em dispositivos móveis. |
| `porta` | `#portao` | Abrir/fechar por rotação do pivô; emitir eventos. |
| `interruptor` | Interruptor de parede | Enviar eventos `luz-ligou` e `luz-desligou`. |
| `luminaria` | Esfera luminosa | Reagir a eventos de iluminação, sem conhecer o interruptor. |
| `destacar-carro` | Carroceria | Alterar cor/escala de forma reversível. |
| `gatilho-proximidade` | Cone do elevador | Comparar posição mundial da câmera com o cone e sinalizar risco. |
| `retirar-pneu` | Pneu superior | Animação simbólica de retirada. |
| `girar` | Roda de esmeril | Rotação no tempo, independente de clique. |
| `ferramenta-feedback` | Ferramenta | Notificar interação; hover/click é animado declarativamente no HTML. |

### Sistema compartilhado (`AFRAME.registerSystem('visita')`)

O sistema `visita` escuta os eventos `visita-interacao` e publica `visita-atualizada`, com a contagem e a descrição. Isso demonstra a arquitetura ECS sem depender de uma entidade coordenadora central para cada objeto.

### Camada da interface (`js/aplicacao.js`, `css/estilos.css`)

A interface 2D informa instruções, contador de interações e alertas; inicia/tira áudio; oferece controles móveis e botão de reinicialização. **Ela não implementa o estado do portão, o estado da luminária nem a lógica de alerta**: os componentes seguem responsáveis pelo comportamento tridimensional.

## Eventos e desacoplamento

```text
Clique no interruptor
    → componente 'interruptor'
    → evento global 'luz-ligou' / 'luz-desligou'
    → componente 'luminaria'
    → alteração de cor/intensidade da luz

Clique no portão/carro/ferramenta/interruptor/pneu
    → evento 'visita-interacao'
    → sistema 'visita'
    → evento 'visita-atualizada'
    → HUD atualiza a descrição e contagem

Aproximação ao elevador
    → componente 'gatilho-proximidade'
    → evento 'zona-seguranca-alterada'
    → HUD atualiza alerta
```

## Correções em relação ao protótipo AP1

1. **Proximidade:** calcular distância em coordenadas globais via `getWorldPosition`, e não coordenadas locais dos pais.
2. **Portão:** aplicar rotação ao pivô colocado na borda, evitando que a porta gire no meio da abertura.
3. **Áudio:** mover o som para recurso local e solicitar ativação por gesto explícito, como exigem navegadores modernos.
4. **Navegação:** usar um rig com movimento seguindo orientação do olhar, além dos botões direcionais para toque.
5. **Código:** tirar os componentes do bloco `<script>` dentro da cena e modularizar o projeto.

---

## Complemento da Etapa 4 (interações avançadas)

- `ficha-interativa`: componentes associados a equipamentos emitem `ficha-aberta`; o HUD recebe o evento sem invadir a lógica da cena.
- `manipulavel`: armazena a posição original de um objeto e alterna animações para inspeção e devolução.
- `teleporte-estacao`: altera o rig para uma estação segura, preservando o offset físico da cabeça no modo VR; aceita click de mouse, mira e laser do controle WebXR.
- `monitor-desempenho`: registra, em janelas de ~1 segundo, FPS aproximado e estatísticas `renderer.info` (`calls`, `triangles` e memória GPU).
- `experimentos.js`: instrumentação externa ao ECS que reconhece eventos de ações e exporta JSON local, sem persistência remota.

Fluxo de uma interação:

`Raycaster/cursor` → `click` → `Componente ECS` → `scene.emit('visita-interacao')` → `system visita` → `visita-atualizada` → `HUD / teste`.

Teletransporte: `#destino-estacao`/marcador → `teleporte-estacao.ativar()` → `rig.position` → evento `estacao-visitada`.

O teletransporte usa pontos fixos sem motor de física. Controles de mão dependem de navegador e dispositivo WebXR compatíveis.
