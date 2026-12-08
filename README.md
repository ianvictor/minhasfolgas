# Minhas Folgas

Gera os dias de folga de uma escala alternada (semana A / semana B) e coloca no Google Agenda, com lembrete opcional na véspera.

Turmas prontas:

| Turma | Semana A | Semana B |
|---|---|---|
| 1 | Quarta e Domingo | Terça e Sábado |
| 2 | Sexta e Domingo | Quinta e Sábado |

Para adicionar uma turma, edite `TURMAS` em `apps-script/Index.html` e os botões `data-p` em `index.html`.

## Duas versões

### 1. Página com arquivo .ics (`index.html`)
Publicada no GitHub Pages direto da branch `main` (Settings › Pages › Deploy from a branch › main / root), atualizada a cada push. Link: https://ianvictor.github.io/minhasfolgas/ A pessoa gera e baixa `folgas.ics` e importa no Google Agenda. O lembrete da véspera precisa ser configurado na própria agenda (o Google ignora lembretes de arquivos importados).

### 2. Um botão que cria a agenda direto (`apps-script/`)
App da Web do Google Apps Script. Cria a agenda "Folgas" na conta de quem acessa, com séries a cada 2 semanas e lembrete na véspera.

Link publicado: https://script.google.com/macros/s/AKfycbyp9048kIVu4Ilc00ctgCnx2XrjY50LKnuJ9EOe9WDfeyRDHiAMkkUK16a--nCIc76H0A/exec (conta Gmail pessoal; contas do Workspace da empresa bloqueiam acesso de Gmail externo).

**Primeira publicação (manual, uma vez):**
1. script.google.com › Novo projeto, nome "Minhas Folgas".
2. Cole `Code.gs`, crie o HTML `Index` e cole `Index.html`.
3. Configurações do projeto › mostrar `appsscript.json` › cole o conteúdo do arquivo.
4. Implantar › Nova implantação › App da Web
   - Executar como: **Usuário que acessa o app**
   - Quem pode acessar: **Qualquer pessoa com Conta do Google**
5. Copie o link e teste.

**Deploy automático pelo GitHub (opcional):**
1. No seu computador: `npm i -g @google/clasp@2.4.2 && clasp login` e ative a API em https://script.google.com/home/usersettings.
2. Em Settings › Secrets and variables › Actions do repositório, crie:
   - `CLASPRC_JSON`: conteúdo de `~/.clasprc.json`
   - `SCRIPT_ID`: ID do projeto (Configurações do projeto › ID do script)
   - `DEPLOYMENT_ID`: ID da implantação do App da Web (Implantar › Gerenciar implantações)
   - Variável `APPS_SCRIPT_ENABLED` = `true`
3. A cada push em `apps-script/`, o código é enviado e o mesmo link é atualizado.
