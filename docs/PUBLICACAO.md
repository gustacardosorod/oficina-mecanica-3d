# Publicação final — Git, GitHub e GitHub Pages

## A. Preparar o repositório

1. Abra o projeto da **Etapa 4** no VS Code (a pasta que contém `index.html` e `.git`).
2. Confira `git status`, `git log --oneline -7` e o conteúdo de `index.html`.
3. Crie em https://github.com/new um repositório **Público** chamado `oficina-mecanica-3d`. Não inicialize com README, `.gitignore` nem licença.
4. Se a identidade Git não está definida em seu computador, configure com seus próprios dados (não copie o e-mail de exemplo do histórico inicial):

```powershell
git config user.name "SEU NOME"
git config user.email "SEU_EMAIL_DO_GITHUB"
```

A identidade dos quatro commits iniciais é local/histórica. Alterá-la não é necessário para publicar.

## B. Enviar histórico existente e Etapa 4

No **terminal da raiz do projeto**:

```powershell
git status
git log --oneline --graph --all -8
git branch -M main
git remote -v
git remote add origin https://github.com/SEU_USUARIO/oficina-mecanica-3d.git
git push -u origin main
```

Substitua `SEU_USUARIO` por seu login GitHub. Se `git remote add origin` disser que o remoto já existe, verifique `git remote -v` e, se o destino for outro:

```powershell
git remote set-url origin https://github.com/SEU_USUARIO/oficina-mecanica-3d.git
git push -u origin main
```

Se aparecer pedido de autenticação, entre na sua conta GitHub via método indicado pelo Git Credential Manager. Nunca cole senha ou token no código.

## C. Hospedar gratuitamente com GitHub Pages

1. Acesse seu repositório no site do GitHub.
2. Vá em **Settings > Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**.
4. Escolha **main** e **/(root)** e confirme em **Save**.
5. Aguarde o GitHub completar o deploy (confira a aba **Actions** ou o status em Pages).
6. O endereço esperado é `https://SEU_USUARIO.github.io/oficina-mecanica-3d/`.
7. Abra em janela anônima para confirmar acesso público.

**Atenção:** este ZIP não ativa seu GitHub Pages automaticamente. Publique com sua conta antes de apresentar o link.

## D. Validação obrigatória após a publicação

- [ ] Página abre por HTTPS sem erro 404.
- [ ] Console do navegador (F12) sem erros críticos da biblioteca A-Frame ou assets.
- [ ] Botão **Iniciar visita 3D** habilita e a cena é renderizada.
- [ ] Portão abre/fecha, interruptor liga/desliga e carro destaca.
- [ ] Ferramenta e pneu retornam ao ponto original.
- [ ] Menu **Ir** e marcadores azuis teleportam para as cinco estações.
- [ ] Fichas de elevador e extintor aparecem.
- [ ] **Modo avaliação** registra tarefas e permite exportar JSON.
- [ ] FPS, draw calls e triângulos são apresentados.
- [ ] Áudio, se permitido, reproduz mediante gesto do usuário.
- [ ] Teste básico no celular concluído e registrado.
- [ ] Teste em HMD WebXR registrado quando houver equipamento compatível.

## Problemas frequentes

- **`fatal: not a git repository`**: confirme que abriu a pasta raiz contendo `.git` e não uma pasta acima/abaixo.
- **`remote origin already exists`**: use `git remote -v` e `git remote set-url origin ...` (não reinicialize com `git init` sem necessidade).
- **`rejected / non-fast-forward`**: em repositório novo, evite inicializar README remoto; se ocorreu, analise os históricos antes de integrar, não use `git push --force` indiscriminadamente.
- **Pages 404**: confira `index.html` na raiz, `main` + `/(root)` e progresso do deploy.
- **Cena em branco**: verifique console (F12), acesso à CDN `aframe.io` e erros de WebGL. O A-Frame é carregado pela internet.
- **XR indisponível**: exige dispositivo/navegador compatível; HTTPS é necessário, mas não suficiente.

Referências: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site e https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github
