# EXTENSION.MD · Extensão "Jogo da Vida" (Primeiro Extrato)

Especificação da extensão pedagógica inspirada no **Jogo da Vida** (*The Game of Life*), adaptada à realidade financeira brasileira para jovens de 16 anos ou mais. Preserva todas as decisões fixas do `AGENTS.md` (sem exibir chances, valores em reais nas opções, manual abaixo da ficha, relatório final de erros e linguagem simples em português do Brasil).

---

## 1. Trilha de Marcos ("Tabuleiro Compacto")

Uma faixa horizontal discreta no topo da coluna central mostra a evolução da carreira em **5 marcos**, dando senso de trajetória sem gerar rolagem vertical:

| # | Marco | Quando acende |
|---|---|---|
| 1 | `💵 Salário` | Mês 1 (início da carreira) |
| 2 | `🛡️ Reserva` | Reserva de emergência atinge ao menos 1 mês de contas fixas |
| 3 | `🎓 Formação` | Mês 7 (após a Encruzilhada de Formação) |
| 4 | `🏠 Moradia` | Mês 11 (após a Encruzilhada de Moradia) |
| 5 | `🏆 Meta` | Compra do objetivo (ou progresso `1/3`, `2/3`, `3/3` no modo Jornada) |

---

## 2. Encruzilhadas da Vida (Bifurcações Permanentes)

Em meses fixos da carreira, surgem cartas especiais (`marco: true`, cabeçalho dourado) que alteram de forma duradoura a renda, as despesas fixas ou o ritmo do bem-estar:

### Mês 7 · Formação e Carreira (`marco_estudo`)
- **Conceitos**: `custo_oport` (Custo de oportunidade), `mei`, `fixa`.
- **Opções**:
  - **Fazer curso técnico por 6 meses (R$ 150/mês)**: entra em 6 parcelas; ao concluir no 6º mês, a renda sobe **+20% permanentemente** (educação como investimento).
  - **Abrir MEI para serviços extras (DAS de R$ 80/mês)**: adiciona **+R$ 220/mês** de renda e **+R$ 80/mês** de contas fixas (DAS), habilitando a carta de organização do MEI.
  - **Seguir no emprego atual e focar na reserva**: sem custo adicional, preserva a sobra mensal.
- **Gabarito (`m`)**: `[0, 1, 2]` (todas são estratégias legítimas; a lição mostra o custo de oportunidade de cada caminho).

### Mês 11 · Moradia (`marco_moradia`)
- **Conceitos**: `aluguel` (Aluguel e caução), `fixa`, `orcamento`.
- **Opções**:
  - **Continuar com a família e ajudar com R$ 150/mês**: contas fixas +R$ 150/mês.
  - **Dividir apê com amigos (+R$ 320/mês e R$ 320 de caução)**: paga caução à vista, contas fixas +R$ 320/mês, Bem-estar +15 e queda mensal reduzida em 2 pontos.
  - **Alugar quitinete sozinho (+R$ 600/mês e R$ 600 de caução)**: paga caução à vista, contas fixas +R$ 600/mês, Bem-estar +20 e queda mensal reduzida em 3 pontos.
- **Gabarito (`m`)**: `[0, 1, 2]` se a sobra mensal for de pelo menos R$ 750; caso contrário `[0, 1]` (alugar sozinho compromete demais o orçamento).

### Mês 16 · Vida a Dois (`marco_vida2`)
- **Conceitos**: `divisao` (Finanças a dois), `orcamento`, `fixa`.
- **Opções**:
  - **Morar junto dividindo contas proporcionalmente à renda**: reduz contas fixas em R$ 160/mês e Bem-estar +12.
  - **Morar junto dividindo tudo 50/50**: reduz contas fixas em R$ 60/mês e Bem-estar +4 (mostra como o 50/50 pesa para quem ganha menos).
  - **Manter contas separadas por enquanto**: preserva autonomia até concluir o objetivo.
- **Gabarito (`m`)**: `[0, 2]`.

---

## 3. Casas de Impostos e "Certificados" (4 Novas Cartas)

Atende às pendências de impostos do `AGENTS.md` com regras reais do Brasil:

| Carta | Nível | Condição | Conceitos | O que ensina | Gabarito (`m`) |
|---|---|---|---|---|---|
| `ir_anual` | 2 | Mês ≥ 12 (uso único) | `irpf`, `liquido`, `iracoes` | Faixa de isenção, declaração pré-preenchida, malha fina e multa mínima por atraso (R$ 165). | `[0, 1]` |
| `mei_das` | 1 | Ter aberto MEI (uso único) | `mei`, `inss`, `orcamento` | Separação de conta PF e PJ, pagamento do DAS mensal e benefícios do INSS no MEI. | `[0]` |
| `capit` | 2 | Uso único | `capitalizacao`, `inflacao`, `tesouro` | Por que título de capitalização não é investimento (rende menos que a inflação e perde no resgate antecipado). | `[1, 2]` |
| `plano_saude` | 2 | Livre | `ativo_passivo`, `reserva`, `seguro` | Uso da reserva para saúde, atendimento público (SUS) e custo de parcelar despesas médicas. | `[0, 1]` |

---

## 4. Novos Termos no Glossário (`GLOSS`)

1. **`custo_oport`** — Custo de oportunidade
2. **`mei`** — MEI (Microempreendedor Individual)
3. **`aluguel`** — Aluguel e caução
4. **`divisao`** — Finanças a dois
5. **`irpf`** — Imposto de Renda (IRPF)
6. **`capitalizacao`** — Título de capitalização
7. **`ativo_passivo`** — Ativo e passivo

---

## 5. Modo "Jornada da Vida" (Lista de Objetivos em Sequência)

Na tela inicial, além dos 4 objetivos individuais, o jogador pode escolher **Jornada da Vida** (3 conquistas em sequência):

1. **Celular novo** (R$ 1.800) → primeiro marco de consumo planejado.
2. **Setup de estudos** (R$ 3.600) → ao comprar, age como **ativo produtivo** e gera **+R$ 120/mês** de renda extra com freelas.
3. **Moto usada** (R$ 7.500) → encerra a jornada com vitória e explica custos contínuos de posse (**passivo**: IPVA, combustível, manutenção e seguro).

As conquistas compradas aparecem na ficha do personagem durante a partida e no relatório final.

---

## 6. Estado `v5` e Migração Retrocompatível

- Chave de save atualizada para `primeiro-extrato-v5` (`S.v = 5`).
- Novos campos em `S`: `marcos` (`{}`), `curso` (`null` ou `{m, bonus}`), `mei` (`false`), `bemRed` (`0`), `jornada` (`[]`), `conquistas` (`[]`), `jModo` (`false`), `aviso` (`''`).
- `migrar()` converte automaticamente saves da `v3` e da `v4` para `v5`, preservando o progresso de jogadores antigos.
