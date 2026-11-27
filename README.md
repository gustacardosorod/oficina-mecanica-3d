# Oficina Mecânica 3D — Tour Virtual para o Comprador

**Projeto final — Etapas 3 e 4 | A-Frame/WebXR | Gustavo Cardoso**

## Problema e proposta (AP1)

Permitir que um potencial cliente conheça virtualmente uma oficina mecânica antes da visita presencial, explorando a entrada, manutenção, bancada de ferramentas, estoque e pontos de segurança. A cena foi concebida nas Etapas 1 e 2, construída inicialmente na Etapa 3 e ampliada com interações, instrumentação de testes e preparação de publicação na Etapa 4.

## Executar no navegador

**Requisitos:** navegador atual com WebGL, conexão com a internet para carregar a biblioteca A-Frame 1.8.0 e Python 3 para o servidor local. Os recursos de textura e som são locais; não utilizamos dependências de npm.

1. Extraia o ZIP, abra a pasta `Oficina_Mecanica_3D_Etapa4` no VS Code e abra o terminal.
2. Execute `py -m http.server 8000 --bind 127.0.0.1` no Windows (ou `python -m http.server 8000` em outros sistemas).
3. Visite `http://localhost:8000` no Chrome/Edge/Firefox.
4. Clique **Iniciar visita 3D**. No primeiro acesso ao áudio, o navegador exige ação do usuário.

Na publicação, o `index.html` deve permanecer **na raiz** do repositório. GitHub Pages oferece HTTPS. Veja [docs/PUBLICACAO.md](docs/PUBLICACAO.md) e o [checklist de encerramento](docs/ENCERRAMENTO_ETAPA4.md).

## Controles e atividades da Etapa 4

| Ação | Como utilizar | Implementação |
| --- | --- | --- |
| Caminhar | `W A S D` / setas; no celular, botões na tela | `locomocao` |
| Olhar | Mouse arrastado; no celular, arrastar | `look-controls` |
| Inspecionar carro | Clique na carroceria ou mira com permanência no celular | `destacar-carro` e `ficha-aberta` |
| Abrir o portão | Clique no portão (novamente para fechar) | `porta` |
| Iluminação | Clique no interruptor (liga e desliga) | `interruptor`, `luminaria` |
| Manipular ferramenta | Clique na ferramenta; segundo clique devolve ao lugar | `manipulavel` |
| Retirar/devolver pneu | Clique no pneu superior | `retirar-pneu` |
| Examinar equipamentos | Clique no extintor ou elevador | `ficha-interativa` |
| Teletransportar | Selecione a área no painel e clique **Ir**, ou clique em um marcador azul | `teleporte-estacao` |
| Percorrer com visor VR | Ative WebXR num HMD compatível; use os gatilhos para seleção com laser | `laser-controls` + `raycaster` |
| Avaliar experiência | Abra **Modo avaliação**, inicie, execute tarefas, finalize e exporte JSON | `monitor-desempenho`, `experimentos.js` |

**Observação importante:** suporte a controle de mão e sessão VR depende do hardware, navegador e da política de WebXR. Não houve validação real em HMD no ambiente de desenvolvimento desta entrega. A experiência de desktop é a referência principal.

## Desempenho e testes

- **Ajuste pós-teste de 27/11/2026:** no desktop a mira central ocultada ainda podia interceptar cliques; o componente agora desativa seu cursor/raycaster quando o dispositivo utiliza mouse. No celular, o cursor de mouse fica desativado. Foi acrescentada proteção de 300 ms contra duplo disparo do portão e um teste automatizado de regressão. A correção precisa de **reteste manual no navegador**, pois os testes de mock não comprovam o comportamento visual.

- Arquivos de textura foram convertidos de PNG para **WebP** com qualidade controlada; áudio de WAV para **MP3**.
- Primitivas de pneus/rodas usam menos segmentos; raycasters consultam apenas `.clicavel`, reduzindo testes de interseção.
- O painel mostra **FPS**, **draw calls** e **triângulos** do renderizador em execução. O Modo avaliação registra tempo e conclusão de tarefas, gera um arquivo `.json` local, **sem enviar dados a servidores**.
- Testes de lógica no Node, 10 testes estáticos no Python e verificação HTTP local (código 200) verificam estrutura, componentes, recursos e eventos. A aplicação foi executada pelo desenvolvedor em Edge/Windows em 27/11/2026, com sessão técnica exportada. **Ainda não há comprovação de avaliação com participantes, HMD ou publicação pública.** O reteste visual da correção do portão também está pendente.

```bash
python -m unittest discover -s tests -v
node tests/test_componentes.cjs
node tests/test_portao.cjs
node --check js/componentes.js
node --check js/interacoes-avancadas.js
node --check js/desempenho.js
node --check js/experimentos.js
node --check js/aplicacao.js
```

Consulte [docs/RELATORIO_TESTES_ETAPA4.md](docs/RELATORIO_TESTES_ETAPA4.md) para resultados verificados, roteiro de avaliação e campos a preencher após os testes reais.

## Organização

```text
Oficina_Mecanica_3D_Etapa4/
├── index.html                       Cena A-Frame e HUD
├── css/estilos.css                  Interface responsiva
├── js/
│   ├── componentes.js               ECS original da Etapa 3, ampliado
│   ├── interacoes-avancadas.js      Fichas, manipulação, teletransporte
│   ├── desempenho.js                FPS / draw calls / triângulos
│   ├── experimentos.js              Instrumentação de teste de usabilidade
│   └── aplicacao.js                 Integração dos eventos ao HUD
├── assets/audio/                    Áudio comprimido e posicional
├── assets/textures/                 Texturas WebP comprimidas
├── docs/
│   ├── PUBLICACAO.md                GitHub, GitHub Pages e validação
│   ├── RELATORIO_TESTES_ETAPA4.md  Resultados + protocolo de testes
│   ├── ROTEIRO_APRESENTACAO.md     Demonstração para a turma
│   ├── ARQUITETURA_ECS.md           Desenho técnico
│   └── MAPA_CENA.md                 Mapa original das cinco áreas
├── evidencias/                      JSON/CSV da sessão técnica real
├── tests/                           Testes Python e Node
├── referencias/                     Relatório original AP1
├── legacy/                          Código original da AP1
├── entregaveis/                     Apresentação PPTX + relatório DOCX
├── .nojekyll                        GitHub Pages sem processamento Jekyll
├── .gitignore
└── iniciar_windows.bat
```

O histórico Git do projeto de Etapa 3 é preservado, seguido dos commits incrementais da Etapa 4. **A publicação remota não é automática**: execute o procedimento do arquivo `docs/PUBLICACAO.md` no seu GitHub.

## Critérios da Etapa 4 (25 pontos)

| Critério | Evidência preparada | Validação adicional necessária |
| --- | --- | --- |
| Interações (6) | `js/interacoes-avancadas.js`, `index.html`, eventos ECS | Teste real em navegador e, se disponível, dispositivo XR |
| Testes e otimizações (6) | `docs/RELATORIO_TESTES_ETAPA4.md`, `js/desempenho.js`, arquivos WebP/MP3 | Aplicar teste com participantes e exportar métricas reais |
| Publicação (4) | `index.html` na raiz, `.nojekyll`, guia Pages | Fazer push e verificar URL HTTPS pública |
| Documentação (4) | Este README e `docs/` | Inserir link final do Pages, evidências e resultados |
| Apresentação (3) | `docs/ROTEIRO_APRESENTACAO.md` e slides no pacote | Apresentar e demonstrar à turma |
| Qualidade / AP1 (2) | Cinco áreas, equipamentos e segurança conforme AP1 | Receber feedback de usuários |

## Decisões técnicas

- Mantivemos as primitivas 3D para facilitar visualização, reduzir peso e permitir interação sem softwares externos.
- Utilizamos arquitetura ECS para separar **entidades** (HTML), **componentes** (arquivos JavaScript) e **sistema** `visita` (eventos e estado).
- O teletransporte por estações com posições predeterminadas limita deslocamentos inesperados em desktop e VR. Ele não faz detecção geral de colisão física.
- Toda coleta de teste é **local e voluntária**, com exportação manual. A pessoa responsável deve registrar observações de usabilidade e obter consentimento dos participantes quando necessário.

## Fontes oficiais

- [A-Frame 1.8.0 — documentação](https://aframe.io/docs/1.8.0/)
- [A-Frame — recomendações de desempenho](https://aframe.io/docs/1.8.0/introduction/best-practices.html)
- [GitHub — enviar repositório local](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github)
- [GitHub Pages — configurar fonte de publicação](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
