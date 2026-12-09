# Primeiro Extrato

Simulador de carreira financeira para quem tem 16 anos ou mais. O jogador recebe uma renda mensal, toma 1 decisão por mês e escolhe o destino do saldo, até comprar o objetivo que definiu no início. O foco do projeto é ensinar educação financeira, e a parte técnica foi mantida no mínimo necessário.

## Como executar

Abra o arquivo `index.html` em qualquer navegador. Não há instalação, servidor nem cadastro.

A internet é usada apenas para carregar as fontes dos títulos. Sem conexão, o jogo funciona com uma fonte padrão.

O progresso fica salvo no próprio navegador (localStorage). Limpar os dados do navegador apaga a carreira e o histórico de níveis vencidos.

## Como se joga

1. Escolha um nome, uma proposta de renda, um objetivo, um nível de dificuldade e um modo de jogo.
2. No início de cada mês, a renda entra e as contas fixas e parcelas saem.
3. Uma carta apresenta uma situação, o conceito envolvido e 3 opções. As chances de cada opção não são exibidas.
4. O resultado mostra o que mudou em cada saldo e o que a situação ensina.
5. No fim do mês, o jogador decide se separa dinheiro para lazer e para onde vai o restante (conta, reserva, ações ou metade em cada).
6. O fechamento exibe o extrato do mês e os saldos finais.

O jogador vence ao comprar o objetivo e perde se a conta fechar 3 meses seguidos no vermelho. Para comprar, o que ele tem com saque imediato precisa cobrir o preço e também as dívidas em aberto (parcelas e cobranças). Se o objetivo não for alcançado em 8 anos de jogo, a carreira termina por prazo.

### Níveis de dificuldade

| Nível | Cartas | Inflação do objetivo | Bem-estar | Imprevistos pequenos no fechamento |
|---|---|---|---|---|
| Fácil | Básicas (orçamento, reserva, golpes, investimentos, Pix, apostas, holerite) | Cerca de 3% ao ano | Cai 8 por mês | Não há |
| Normal | Básicas, mais crédito, cartão, seguro e 13º | Cerca de 4,5% ao ano | Cai 10 por mês | 12% de chance por mês |
| Difícil | Todas, inclusive previdência, aval e criptoativos | Cerca de 6% ao ano | Cai 12 por mês | 30% de chance por mês |

Os níveis vencidos ficam marcados na tela inicial. Ao vencer, o relatório oferece a próxima carreira, com nível e objetivo acima do anterior.

### Modo avançado

- Cinco empresas fictícias (energia, banco, agronegócio, varejo e tecnologia), cada uma com oscilação, dividendos e reação à Selic diferentes. O jogador escolhe quais recebem a parte das ações e pode vender cada uma separadamente.
- A Selic muda nas reuniões do Copom (8 por ano) e afeta a reserva, o CDB e o preço das ações.
- O extrato mostra o rendimento bruto da reserva e o imposto pela tabela regressiva, conforme o prazo médio do dinheiro aplicado. O CDB paga 110% do CDI e desconta 17,5% de IR sobre o ganho no vencimento.

## Elementos de ensino

- **Conceito da rodada.** Cada carta traz a definição do conceito principal e, na primeira aparição, um exemplo numérico.
- **Botões de informação.** Os demais termos da carta podem ser abertos antes da escolha.
- **Manual.** Fica abaixo da ficha do personagem e reúne apenas os termos que já apareceram.
- **Saúde financeira.** Nota de 30 a 99, com o cálculo aberto por componente (reserva, investimentos, bem-estar, conhecimento, objetivo, dívida e parcelas). Os patamares são Promessa, Titular, Destaque, Craque e Lenda.
- **Patrimônio líquido.** Dívidas assumidas, como empréstimo e parcelamento, entram na hora como valor negativo. Quem pega R$ 2.000 emprestados para pagar R$ 2.640 vê o patrimônio cair R$ 640 no mesmo mês.
- **Relatório final.** Lista cada decisão que fugiu do recomendado, o que era indicado e o motivo. Mostra também como as contas fixas evoluíram.

Os 6 primeiros meses seguem ordem fixa (orçamento, inflação, imprevisto, golpe, liquidez e ações). Depois, as cartas são sorteadas entre as liberadas pelo nível.

## Estrutura do código

O arquivo único está dividido em 3 partes, indicadas por comentários.

| Parte | Conteúdo |
|---|---|
| 1. Conteúdo | Glossário (`GLOSS`), propostas de renda (`PERFIS`), objetivos (`OBJ`), patamares (`NIVEIS`), parâmetros (`REF`), níveis (`DIFS`), imprevistos (`IMPREV`), empresas (`EMP`) e cartas (`CARTAS`) |
| 2. Motor | Regras do jogo, sem dependência da tela (`novo`, `puxar`, `decidir`, `fecharMes`, `proximo`, `comprar`, `score`, `migrar`, `valido`) |
| 3. Interface | Funções que desenham o estado e enviam ações ao motor |

Não há backend, banco de dados nem autenticação. Como o jogo é individual e por turnos, tudo roda no navegador, o que também evita a coleta de dados pessoais.

## Como testar

```
node testes/simular.js        # 300 partidas por combinação de nível, modo e estratégia
node testes/simular.js 50     # versão rápida
```

O teste confere o conteúdo das cartas, simula carreiras com 3 estratégias (seguir o gabarito, escolher ao acaso e escolher sempre fora do gabarito), verifica que nenhuma tela mostra `undefined` ou `NaN`, que nenhum saldo fica inválido e que saves antigos são convertidos. Sai com erro se algo falhar.

## Como alterar o conteúdo

**Parâmetros gerais.** Em `REF`, `cheque` é o juro mensal da conta negativa, `reserva` e `cdb` são os rendimentos mensais líquidos do modo padrão, `max` é o número de meses seguidos no vermelho que encerra o jogo, `selic` é a taxa inicial do modo avançado e `prazo` é a duração máxima da carreira em meses.

**Níveis.** Em `DIFS`, cada nível define o nível máximo das cartas (`nv`), a faixa da inflação mensal (`inf`), a queda mensal do bem-estar (`bem`) e a chance de imprevisto pequeno (`imp`).

**Rendas e objetivos.** Edite as listas `PERFIS` e `OBJ`.

**Glossário.** Cada termo de `GLOSS` tem título (`t`), definição (`d`) e exemplo (`e`).

**Cartas.** Cada carta de `CARTAS` tem os campos abaixo.

| Campo | Função |
|---|---|
| `nv` | Nível mínimo em que a carta aparece (1, 2 ou 3) |
| `tag`, `t`, `x` | Rótulo, título e narrativa |
| `termo` | Conceito principal, que deve existir em `GLOSS` |
| `mais` | Outros termos exibidos como botões de informação. Pode ser uma função |
| `av` | Termos extras exibidos só no modo avançado |
| `li` | Texto de "O que isso ensina" |
| `m` | Índices das opções recomendadas, usados no relatório final. Pode ser uma função, quando a melhor escolha depende da situação do jogador |
| `ops` | Opções, cada uma com rótulo (`r`, texto ou função), chance de dar certo de 0 a 100 (`p`) e os efeitos `ok` e `bad` |
| `cond`, `once`, `pre` | Condição para a carta aparecer, uso único e preparação antes de exibir |

A ordem dos primeiros meses está em `FIXAS`. Depois de mudar cartas, rode `node testes/simular.js`.

## Dados de referência

Regras reais adotadas, com base em outubro de 2026.

- Selic em torno de 14% ao ano.
- Cheque especial com teto de 8% ao mês.
- Imposto de renda regressivo na renda fixa, de 22,5% até 180 dias a 15% acima de 720 dias.
- Lucro com ações isento para vendas de até R$ 20 mil no mês e tributado em 15% acima disso.
- FGC com cobertura de até R$ 250 mil por CPF e por instituição.
- Multa por atraso limitada a 2% em contas de consumo e financiamentos.
- FGTS de 8% do salário (2% para jovem aprendiz), depositado pelo empregador.
- 13º salário para quem tem carteira assinada, em 2 parcelas. Estagiário não recebe.
- Apostas proibidas para menores de 18 anos. Sites autorizados usam o domínio bet.br e não podem dar bônus de cadastro.
- MED, o mecanismo de devolução do Pix em caso de golpe.

Esses valores mudam com o tempo e devem ser conferidos antes de qualquer uso em sala de aula ou divulgação.

## Simplificações

- No modo padrão, a reserva rende uma taxa líquida fixa de cerca de 0,85% ao mês, e o CDB, de cerca de 0,96%. A Selic não varia.
- No modo avançado, o IR da reserva é mostrado mês a mês, pelo prazo médio do dinheiro aplicado. Na vida real, ele só é cobrado no resgate.
- Dividendos são pagos todo mês. Na vida real, as empresas pagam em datas espaçadas.
- No modo padrão, as ações são um único saldo, com variação mensal sorteada.
- A inflação é sorteada conforme o nível e atinge apenas o preço do objetivo.
- Rendas, contas fixas, preços, empresas e chances das cartas são estimativas ou ficções, não dados oficiais.
- A cobrança do cartão no rotativo e as contas atrasadas são lançadas inteiras no mês seguinte. Parcelas são cobradas no início de cada mês.
- O IOF não aparece, porque cada rodada dura 1 mês.

## Limitações conhecidas

- O motor e os cliques da interface foram testados de forma automática. A aparência ainda não passou por teste sistemático em navegadores e celulares.
- O gabarito das opções recomendadas (campo `m`) foi definido na criação das cartas e merece revisão pedagógica.

## Próximos passos sugeridos

- Testes com o público-alvo para calibrar dificuldade e linguagem.
- Mais cartas de impostos (declaração de IR, MEI) e de consumo consciente.
- Gráfico da evolução do patrimônio no relatório final.

## Aviso

Jogo educativo. As situações e empresas são fictícias e nada aqui constitui recomendação de investimento.
