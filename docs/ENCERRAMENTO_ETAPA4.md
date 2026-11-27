# Encerramento da Etapa 4 — status real em 27/11/2026

## Evidências confirmadas
- Primeira sessão técnica exportada em JSON, em Windows / Microsoft Edge 157.
- Tempo decorrido: **90,383 segundos**; 88 amostras de desempenho.
- FPS médio **59,8**, P05 **59,7**, mínimo **50,2**.
- Última leitura: **32 draw calls**, **14.444 triângulos**, 66 geometrias GPU, 4 texturas GPU.
- **7/7 tarefas com eventos reconhecidos:** teleporte, portão, carro, luz, ferramenta, pneu, segurança.
- O log original registra **17 aberturas e 16 fechamentos do portão**, incluindo 16 pares com 0–1 ms de diferença. Eventos de tarefa não comprovam êxito sem ajuda.
- Testes automatizados Python previamente aprovados: 10/10. Testes de componentes Node previamente aprovados.

## Correção implementada nesta versão
1. No desktop, desativação do cursor/raycaster da mira central, que antes só ficava invisível.
2. No celular, desativação do cursor/raycaster de mouse.
3. Proteção de 300 ms contra eventos de clique duplicados no portão.
4. Novo teste de regressão `node tests/test_portao.cjs`.

**Importante:** os números de desempenho acima são *anteriores* à correção, porque vieram do primeiro teste real. O funcionamento pós-correção ainda deve ser verificado no navegador.

## Pendências antes de declarar entrega final
1. **Reteste do portão:** abrir a versão corrigida, iniciar Modo avaliação, clicar uma vez no portão; após pelo menos 1 s, clicar novamente; verificar visualmente abre/fecha uma vez por clique, exportar segundo JSON.
2. **Usabilidade com pessoas:** sessões identificadas P01–P03, anotando dispositivo/navegador, sucesso por tarefa, erros, pedido de ajuda e satisfação, sem coletar dados pessoais desnecessários. Exportar JSON por sessão.
3. **Compatibilidade:** executar em ao menos outro navegador ou dispositivo e registrar resultado. VR real só pode ser declarado testado se houver dispositivo compatível e teste efetivo.
4. **Publicação:** confirmar `git push` para o repositório remoto; ativar GitHub Pages em `main` / `/(root)`; abrir endereço HTTPS no modo anônimo e testar carregamento/áudio/interações.
5. **Relatório e slides:** incorporar os JSONs finais, evidências, reteste do portão e URL pública. Distinguir resultado real de hipótese e teste automatizado.
6. **Apresentação:** demonstrar execução online, interações, painel de desempenho, arquitetura ECS e resultados.

## Comandos rápidos no Windows
```powershell
py -m unittest discover -s tests -v
node tests/test_componentes.cjs
node tests/test_portao.cjs
py -m http.server 8000 --bind 127.0.0.1
```

No Git, dentro da pasta do projeto:
```powershell
git status
git remote -v
git push -u origin main
```

A publicação não foi realizada por este pacote e depende do acesso à conta GitHub.
