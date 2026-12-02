# Talento Futebol — instruções para o Claude

Site do futebol semanal (Fut 7, Azul × Vermelho) do Daniel, que é o Diretor. Fale sempre em português do Brasil e de forma simples: o dono não é programador.

## Como o site funciona
- Site estático (HTML, CSS e JavaScript puros, sem build). É publicado pelo GitHub Pages a cada push na branch `main`: https://talentofutebol.github.io
- Os dados ficam no Supabase (projeto `aegfenseilbwmqkoyiwv`): Postgres com RLS, login por e-mail e senha, Realtime e a Edge Function `cadastro` (cria a conta já confirmada).
- `index.html`: cabeçalho, metadados e prévia do link (`og.jpg`).
- `app.js`: telas e ações. `api.js`: acesso ao Supabase (`liveApi`) e o modo de demonstração (`demoApi`, com dados fictícios). `logic.js`: regras de pontuação, rankings e Hall. `mascot.js`: o mascote em SVG (fonte única do desenho). `mascote.svg`: retrato usado como ícone e logo. `app.css`: visual, em camadas (veja o comentário no topo; a ordem das regras importa).
- Demonstração sem conta: abra o site com `?demo`.

## Regras que não podem quebrar
- Não remover funções, não mudar regras de pontuação nem permissões sem o Daniel pedir, e nunca apagar dados reais.
- Pontuação (definida pelo Daniel em 02/12/2026, em `logic.js`): gol +0,5, assistência +1,0, MVP da partida +1,5, pênalti defendido (goleiro) +2,0. Vitória, empate, derrota, cartões, faltas e punições não contam pontos. Goleiro = vaga GOL da partida.
- Melhor goleiro (`gkIndex`): mínimo de 3 partidas no gol; índice 0–100 = 60% média de gols sofridos (menor é melhor) + 20% pênaltis defendidos + 20% votos de MVP recebidos, cada critério normalizado entre os goleiros do período. A página "Como pontua" (`#regras`) explica tudo isso.
- Goleiros: a estatística de defesas (`saves`) saiu da tela e foi trocada por pênaltis defendidos (`penalties_saved`); a coluna antiga continua no banco.
- Cargos: Diretor (só o Daniel), Co-Diretor (quase tudo, mas não mexe em cargos nem no Diretor) e Auxiliar (só adiciona jogadores e estatísticas; não edita nem apaga). As permissões valem no banco (RLS e triggers), não só na tela.
- Diretor e Co-Diretor podem colocar, trocar, confirmar e tirar a presença de qualquer jogador nas partidas agendadas.
- Modalidade por partida (`matches.modality`: futsal 5, fut7 7, fut11 11 por time; `MODES` em `logic.js` com siglas e posições no desenho). A Diretoria escolhe ao marcar e pode trocar enquanto agendada (`set_modality`: quem não couber vai para o banco do próprio time). O banco valida a vaga (`check_slot_range`).
- Bancos de reservas, um por time: `match_slots` com `team = 'banco'` e o lado em `played_for`. Quem confirma com o campo cheio entra no banco com menos gente (`join_bench`); ordem de chegada por `confirmed_at`. Vaga de titular liberada: sobe o primeiro reserva confirmado do banco daquele time (gatilho `promote_bench`). A Diretoria troca/substitui com `move_player` (quem sai senta no banco do próprio time). No resultado, reserva informa "Jogou pelo" e os gols contam para esse time.
- Sortear Times (Diretoria): `strength` e `drawTeams` em `logic.js`; só confirmados, um goleiro de ofício por lado, divisão por setor buscando forças parecidas e escolha aleatória entre as melhores combinações; aplicado de uma vez com `apply_lineup` (não mexe em confirmações; não confirmados vão para o banco). Barra de força estimada aparece embaixo do campo.
- Partidas podem ser em qualquer dia da semana: nada de "quarta-feira" fixo.
- Votação do craque (MVP): abre sozinha por 24 horas quando a partida é encerrada (tabela `mvp_votes`, voto secreto até a apuração). Um voto por usuário, sem votar em si mesmo, só em quem jogou. A apuração (`close_mvp_vote`) roda ao vencer o prazo ou quando a Diretoria encerra; vencedor único vira o craque da partida (`matches.mvp`); em empate ou sem votos vale a escolha da Diretoria. A Diretoria também pode abrir a votação de uma partida antiga (`reopen_mvp_vote`).

## Visual
- Preto, amarelo (#ffc61a) e branco. Abre no modo escuro; o modo claro é branco com preto e amarelo. Azul e vermelho só para identificar os times.
- O mascote (jogador gordinho de camisa 10) aparece no início, na entrada e no carregamento; o retrato `mascote.svg` é o ícone. Não usar fotos reais de pessoas.
- Respeitar `prefers-reduced-motion` e manter o texto com no mínimo 11px.

## Ao publicar mudanças
- Aumente o número `?v=N` nos imports de `app.js` e em `index.html` (força o navegador a baixar a versão nova).
- Teste com `?demo` no celular e no computador antes de dar push.
