# Treinadores do Pip: contexto do projeto

Jornada lúdica de literacia em inteligência artificial para crianças dos 7 aos 9 anos que já leem e sabem matemática básica. Mostra como a IA funciona, os seus prós e contras e os cuidados a ter. Dono do projeto: Gustavo Pilatti (gpilatti).

## Links

| O quê | Onde |
| --- | --- |
| Repositório | https://github.com/gpilatti/AI_literacy |
| Site publicado (GitHub Pages, branch `main`, raiz) | https://gpilatti.github.io/AI_literacy/ |
| Proposta pedagógica completa (Claude Doc, privado) | https://claude.ai/code/artifact/058109bc-5587-4422-b4ca-f6841953269c |
| Protótipo original (Claude Artifact, privado, pode estar desatualizado) | https://claude.ai/artifact/7T8XTCpNYQQk3vUzxFAdpg |

O site publicado é a fonte da verdade. Os links do claude.ai só abrem com a conta do Gustavo.

## Estado atual (dezembro de 2026)

- Pronto: entrada sem dados pessoais, mapa das 7 paragens, paragens 1 a 4 completas, painel do professor, área dos pais, duas vozes (Narrador e Pip).
- Por fazer: paragens 5 a 7 (aparecem como "Em construção" no mapa). A constante `READY` diz quantas paragens estão prontas; cada uma abre quando a anterior tem pelo menos uma estrela.
- Publicado no GitHub Pages; cada push para `main` volta a publicar.

## Como o site está construído

- Um único ficheiro `index.html` com HTML, CSS e JavaScript simples, sem framework nem build. Fontes Fredoka e Atkinson Hyperlegible alojadas em `fonts/` (SIL OFL 1.1), para não haver pedidos a terceiros.
- Navegação por ecrãs num objeto de estado `S` e uma função `render()`; ações por `data-act` com um único listener de cliques.
- Progresso no `localStorage`: `pip-jornada-v2` (perfis da criança) e `pip-professor-v1` (turmas do professor). `pip-jornada-v1` é migrado.
- Perfil: animal (8) e cor (8) formam o nome de explorador, por exemplo "Raposa Azul". Nunca se escreve o nome real.
- Código do explorador: 9 caracteres em base 32 sem I, O, 0 e 1 (`K7PM-3QAZX`). Os 4 primeiros são um id aleatório de 20 bits; seguem o animal (6 bits), as estrelas das 7 paragens (2 bits cada) e um controlo de 5 bits. Funções `encodeCode` e `decodeCode`. O código muda quando a criança ganha estrelas; os 4 primeiros caracteres não mudam.
- Painel do professor: turmas, alunos juntos pelo código, nome ou número da turma guardado só no aparelho do professor, atualização colando códigos novos (um por linha).
- Estrelas por paragem: 1 por terminar, +1 por poucos erros, +1 por acertar nas três perguntas. 1 estrela aparece como "Rever" no painel.
- Vozes: `speechSynthesis` do navegador. Narrador com tom grave e lento, Pip agudo e rápido; se houver duas vozes pt-PT, cada um usa uma.
- Paragem 2: o "modelo" do Pip está em `train` e `predict` (entre `/* ---------- paragem 2: o modelo` e `/* fim do modelo */`). Para cada característica conta quantos exemplos separa bem e escolhe a melhor; em empate, a primeira pela ordem cor, olhos, antenas, dentes. Os conjuntos de monstros (`D1`, `D2`, `D3`, `BOSS`) foram escolhidos para ensinar uma coisa cada; não os mudes sem correr os testes.
- Paragem 3: usa o mesmo `train` e `predict` com animais (`ani`; pistas cor, orelhas em triângulo, quatro patas, cauda comprida). O álbum `A3` só tem gatos laranja, por isso cor e orelhas empatam e ganha a cor; a portinhola deixa gatos cinzentos à porta (3 em 6 em `T3`). Só exemplos diferentes (`R3`) mudam a regra para as orelhas. Chefe: Novelo, o Gato Chefe (`BOSS3`, `BOSST3`). O motor das paragens 2 e 3 é comum (`CFG`, `start2`, `vMon`).
- Paragem 4: o Pip conta, no livro de 8 frases (`BOOK`), que palavra vem a seguir a cada palavra (`BI`) e escolhe a mais frequente (`nextW`; em empate, a primeira que apareceu). Daí sai «O peixe vive na lua.». Chefe: o Papagaio Tagarela (`TAG`). É uma simplificação honesta, explicada nas notas para pais.
- Testes: `node tests/codigo.test.js` (sem dependências). Fixa códigos já distribuídos e confirma o que cada conjunto de monstros, de animais e o livro da paragem 4 ensinam.
- Fio narrativo: a criança treina o Pip (paragens 1 a 4), percebe os limites dele (5 e 6) e decide o que ele pode fazer (7). Cada paragem dá um carimbo na caderneta (N de 7); o último desafio de cada paragem é um "chefe" (paragem 2: Rocão, o Monstro Chefe; paragem 3: Novelo, o Gato Chefe; paragem 4: o Papagaio Tagarela).
- Áreas de adultos protegidas por uma conta simples (8 × 7 = 56). Não é segurança, é só para afastar as crianças.

## Decisões tomadas e porquê

1. **Sem servidor e sem dados pessoais.** Em Portugal, o consentimento de menores para serviços da sociedade da informação só vale a partir dos 13 anos (Lei n.º 58/2019, art. 16.º). Um identificador ligado ao progresso de uma criança é dado pessoal, mesmo pseudónimo. Por isso tudo fica no aparelho. Não propor contas, analytics, cookies de terceiros nem CDNs externos sem decisão explícita do Gustavo.
2. **O site é o produto principal.** A criança faz a jornada sozinha em casa; professores e pais acompanham. As fichas em papel ficam como complemento opcional para a sala.
3. **O Pip é afetuoso, o Narrador diz a verdade.** O Pip encoraja, celebra e nunca culpa a criança. Quem explica os conceitos, e lembra que o Pip não pensa nem sente, é o Narrador. Assim evita-se a antropomorfização sem tornar o Pip frio.
4. **Nenhuma IA real no site.** Todas as atividades simulam o mecanismo de forma transparente. Um chatbot real fica, no máximo, como extra opcional para os 9 anos, com um adulto.
5. **Enviesamento começa em objetos e animais.** O salto para pessoas é feito com cuidado, com cenário guiado e nota para os pais.
6. **O Pip não diz que pensa, sente, quer ou sabe.** Encoraja com ações ("Vamos a isso!", "Boa escolha!"), nunca com estados mentais.
7. **Paragem 2 separa por comida, não por carácter.** "Come fruta / Come pedras" em vez de "Simpático / Rabugento", para não ensinar a julgar pelo aspeto antes da paragem 3.

## As sete paragens

| # | Paragem | Ideia-chave | Atividade no ecrã (proposta) | Estado |
| --- | --- | --- | --- | --- |
| 1 | O robô que só obedece | O computador faz exatamente o que lhe dizem | Programar o Pip com setas numa grelha 6x6: 4 desafios (um de caça ao erro) e 3 perguntas | Feita |
| 2 | Ensinar com exemplos | A IA descobre regras a partir de exemplos | Tocar no monstro e no cesto "Come fruta" ou "Come pedras"; o Pip conta os exemplos e mostra a tabela; armadilha dos poucos exemplos; chefe Rocão com regra secreta | Feita |
| 3 | O Pip só viu gatos laranja | Exemplos maus ou poucos dão IA má e injusta | Pôr fotografias no álbum (só gatos laranja); a portinhola deixa os gatos cinzentos à porta; juntar exemplos diferentes até 6 em 6; chefe Novelo; ecrã guiado sobre pessoas | Feita |
| 4 | A máquina de adivinhar palavras | Um chatbot escolhe palavras prováveis; soar bem não é ser verdade | Livro de 8 frases e barras da palavra seguinte; adivinhar a palavra do Pip; «O peixe vive na lua» e "Isto é verdade?"; chefe Papagaio Tagarela | Feita |
| 5 | Real ou inventado? | A IA cria imagens e textos que parecem reais | 10 rondas "real ou IA" só com animais, objetos e paisagens, nunca pessoas; 3 perguntas antes de acreditar | Por fazer |
| 6 | Os meus dados são meus | Há informação que nunca se dá a uma máquina | Conversa simulada com o chatbot de um jogo que pede a morada e uma fotografia; semáforo da informação | Por fazer |
| 7 | Conselho dos Guardiões | A IA ajuda e erra; quem decide somos nós | Cenários com balança de prós e contras e voto "sim / sim com um adulto / não"; diploma de Guardião da IA | Por fazer |

Cada paragem segue o mesmo molde da paragem 1: abertura (Narrador + Pip), 3 a 4 desafios com resposta imediata, 3 perguntas, carimbo e estrelas, "pergunta para o jantar", notas para pais e professores. Duração alvo: 15 a 20 minutos.

## Pendentes e decisões em aberto

- **Sincronização automática do painel do professor.** Hoje é manual. Ser automático exige um servidor que guarde só código aleatório, turma e estrelas; continua a ser dado pessoal pseudónimo, com a escola como responsável pelo tratamento. Decisão do Gustavo antes de avançar.
- **Voz gravada em português europeu.** A voz do sistema nalguns aparelhos só tem português do Brasil.
- **Alinhamento curricular** com as Aprendizagens Essenciais de TIC do 1.º ciclo e o quadro de competências em IA da UNESCO para alunos. Ainda não verificado nas fontes.
- **Avaliação:** ficha de 5 afirmações no início e no fim, respondidas com carinhas.
- **Teste com crianças reais** antes de produzir todas as paragens.
- **Domínio próprio** (opcional), configurado em Settings > Pages.

## Papéis que devem atuar em cada resposta

Os agentes estão definidos em `.claude/agents/`. Antes de dar uma alteração por terminada, passa-a pelos papéis que se aplicam e corrige o que apontarem.

| Papel | Quando entra | O que verifica |
| --- | --- | --- |
| `pedagogo-infantil` | Qualquer conteúdo, atividade ou texto para crianças | Adequação aos 7 a 9 anos, carga de leitura, uma ideia por ecrã, feedback que encoraja, conceito de IA correto e sem antropomorfizar |
| `revisor-pt-pt` | Qualquer texto visível no site, no README ou em mensagens ao Gustavo | Português europeu (não do Brasil), sem travessões, frases curtas, tom natural |
| `guardiao-privacidade` | Qualquer alteração que guarde, envie ou carregue algo | Nenhum dado pessoal, nenhum pedido a terceiros, RGPD, Lei 58/2019, EU AI Act quando aplicável |
| `qa-acessibilidade` | Qualquer alteração ao `index.html` | Teste no navegador (telemóvel e desktop, claro e escuro), erros na consola, acessibilidade, compatibilidade de códigos antigos |

Para uma tarefa grande (uma paragem nova), o ciclo é: desenho com o `pedagogo-infantil`, implementação, depois `revisor-pt-pt`, `guardiao-privacidade` e `qa-acessibilidade` em paralelo, e por fim um resumo ao Gustavo.

## Regras de trabalho

- **Língua:** todo o texto em português europeu. Nunca usar travessões (carácter U+2014) em textos nem em ficheiros. Código, nomes de funções e mensagens de commit podem ficar como estão.
- **Gustavo:** é especialista em dados, IA e governança (EU AI Act, BCBS 239, RGPD). Começar pela resposta, ser direto, não explicar o básico, dizer-lhe quando há um risco ou quando acha que ele está errado. Para factos atuais (leis, produtos, preços), pesquisar e citar fontes.
- **Compatibilidade:** não mudar o formato do código do explorador nem as chaves do `localStorage` sem migração; há crianças e professores com códigos antigos.
- **Sem dependências:** manter o site como ficheiros estáticos, sem build, sem CDNs externos. Se precisar de uma biblioteca, alojá-la no repositório.
- **Estilo do código:** seguir o padrão existente (funções `vNome()` que devolvem HTML, ações por `data-act`, tokens de cor em `:root` com tema escuro).
- **Testar antes de publicar:** `node tests/codigo.test.js`; servir a pasta (`npx http-server -p 8765`) e percorrer com Playwright o caminho da criança (criar perfil, fazer a paragem, ver o código) e do professor (juntar o aluno pelo código). Zero erros na consola e zero pedidos fora do próprio site.
- **Publicar:** push para `main` volta a publicar no GitHub Pages em poucos minutos. Para alterações grandes, preferir uma branch e um pull request para o Gustavo rever.
