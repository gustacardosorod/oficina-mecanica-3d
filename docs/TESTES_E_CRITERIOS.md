# Checklist de testes e comprovação da Etapa 3

## Validações automáticas

Executar `python -m unittest discover -s tests -v`. Os testes verificam que o pacote contém a cena, entidades e componentes essenciais, mídia local e documentação. Para JS, executar `node --check js/componentes.js` e `node --check js/aplicacao.js`.

**Limitação:** testes de estrutura e sintaxe não validam renderização WebGL, suporte real a WebXR ou áudio em cada dispositivo. Execute o roteiro manual abaixo no navegador final antes de entregar.

## Roteiro de teste manual

- [ ] Iniciar um servidor local e abrir `http://localhost:8000` em navegador moderno com internet.
- [ ] Confirmar que a tela inicial some ao clicar em **Iniciar visita 3D**.
- [ ] Verificar a fachada e a posição inicial externa.
- [ ] Abrir e fechar o portão por clique e confirmar movimento pela dobradiça.
- [ ] Andar com WASD/setas e controlar a visão com o mouse.
- [ ] Acionar interruptor e observar aumento real de iluminação.
- [ ] Clicar na carroceria para destacar; clicar de novo para desfazer.
- [ ] Aproximar-se do cone do elevador e confirmar que fica vermelho.
- [ ] Afastar-se e confirmar que o cone retorna à cor original.
- [ ] Passar o mouse sobre a ferramenta e clicar para girar.
- [ ] Clicar no pneu superior e observar a retirada animada.
- [ ] Confirmar esmeril girando continuamente.
- [ ] Ativar o áudio, deslocar-se em relação ao carro e avaliar mudança de volume por distância.
- [ ] Desativar áudio e confirmar silêncio; reativar e confirmar retorno.
- [ ] Confirmar materiais de concreto/parede, sombras e fontes de luz.
- [ ] Conferir controles de toque em celular; em mobile, olhar para objeto por 1,7 s.
- [ ] Conferir botão de RV **apenas** se navegador/visor oferece WebXR compatível e conexão HTTPS.
- [ ] Clicar em Reiniciar e confirmar retorno ao estado inicial da cena.

## Critérios da rubrica e evidências

| Item | Pontuação máxima | Evidência no projeto |
| --- | ---: | --- |
| Estrutura e ECS | 5 | `index.html` + `js/componentes.js` + documento de arquitetura. |
| Materiais, texturas, luz | 3 | Texturas PNG, materiais A-Frame e fontes luminosas. |
| Câmera e navegação | 3 | `rig`, `camera-usuario`, `locomocao`, `cursor-adaptativo`. |
| Som espacial / 360º (quando aplicável) | 2 | `#som-ambiente` com áudio WAV e atenuação espacial. |
| Git e documentação | 2 | `.git/`, `README.md`, `docs/`, histórico incremental. |

**Observação:** imagens 360º não fazem parte do escopo da AP1; o som posicional atende ao requisito de mídia desta cena.
