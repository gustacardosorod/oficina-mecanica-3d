# Mapa da cena implementada

A cena preserva o ambiente **único, contínuo e explorável livremente** definido na AP1.

## Coordenadas

- Sistema de referência A-Frame/Three.js: `X` lateral, `Y` altura, `Z` profundidade.
- Interior da oficina: aproximadamente `X = -12..12`, `Z = -11..3`, piso em `Y = 0`.
- Fachada/porta: `Z = 3`; o visitante inicia **fora**, em `#rig` com `Z = 5.6`, e câmera em `Y = 1.6`.
- Entrada do visitante: direção aproximada `Z` negativo.

## Zonas e pontos de interesse

| Zona da AP1 | Região / coordenadas aproximadas | Entidades presentes |
| --- | --- | --- |
| Fachada e entrada | `Z≈3` | Nome da oficina, porta pivotante, interruptor, calçada externa. |
| Central | `X≈-2..3`, `Z≈-8..-5` | Veículo, áudio posicional, elevador e sinalização de risco. |
| Lateral esquerda | `X≈-6`, `Z≈-8.5..-4` | Roda de esmeril e bancada com ferramenta interativa. |
| Lateral direita | `X≈5..10`, `Z≈-10..-3` | Pilha de pneus, tambores de óleo, prateleira. |
| Segurança | Próximo ao elevador e à entrada | Cone sensível à proximidade, extintor e faixas no piso. |

## Sequência do storyboard

1. Chegada pela fachada externa e leitura da placa.
2. Abertura do portão por clique.
3. Acionamento do interruptor ao entrar.
4. Inspeção visual e destaque da carroceria.
5. Aproximação da zona de segurança do elevador.
6. Interação com a ferramenta da bancada.
7. Remoção animada do pneu superior.
8. Exploração livre e retorno ao portão.

## Materiais e iluminação

- **Concreto e parede:** PNGs procedurais em `assets/textures/`, aplicados com `material.src`, `repeat` e `roughness`.
- **Metais / carroceria:** superfícies com `metalness` e `roughness` apropriados, além de cores sólidas.
- **Transparência:** janelas translúcidas com atributo `opacity`.
- **Luz:** ambiente, hemisférica, direcional, luminárias fixas e luz pontual central controlável.
- **Som:** WAV local com atenuação espacial no emissor próximo ao carro.

Não são usados modelos glTF/GLB, conforme decisão explícita da AP1 de usar geometrias leves.
