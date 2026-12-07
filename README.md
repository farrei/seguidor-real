# Seguidor Real

Descubra quem são seus seguidores de verdade: **engajados, reais, fantasmas e fora do nicho**.

Feito para pequenos criadores no Instagram que olham o número total de seguidores e não sabem quantos deles realmente acompanham o trabalho.

## O que é diferente

A maioria dos apps de “análise de seguidores” promete sincronização ao vivo com o Instagram. Este não promete — porque isso não existe pela API oficial.

O Seguidor Real é honesto sobre isso: ele trabalha com os dados que **você** traz (demonstração, CSV ou lista colada) e classifica cada seguidor com **regras abertas**, mostrando o motivo de cada classificação. Nada de caixa-preta.

## Como usar

### 1. Demonstração

Abra o `index.html` e explore a auditoria de exemplo: 28 seguidores fictícios, com painel, filtros, busca e ordenação por nota.

### 2. Enviar um CSV

Na seção “Usar meus próprios dados”, envie um arquivo CSV com este cabeçalho:

```csv
username,name,country,language,posts,followers,following,lastPostDays,likesAvg,commentsAvg,hasPic,isVerified
```

- `hasPic` e `isVerified` aceitam `true` ou `false`.
- `lastPostDays` é o número de dias desde o último post. Use `999` quando não houver post registrado.
- `language` usa códigos como `pt`, `ru`, `it`, `en`.
- Veja o formato completo em [`sample-followers.csv`](sample-followers.csv).

Linhas com username vazio ou com número de colunas diferente do cabeçalho são ignoradas, e o app mostra o erro em português.

### 3. Colar usernames

Cole um username por linha, com ou sem `@`. É o jeito mais rápido para uma lista curta, mas a classificação fica **provisória**: sem dados de posts nem de engajamento, o app não consegue afirmar se a conta é fantasma ou engajada.

### 4. Exportar

O botão **“Exportar auditoria em CSV”** baixa um arquivo com todos os seguidores, a categoria e a nota de cada um. O botão **“Voltar à demonstração”** apaga seus dados e restaura os 28 de exemplo.

## Como conseguir sua lista de seguidores

No Instagram, vá em **Configurações → Central de Contas → Suas informações e permissões → Baixar suas informações** e solicite o download dos seus dados. O arquivo traz sua lista de seguidores; a partir dela você monta o CSV no formato acima.

O app não faz esse download por você e não pede sua senha do Instagram. Nunca digite sua senha em um site que prometa “ver quem deixou de te seguir” — esses serviços costumam ser golpe ou violam os termos do Instagram.

## Como funciona a classificação

As regras são aplicadas sempre nesta ordem — a ordem importa:

1. **👻 Fantasma** — 0 posts, *ou* último post há mais de 180 dias com média de menos de 5 curtidas e nenhum comentário.
2. **🌍 Fora do nicho** — país diferente do Brasil *e* idioma diferente de português.
3. **🔥 Engajado** — postou há no máximo 30 dias, com média de 3 ou mais comentários e 20 ou mais curtidas por post.
4. **✅ Real** — todo o resto: conta ativa, com foto e posts, mas sem os sinais acima.

A **nota de 0 a 100** começa em 100 e perde pontos por inatividade, falta de foto e baixo engajamento; ganha um pequeno bônus por comentários frequentes. A **taxa real** é `(reais + engajados) ÷ total de seguidores analisados`.

Exemplo com a demonstração (28 seguidores): 6 engajados, 10 reais, 6 fantasmas e 6 fora do nicho — taxa real de 57%.

## Limitações — leia antes de confiar no resultado

- **Sem sincronização ao vivo:** o app não se conecta ao Instagram e não puxa seguidores automaticamente. A API do Instagram não permite listar os seguidores de outra conta nem exportar seguidores em massa.
- **Classificação heurística:** as regras são um palpite transparente, não uma verdade oficial. Uma conta real pode parecer fantasma se ficou meses sem postar, e uma conta fora do nicho pode ser uma pessoa real que só fala outro idioma.
- **Dados de demonstração:** os 28 seguidores iniciais são fictícios e servem só para mostrar como o app funciona. O padrão foi inspirado no perfil real @faelferrei (4.372 seguidores em 05/12/2026, 65,4% no Brasil, 23,5% na Rússia, 4,2% na Itália, 86,8% em português), mas a amostra não reproduz as porcentagens exatas.
- **Privacidade:** os dados enviados ficam no seu navegador (localStorage). Nada é enviado para nenhum servidor — porque não há servidor.
- **Não use para expor pessoas:** a auditoria é para você entender sua própria audiência, não para publicar listas de “fantasmas” ou acusar ninguém.

## Como rodar localmente

Não precisa instalar nada. Não há back-end, etapa de build nem dependências externas.

Opção 1 — abrir o arquivo direto:

```bash
# na pasta do projeto, abra index.html no navegador
open index.html
```

Opção 2 — servidor local (recomendado, porque o botão “Carregar CSV de exemplo” usa `fetch` e alguns navegadores bloqueiam `fetch` em arquivos locais):

```bash
python3 -m http.server 8000
# depois abra http://localhost:8000 no navegador
```

## Arquivos

- `index.html` — a página do app (pt-BR, mobile-first).
- `styles.css` — estilos, com suporte a tema claro e escuro.
- `app.js` — toda a lógica: dados de demonstração, classificação, filtros, busca, CSV, colagem, exportação e persistência local. Sem dependências externas.
- `sample-followers.csv` — os 28 seguidores da demonstração em CSV.
- `README.md` — este arquivo.

## Roadmap

- Importar direto o arquivo JSON do download de dados do Instagram.
- Comparar duas auditorias no tempo (quem virou fantasma, quem começou a engajar).
- Sugerir ações por categoria (ex.: o que postar para reativar os reais).
- Versão em inglês.

## Licença

MIT. Use, modifique e compartilhe à vontade.
