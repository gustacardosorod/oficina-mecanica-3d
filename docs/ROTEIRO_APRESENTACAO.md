# Apresentação e demonstração ao vivo — Etapa 4

**Duração sugerida:** 5 a 7 minutos. Recomendação: demonstrar no navegador, evitando depender de visor XR que não tenha sido testado.

## Slide 1 — Problema e solução (45 s)

Apresente a oportunidade definida na AP1: familiarizar potenciais clientes com o ambiente de uma oficina antes de uma visita presencial. A solução permite conhecer virtualmente setores, equipamentos e práticas de segurança.

## Slide 2 — Arquitetura (50 s)

Explique que A-Frame sobre Three.js/WebXR gera a cena e utiliza ECS: entidades no HTML; componentes JavaScript isolam interações; sistema `visita` comunica eventos ao painel. Mostre as cinco áreas do mapa.

## Slide 3 — Interações (90 s)

Abra a URL publicada; inicie a visita. Demonstre portão, interruptor, seleção de carro e ficha, manipulação reversível da ferramenta, pneu e teletransporte pelas estações. Se houver hardware validado, mostre controles XR e seleção via laser.

## Slide 4 — Testes / desempenho (70 s)

Ative **Modo avaliação**, execute tarefas e exporte JSON. Indique FPS, draw calls e triângulos **lidos em tempo real**, sem declarar valores não medidos. Aponte a conversão PNG→WebP e WAV→MP3 e o filtro de raycaster. Apresente o relatório preenchido com resultados de usuários reais depois de executar os testes.

## Slide 5 — GitHub / resultados (50 s)

Mostre repositório, histórico incremental de commits, README e URL no GitHub Pages. Relacione requisitos da Etapa 4 com as evidências. Encerre com limitações reais (dependência de WebGL/WebXR do dispositivo, ausência de colisão física geral).

## Plano de contingência

- Leve o projeto extraído e Python no notebook para executar via `http://localhost:8000` caso a rede falhe.
- Salve capturas de tela reais após testar o projeto. Não use imagem ilustrativa como evidência de funcionamento.
- Confirme acesso à CDN do A-Frame e ao áudio com antecedência.
- Se GitHub Pages estiver indisponível, demonstre localmente e explique o status de publicação sem apresentar link não validado.

## Checklist pré-apresentação

- [ ] URL pública abre em janela anônima
- [ ] Testes reais e relatório preenchidos
- [ ] Mensagem de segurança testada
- [ ] Console sem erros críticos
- [ ] Operações de portão, luz, ferramenta, pneu, teletransporte e ficha demonstradas
- [ ] Métricas registradas no hardware da apresentação
- [ ] Histórico de commits e README conferidos
