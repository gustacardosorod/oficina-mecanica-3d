# Publicação e versionamento Git

## Repositório local

O projeto é entregue com `.git/` e histórico de commits reais produzidos na montagem desta Etapa 3. Faça a extração completa, incluindo arquivos ocultos.

```bash
git status
git log --oneline --graph --all
```

## Publicar em repositório remoto (passo externo não realizado)

1. Faça login no GitHub e crie um repositório **vazio**, sem README ou .gitignore gerados automaticamente.
2. No terminal, dentro da pasta do projeto, execute:

```bash
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
git branch -M main
git push -u origin main
```

Substitua os nomes por seus dados reais. O endereço acima é **apenas um exemplo**, não é um repositório criado.

## Abrir no navegador e publicar com HTTPS

O projeto é estático e pode ser publicado, por exemplo, no GitHub Pages. Configure **Settings > Pages** para implantar a branch `main` na pasta raiz `/` e espere a publicação da URL fornecida pelo serviço.

Para o carregamento local, use `python -m http.server 8000`. Para suporte WebXR em dispositivo móvel ou HMD, normalmente é necessário um **contexto seguro (HTTPS)**. Funcionalidades WebXR variam por navegador e hardware; não se deve prometer que todos os celulares oferecem a opção de entrar em RV.

## Limitações declaradas

- A-Frame é carregado da CDN oficial; requer acesso à internet durante a execução.
- O pacote contém áudio e texturas locais, e não utiliza glTF/GLB ou mídia 360º.
- Nenhum repositório remoto, domínio ou URL publicada foi criado automaticamente.
