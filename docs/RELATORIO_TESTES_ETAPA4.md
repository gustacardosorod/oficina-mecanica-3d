# Relatório de Testes de Usabilidade e Desempenho — Etapa 4

**Projeto:** Oficina Mecânica 3D — Tour Virtual para o Comprador  
**Responsável:** Gustavo Cardoso  
**Data de preparação:** 24/11/2026; **atualização:** 27/11/2026  
**Status:** Aplicação executada em Microsoft Edge no Windows; sessão técnica real registrada. **Avaliação com participantes, reteste da correção do portão e confirmação da publicação ainda pendentes**.

## 1. Objetivo e critérios

Avaliar clareza das interações, facilidade de deslocamento, resposta dos controles e desempenho do ambiente em navegadores e, se disponível, dispositivo de realidade virtual.

Objetivos: realizar as sete tarefas sem auxílio, verificar mensagens de feedback e eventuais bloqueios, medir taxa de sucesso/tempo por tarefa, registrar FPS médio e percentil 5, draw calls e triângulos, corrigir problemas identificados e repetir a medição.

## 2. Otimizações aplicadas (resultados comprováveis por arquivo)

| Recurso | Antes (Etapa 3) | Depois (Etapa 4) | Redução |
| --- | ---: | ---: | ---: |
| Textura do concreto | 69.540 bytes (PNG) | 14.388 bytes (WebP) | 79,3% |
| Textura da parede | 55.165 bytes (PNG) | 5.030 bytes (WebP) | 90,9% |
| Som ambiente | 576.044 bytes (WAV) | 96.620 bytes (MP3) | 83,2% |

Outras intervenções: redução de subdivisões em toros visuais, filtro de raycasting para a classe `.clicavel`, coleta limitada a 600 amostras por sessão, reaproveitamento de geometrias procedurais e manutenção de componentes separados.

**Importante:** redução de tamanho de arquivos ≠ redução automática de draw calls ou melhoria de FPS. O desempenho gráfico depende de GPU, navegador, resolução, texturas descompactadas na GPU e carga da cena. PNG/WebP são formatos de distribuição, não compressão nativa de textura de GPU.

## 3. Testes automatizados — desenvolvimento

| Caso | Método | Resultado |
| --- | --- | --- |
| Componentes personalizados ECS | Node com simulação de eventos e entidades | Passou — ficha, manipulação, teletransporte, limites VR e monitor |
| Sintaxe JavaScript | `node --check js/*.js` (arquivo a arquivo) | Passou |
| Cena, estações, mídia, código e documentação | `python -m unittest discover -s tests -v` | Passou — 10 verificações estruturais |
| HTTP estático local | `ThreadingHTTPServer` + requisições a HTML e mídia | Passou — HTML, CSS, JS e assets HTTP 200 em servidor local |
| Execução desktop em navegador real | Sessão exportada de Microsoft Edge no Windows | **Realizada em 27/11/2026: 90,383 s, FPS médio 59,8, 7/7 eventos de tarefas** |
| WebXR em HMD real | Execução em visor compatível | **Não comprovado** |
| Correção do portão (mock) | `node tests/test_portao.cjs` | **Passou; reteste visual no navegador ainda necessário** |

**O que os testes automatizados provam:** integridade de estrutura e comportamento de componentes isolados. **O que não provam:** ausência de erros de renderização no navegador, compatibilidade real com visores, sucesso de usuários.

## 4. Protocolo de usabilidade (aplicar antes da entrega final)

Amostra sugerida: pelo menos **3 participantes**, distintos do desenvolvedor, com consentimento e identificadores anônimos P01, P02 e P03. Use sempre o mesmo roteiro, sem dar instruções adicionais durante a execução. A escolha do tamanho da amostra é uma proposta metodológica, não um requisito expresso pelo enunciado.

**Tarefas observadas:**

1. Iniciar a visita e abrir o portão.
2. Encontrar e acionar o interruptor de iluminação.
3. Localizar e inspecionar o veículo.
4. Manipular e devolver a ferramenta da bancada.
5. Retirar e devolver um pneu.
6. Teletransportar até a área de estoque.
7. Aproximar-se da zona do elevador e identificar o alerta.

**Método:** no painel **Modo avaliação**, clique **Iniciar teste**. O sistema registra eventos de ações bem-sucedidas e tempo até sua primeira detecção. Ao finalizar, clique **Finalizar** e **Exportar JSON**. O avaliador deve anotar observações subjetivas, erros e ajuda solicitada em tabela separada: o JSON não comprova que o participante realizou a tarefa sem ajuda.

| Participante | Dispositivo / navegador | Tarefas sem ajuda (0–7) | Duração (s) | Problemas observados | Observações |
| --- | --- | ---: | ---: | --- | --- |
| P01 | A preencher | — | — | A preencher | A preencher |
| P02 | A preencher | — | — | A preencher | A preencher |
| P03 | A preencher | — | — | A preencher | A preencher |

**Indicadores:** taxa de conclusão (%) = tarefas concluídas sem ajuda / tarefas propostas × 100; tempo médio por tarefa = soma dos tempos de execução / quantidade de tarefas concluídas; taxa de erro = erros observados / tentativas.

## 5. Protocolo de desempenho

- Testar no mesmo hardware e resolução, por aproximadamente 60–120 segundos após o carregamento, em sequência de navegação repetível.
- Abrir **Modo avaliação**, iniciar, percorrer as cinco estações e executar as interações.
- Finalizar e exportar JSON. Anotar `fpsMedio`, `fpsP05`, `fpsMinimo`, `ultimaLeitura.drawCalls` e `ultimaLeitura.triangulos`.
- Repetir no segundo navegador/dispositivo quando possível. Não comparar números de dispositivos diferentes como se fossem equivalentes.
- Para comparação antes/depois, execute as duas versões na **mesma máquina, nas mesmas condições**, e registre os dados.

| Build / dispositivo | FPS médio | P05 FPS | Draw calls | Triângulos | Observações |
| --- | ---: | ---: | ---: | ---: | --- |
| Etapa 3 / referência | — | — | — | — | A medir |
| Etapa 4 / desktop (primeiro teste, antes da correção do portão) | **59,8** | **59,7** | **32** | **14.444** | Edge/Windows; 90,383 s, 88 amostras, FPS mínimo 50,2; draw calls e triângulos da última leitura |
| Etapa 4 / celular | — | — | — | — | A medir |
| Etapa 4 / HMD, se disponível | — | — | — | — | A medir |

## 6. Critérios de aceite sugeridos

- As cinco estações são acessíveis e não posicionam a câmera dentro de objetos relevantes.
- As interações são intuitivas e possuem retorno visual e/ou textual.
- A cena funciona sem erros críticos no console e sem quebras relevantes de interface na resolução testada.
- Quedas de FPS e lentidão são documentadas. Priorizar suavidade em HMD; **não definir meta arbitrária universal sem hardware de referência**.
- Áudio não dispara automaticamente antes do gesto do usuário.

## 7. Registro de problemas e melhorias pós-teste

| ID | Evidência | Severidade | Correção | Reteste / resultado |
| --- | --- | --- | --- | --- |
| US-01 | 16 pares de eventos de portão aberto/fechado com intervalo 0–1 ms na primeira sessão | Interação afetada | Desativado cursor/raycaster oculto em desktop e aplicado bloqueio de 300 ms contra duplo clique | Teste de regressão Node passou; **reteste manual pendente** |
| PF-01 | A preencher após os testes | — | — | — |

## 8. Evidências que devem ser anexadas antes de apresentar

1. Capturas da aplicação publicada em HTTPS (entrada e área interna).
2. Capturas do painel de métricas e do modo avaliação.
3. Arquivos JSON anonimizados dos testes reais.
4. Captura do DevTools/console sem erro crítico; print do GitHub Pages com URL.
5. Observações e melhorias aplicadas, com commits Git correspondentes.

**Conclusão provisória (27/11/2026):** testes automatizados e uma medição real em desktop foram concluídos, com boa fluidez e sete eventos de tarefa registrados. O teste identificou cliques duplicados no portão, corrigidos no código e verificados em mock, ainda sem reteste visual. Não é metodologicamente correto declarar usabilidade com participantes, compatibilidade com HMD ou publicação concluídas sem as respectivas evidências. Consulte `ENCERRAMENTO_ETAPA4.md` para os passos finais.
