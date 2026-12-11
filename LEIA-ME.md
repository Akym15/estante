# Minha estante — como colocar no ar

São dois passos de uma vez só: (1) publicar os arquivos num endereço seu e (2) criar a chave do Google que deixa o app ler o seu Drive pessoal. Leva uns 20 minutos.

## 1. Publicar no GitHub Pages (grátis)

1. Crie uma conta em https://github.com (pode ser com o e-mail pessoal).
2. Clique em **New repository**, dê o nome `estante`, deixe **Public** e crie.
3. Na página do repositório, clique em **Add file → Upload files** e arraste **todos os arquivos desta pasta** (index.html, app.js, sw.js, manifest.webmanifest, os ícones e as imagens). Clique em **Commit changes**.
4. Vá em **Settings → Pages**. Em *Branch*, escolha `main` e a pasta `/ (root)` e salve.
5. Em 1 ou 2 minutos o app fica em `https://SEU-USUARIO.github.io/estante/`.

O repositório público contém só o código do app. Seus PDFs, progresso e notas ficam no seu Drive e no aparelho, nunca no GitHub.

## 2. Criar o Client ID do Google (na conta PESSOAL, onde estão os PDFs)

1. Abra https://console.cloud.google.com logado na conta pessoal e crie um projeto chamado **Minha estante**.
2. Menu **APIs e serviços → Biblioteca**: procure **Google Drive API** e clique em **Ativar**.
3. Menu **Google Auth Platform** (ou *Tela de consentimento OAuth*): tipo **Externo**, nome do app "Minha estante", seu e-mail de suporte. Em **Público / Usuários de teste**, adicione o seu próprio e-mail pessoal. Deixe o app em **modo de teste** (não precisa publicar).
4. Em **Clientes / Credenciais → Criar credenciais → ID do cliente OAuth**:
   - Tipo: **Aplicativo da Web**
   - **Origens JavaScript autorizadas**: `https://SEU-USUARIO.github.io` (sem `/estante` no final)
5. Copie o **ID do cliente** (termina em `.apps.googleusercontent.com`).

## 3. Primeiro uso

1. Abra o app → **Configurações** → cole o Client ID → **Salvar e conectar**.
2. O Google vai avisar que "o app não foi verificado". É o seu próprio app: clique em **Avançado → Acessar Minha estante** e autorize.
3. Clique em **Escolher pasta** e selecione a pasta da biblioteca. O app lê tudo e busca capas e dados.

Organização das pastas que o app entende:

```
Biblioteca/
  Mangás/
    One Piece/    Vol 01.pdf, Vol 02.pdf…
    Claymore/     …
  HQs/
    Watchmen/     #01.pdf, #02.pdf…
  Livros/
    Duna.pdf
```

Cada pasta de série vira uma obra; o número do volume é lido do nome do arquivo. Um PDF solto vira uma obra de um volume. Uma pasta `Webtoons/` abre direto no modo faixa longa.

4. Em **Configurações → Dados**, use **Apagar dados de exemplo** para limpar as leituras de demonstração.

## Instalar no tablet e no celular

Abra o endereço no **Chrome** → menu ⋮ → **Instalar app** (ou *Adicionar à tela inicial*). Ele abre em tela cheia, como um aplicativo.

## Como atualizar o app depois (sem refazer nada no Google)

A configuração do Google é feita **uma vez só**. Quando eu te mandar uma versão nova:

1. Abra o repositório `estante` no GitHub → **Add file → Upload files**.
2. Arraste os arquivos novos (normalmente `app.js` e `index.html`) e clique em **Commit changes**. O GitHub substitui os antigos.
3. Espere 1 ou 2 minutos e abra o app. Ele já carrega a versão nova. Seus dados, downloads e configurações continuam.

Se você conectar o GitHub ao Claude, eu mesmo publico as atualizações e você não precisa fazer esses passos.

## Configurações (canto de baixo da barra lateral)

- **Geral:** tema claro, escuro ou automático, e de onde vem a capa por padrão (primeira página do PDF ou sites).
- **Leitura:** modo padrão para mangá, HQ, webtoon e livro; escala; cor de fundo; zonas de toque; página dupla; cortar bordas; brilho e filtros; manter a tela ligada; baixar o próximo volume sozinho.
- **Capas e obras:** para cada obra, o tipo (mangá, HQ, webtoon, livro), o modo de leitura e a origem da capa.
- **Drive e dados:** Client ID, pasta da biblioteca, downloads e backup.

## No leitor

- Toque no **centro** da tela para abrir o menu (volume anterior/próximo, barra de páginas, modo de leitura, escala, cortar bordas e ajustes).
- Toque nas **laterais** ou deslize para virar a página. **Toque duplo** dá zoom.
- No fim do volume aparece a tela de transição com o próximo volume.

## Bom saber

- **Login:** o Google entrega um acesso que dura cerca de 1 hora. O volume aberto não cai. Quando o acesso expira, o app renova sozinho no próximo toque que precisar do Drive (abrir ou baixar outro volume).
- **Offline:** volumes baixados ficam no armazenamento do aparelho e abrem sem internet. Cada aparelho tem os seus downloads.
- **Sincronização:** progresso, notas, lista para ler, histórico e capas personalizadas vão para uma pasta oculta do app no seu Drive e aparecem em todos os aparelhos depois de conectar.
- **Dados das obras:** mangás vêm do AniList (capa, autor, gênero, volumes publicados, cor da lombada); livros e HQs do Google Books e da Open Library. O número de páginas de mangás e HQs é contado no próprio PDF na primeira vez que você abre cada volume.
- **Backup:** Configurações → Exportar backup gera um arquivo .json com tudo.
