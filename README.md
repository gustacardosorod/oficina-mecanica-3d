# Oficina Mecânica 3D — Tour Virtual para o Comprador

**Etapa 3 • Projeto Final, Unidade 4 — Aplicações e Experiências Imersivas**  
**Aluno:** Gustavo Cardoso  
**Tecnologias:** A-Frame 1.8.0, WebXR, JavaScript, HTML5 e CSS3  
**Base de projeto:** relatório técnico das Etapas 1 e 2 (AP1), incluído em `referencias/`.

## Objetivo

Permitir que um potencial comprador conheça uma oficina mecânica antes de visitá-la pessoalmente. Em uma cena única, o usuário explora equipamentos, organização do espaço, ferramentas e práticas de segurança. A cena respeita o mapa e o storyboard da AP1, sem inserir funcionalidades externas ao escopo.

## Executar a cena

> É necessário ter **internet** para carregar a biblioteca A-Frame a partir do endereço oficial. Texturas e áudio estão incluídos **localmente** no projeto.

### Opção A — Windows (recomendada)

1. Extraia o ZIP em uma pasta.
2. Execute `iniciar_windows.bat`. É necessário ter o Python instalado.
3. Abra **http://localhost:8000** no Chrome, Edge ou Firefox, caso o navegador não abra automaticamente.
4. Selecione **Iniciar visita 3D**. Marque ou desmarque o áudio conforme sua preferência.

### Opção B — VS Code ou terminal (Windows, macOS e Linux)

1. Abra a pasta `Oficina_Mecanica_3D_Etapa3` no VS Code.
2. Abra um terminal na raiz do projeto.
3. Execute `python -m http.server 8000` ou `python3 -m http.server 8000`.
4. Acesse **http://localhost:8000** no navegador.

Os arquivos podem ser inspecionados diretamente, mas um **servidor HTTP local** é recomendado para carregar áudio e imagens corretamente. Para acessar de outros dispositivos e usar recursos WebXR, publique a aplicação em **HTTPS** (veja `docs/PUBLICACAO.md`).

## Navegação

| Ambiente | Como usar |
| --- | --- |
| Desktop | `W`, `A`, `S`, `D` ou setas movimentam; arrastar com mouse muda o olhar; clique nos objetos selecionáveis. |
| Celular | Arraste para olhar; use os quatro botões de locomoção. Olhe para um objeto interativo com a mira por cerca de 1,7 s para ativá-lo. |
| HMD WebXR | O botão **Entrar em RV** pode aparecer se houver suporte do navegador/dispositivo e contexto seguro; orientação da cabeça é controlada pelo WebXR. |

> A presença do botão RV não garante compatibilidade com todo visor. O projeto prioriza desktop, como previsto na AP1.

### Interações da AP1

- **Portão**: abre ou fecha pela dobradiça.
- **Interruptor**: liga/desliga a luminária central.
- **Carro**: destaca a carroceria (cor e escala) e permite voltar ao estado original.
- **Elevador**: cone muda para vermelho ao se aproximar da área de risco.
- **Ferramenta**: cresce ao passar o ponteiro e gira ao clicar.
- **Pneu superior**: é retirado simbolicamente do estoque com animação.
- **Esmeril**: tem movimento contínuo e mantém a cena visualmente ativa.
- **Som de oficina**: fonte espacial em loop, mais perceptível perto do carro; pode ser ligado/desligado.

## Estrutura do projeto

```text
Oficina_Mecanica_3D_Etapa3/
├── index.html                      # Entidades, primitivas e cena A-Frame
├── css/
│   └── estilos.css                 # HUD, interface de entrada e controle móvel
├── js/
│   ├── componentes.js              # Componentes e sistema ECS
│   └── aplicacao.js                # Interface, áudio e eventos do visitante
├── assets/
│   ├── audio/oficina_ambiente.wav  # Áudio ambiente original gerado para o projeto
│   └── textures/                   # Texturas procedurais originais: piso e parede
├── docs/
│   ├── ARQUITETURA_ECS.md
│   ├── MAPA_CENA.md
│   ├── TESTES_E_CRITERIOS.md
│   └── PUBLICACAO.md
├── legacy/codigo_aframe_original.html
├── referencias/relatorio_tecnico_AP1_etapas_1_2.docx
├── tests/test_estrutura.py
├── iniciar_windows.bat
├── iniciar_linux_macos.sh
├── .gitignore
└── .git/                          # Repositório local com commits incrementais
```

## Aderência aos critérios da Etapa 3

| Critério | Implementação | Evidência |
| --- | --- | --- |
| Cena 3D + ECS (5 pontos) | Elementos agrupados por região, componentes e sistema `visita` | `index.html`, `js/componentes.js`, `docs/ARQUITETURA_ECS.md` |
| Materiais, texturas e iluminação (3 pontos) | Materiais PBR, texturas originais no piso/parede, luz ambiente, direcional e luminárias | `assets/textures/`, `index.html` |
| Câmera e navegação (3 pontos) | Rig com câmera em altura humana, locomoção, controles de olhar, limites e controles móveis | `#rig`, `locomocao`, `cursor-adaptativo` |
| Áudio espacial (2 pontos) | Som ambiente local em loop, distância inversa, ativado mediante gesto do usuário | `assets/audio/`, `#som-ambiente`, `js/aplicacao.js` |
| Git + documentação (2 pontos) | Repositório Git local, histórico de commits, referências e instruções de execução | `.git/`, `README.md`, `docs/` |

A pontuação é atribuída pela avaliação da disciplina; a tabela apenas evidencia o atendimento técnico dos itens solicitados.

## Testes

Execute, na raiz do projeto:

```bash
python -m unittest discover -s tests -v
node --check js/componentes.js
node --check js/aplicacao.js
```

Os testes automatizados verificam os **arquivos e a estrutura estática**; não substituem um teste manual no navegador com WebGL e áudio ativados. O roteiro de validação manual está em `docs/TESTES_E_CRITERIOS.md`.

## Histórico Git e publicação

O ZIP inclui a pasta oculta `.git`, com o histórico incremental local. Para conferir:

```bash
git log --oneline --graph --all
```

O projeto ainda **não foi enviado para um repositório remoto**. Para publicar no GitHub, crie um repositório vazio e conecte o `origin` conforme `docs/PUBLICACAO.md`.

## Decisões de escopo

- Os objetos são feitos de **primitivas A-Frame** em vez de arquivos GLB: escolha prevista no relatório AP1, priorizando desempenho e simplicidade.
- Foram utilizadas **texturas procedurais locais** e áudio criado para o projeto, sem necessidade de direitos de uso de terceiros.
- Não há mídia 360º; a AP1 a descreve como possível evolução futura, não como requisito da cena atual.
- Integrações avançadas e publicação definitiva não são parte da Etapa 3.

## Referências técnicas

- [A-Frame — documentação oficial](https://aframe.io/docs/)
- [A-Frame — versão 1.8.0](https://github.com/aframevr/aframe/releases/tag/v1.8.0)
- [A-Frame — componente sound](https://aframe.io/docs/1.8.0/components/sound.html)
- [MDN — WebXR Device API](https://developer.mozilla.org/en-US/docs/Web/API/WebXR_Device_API)
