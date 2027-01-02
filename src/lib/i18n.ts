import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { detectLanguage } from './language';

export const resources = {
  pt: {
    translation: {
      app: {
        name: 'JHand',
      },
      default: {
        success: 'Sucesso!',
        loading: 'Carregando...',
        emptyResult: 'Nenhum resultado encontrado',
        errorResult: 'Não foi possível carregar os dados.',
        connectionError: 'Não foi possível conectar ao servidor.',
        retry: 'Tentar de novo',
        importHands: 'Importar mãos',
        close: 'Fechar',
        notifications: 'Notificações',
        pagination: {
          label: 'Paginação',
          previous: 'Página anterior',
          next: 'Próxima página',
        },
      },
      auth: {
        login: {
          title: 'Entrar',
          description: 'Acesse sua conta para ver suas mãos e resultados.',
          email: 'E-mail',
          password: 'Senha',
          submit: 'Entrar',
          submitting: 'Entrando...',
          invalidCredentials: 'E-mail ou senha inválidos.',
          unexpectedError: 'Não foi possível entrar. Tente novamente.',
          noAccount: 'Ainda não tem conta?',
          registerLink: 'Criar conta',
        },
        register: {
          title: 'Criar conta',
          description: 'Cadastre-se para importar e estudar suas mãos.',
          email: 'E-mail',
          password: 'Senha',
          passwordHint: 'Mínimo de {{count}} caracteres.',
          confirmation: 'Confirmar senha',
          submit: 'Criar conta',
          submitting: 'Criando conta...',
          hasAccount: 'Já tem conta?',
          loginLink: 'Entrar',
          passwordTooShort: 'A senha deve ter pelo menos {{count}} caracteres.',
          passwordTooLong: 'A senha é longa demais.',
          passwordMismatch: 'As senhas não são iguais.',
          emailTaken: 'Este e-mail já está cadastrado.',
          invalidData: 'Confira o e-mail e a senha.',
          unexpectedError: 'Não foi possível criar a conta. Tente novamente.',
          createdToast: 'Conta criada! Entre para continuar.',
        },
        password: {
          show: 'Mostrar senha',
          hide: 'Ocultar senha',
        },
        logout: {
          button: 'Sair',
          errorToast: 'Não foi possível sair. Tente novamente.',
        },
      },
      pokerSite: {
        POKERSTARS: 'PokerStars',
      },
      sessionType: {
        label: 'Tipo de jogo',
        CASH_GAME: 'Cash',
        TOURNAMENT: 'Torneio',
      },
      handRank: {
        HIGH_CARD: 'Carta alta',
        PAIR: 'Par',
        TWO_PAIR: 'Dois pares',
        THREE_OF_A_KIND: 'Trinca',
        STRAIGHT: 'Sequência',
        FLUSH: 'Flush',
        FULL_HOUSE: 'Full house',
        FOUR_OF_A_KIND: 'Quadra',
        STRAIGHT_FLUSH: 'Straight flush',
        ROYAL_FLUSH: 'Royal flush',
      },
      sidebar: {
        navigation: 'Navegação principal',
        results: 'Resultados',
        hands: 'Mãos',
        sessions: 'Sessões',
        preFlopChart: 'Tabela Pre Flop',
        equityCalculator: 'Calculadora de Equity',
        settings: 'Configurações',
        dashboard: 'Painel',
      },
      dashboard: {
        stats: {
          vpip: 'VPIP %',
          pfr: 'PFR %',
          totalHands: 'Total de Mãos',
          netProfit: 'Lucro Líquido',
        },
        activity: {
          title: 'Atividade',
          calendarLabel: 'Sessões por dia no último ano',
          total_one: '{{count}} sessão no último ano',
          total_other: '{{count}} sessões no último ano',
          empty: 'Nenhuma sessão no último ano.',
          day_one: '{{count}} sessão em {{date}}',
          day_other: '{{count}} sessões em {{date}}',
          emptyDay: 'Nenhuma sessão em {{date}}',
          less: 'Menos',
          more: 'Mais',
        },
        bankroll: {
          title: 'Evolução da Banca',
        },
      },
      preFlopChart: {
        title: 'Tabela Pre Flop',
        description:
          'Ranges de abertura (RFI) ilustrativos para mesas 6-max. Escolha um pincel e clique ou arraste sobre as mãos para editar.',
        matrixLabel: 'Matriz de mãos iniciais',
        positions: 'Posição',
        brush: {
          label: 'Pincel',
          raise: 'Raise',
          call: 'Call',
          mixed: 'Raise 50% / Call 50%',
          fold: 'Fold (apagar)',
        },
        stats: {
          title: 'Resumo do range',
          combos: '{{combos}} de {{total}} combos',
          percentage: '{{percentage}} das mãos',
        },
        button: {
          reset: 'Restaurar padrão',
          clear: 'Limpar tudo',
        },
      },
      equityCalculator: {
        title: 'Calculadora de Equity',
        description:
          'Clique num espaço e escolha a carta no baralho. O próximo espaço vazio é selecionado automaticamente.',
        hero: 'Herói',
        villain: 'Vilão',
        board: 'Board',
        flop: 'Flop',
        turn: 'Turn',
        river: 'River',
        deck: 'Baralho',
        slotLabel: '{{group}} — carta {{index}}',
        tie: 'Empate',
        scenarios: '{{total}} cenários avaliados',
        monteCarlo: 'Pré-flop: estimativa por simulação de Monte Carlo.',
        incomplete: 'Escolha as 2 cartas do herói e as 2 do vilão para calcular.',
        invalidBoard: 'O board precisa ter 0, 3, 4 ou 5 cartas, preenchidas em ordem.',
        error: 'Não foi possível calcular a equity. Tente novamente.',
        calculating: 'Calculando...',
        button: {
          swap: 'Trocar herói e vilão',
          clear: 'Limpar tudo',
        },
      },
      handResult: {
        filters: {
          title: 'Filtros',
          handId: 'Hand ID',
          sessionId: 'Sessão',
          heroCards: 'Cartas do Herói',
          heroCardsSlot: 'Carta {{index}}',
          heroCardsRank: 'Valor',
          heroCardsSuit: 'Naipe',
          handRank: 'Mão',
          position: 'Posição',
          allPositions: 'Todas',
          allHandRanks: 'Todas',
          button: {
            clear: 'Limpar',
            apply: 'Aplicar filtros',
          },
        },
        table: {
          sessionId: 'Sessão',
          position: 'Posição',
          cards: 'Cartas',
          board: 'Board',
          dateTime: 'Data / Hora',
          handRank: 'Mão',
          totalPot: 'Pote',
          netProfit: 'Resultado',
          details: 'Detalhes',
          openReplay: 'Abrir replay da mão {{handId}}',
        },
      },
      heroStats: {
        vpip: 'VPIP',
        pfr: 'PFR',
        threeBet: '3-bet',
        foldToThreeBet: 'Fold to 3-bet',
        flatCall: 'Flat call',
        steal: 'Steal',
        foldToSteal: 'Fold to steal',
        wentToShowdown: 'WTSD',
        wonAtShowdown: 'W$SD',
        wonWhenSawFlop: 'WWSF',
        cbet: 'C-bet',
        foldToCbet: 'Fold to c-bet',
        riverCall: 'River call',
        riverCallWon: 'River call won',
      },
      glossary: {
        insightLabel: 'O que pode indicar:',
        heroStats: {
          vpip: {
            name: 'Voluntarily Put Money In Pot',
            meaning:
              'Quando você coloca dinheiro no pote por vontade própria antes do flop, com call ou raise (blinds e antes não contam). A porcentagem é sobre todas as mãos.',
            insight:
              'mostra quantas mãos você joga. Em mesas de 6, algo entre 20% e 28% é comum. Muito acima sugere jogo solto demais; muito abaixo, jogo travado.',
          },
          pfr: {
            name: 'Pre-Flop Raise',
            meaning: 'Quando você dá raise antes do flop. A porcentagem é sobre todas as mãos.',
            insight:
              'mostra sua agressividade antes do flop. Compare com o VPIP: se o PFR fica muito abaixo, você está pagando demais em vez de aumentar.',
          },
          threeBet: {
            name: '3-bet (re-raise)',
            meaning:
              'Quando você aumenta de novo depois do primeiro raise, antes do flop. A porcentagem é sobre as vezes em que você enfrentou um único raise.',
            insight:
              'em mesas de 6, algo entre 6% e 11% é comum. Muito baixo costuma indicar 3-bet só com mãos premium, fácil de ler; muito alto, blefes demais.',
          },
          foldToThreeBet: {
            name: 'Fold para 3-bet',
            meaning:
              'Quando você abre com raise, leva um 3-bet e desiste da mão. A porcentagem é sobre os 3-bets que você enfrentou depois de abrir.',
            insight:
              'muito alto, acima de uns 60%, deixa os adversários lucrarem com 3-bets de blefe. Muito baixo pode indicar que você paga com mãos fracas.',
          },
          flatCall: {
            name: 'Flat call (só pagar)',
            meaning:
              'Quando você apenas paga um raise antes do flop, sem dar 3-bet. A porcentagem é sobre as vezes em que você enfrentou um único raise.',
            insight:
              'muito alto sugere jogo passivo: você entra no pote sem a iniciativa. Compare com o seu 3-bet para ver qual resposta você prefere.',
          },
          steal: {
            name: 'Steal (roubo de blinds)',
            meaning:
              'Quando todos desistem até você no CO, BTN ou SB e você dá raise, tentando levar os blinds. A porcentagem é sobre essas oportunidades.',
            insight:
              'baixo indica que você deixa blinds fáceis na mesa. Muito alto pode ser punido por adversários que dão bastante 3-bet.',
          },
          foldToSteal: {
            name: 'Fold para steal',
            meaning:
              'Quando você está no SB ou BB, enfrenta uma tentativa de roubo e desiste. A porcentagem é sobre os roubos que você enfrentou.',
            insight:
              'muito alto indica que você defende pouco os blinds, e os adversários podem roubar à vontade. Muito baixo pode ser defesa com mãos fracas demais.',
          },
          wentToShowdown: {
            name: 'Went To Showdown',
            meaning:
              'Quando você viu o flop e foi até o showdown, a hora de mostrar as cartas. A porcentagem é sobre as mãos em que você viu o flop.',
            insight:
              'algo entre 25% e 32% é comum. Alto sugere que você paga demais até o fim; baixo, que você desiste fácil. Leia junto com o W$SD.',
          },
          wonAtShowdown: {
            name: 'Won Money At Showdown',
            meaning: 'Porcentagem dos showdowns em que você ganhou o pote (pote dividido conta como ganho).',
            insight:
              'algo perto de 50% é comum. Baixo com WTSD alto indica que você chega ao fim com mãos fracas. Muito alto pode indicar que você só vai com mãos fortes.',
          },
          wonWhenSawFlop: {
            name: 'Won When Saw Flop',
            meaning: 'Porcentagem das mãos em que você viu o flop e ganhou o pote, com ou sem showdown.',
            insight:
              'mostra o quanto você briga pelos potes depois do flop. Algo entre 45% e 52% é comum em mesas de 6; abaixo disso, você pode estar desistindo demais.',
          },
          cbet: {
            name: 'Continuation bet',
            meaning:
              'Quando você deu o último raise antes do flop e aposta de novo no flop. A porcentagem é sobre as vezes em que você pôde fazer isso.',
            insight:
              'muito alto é previsível, porque você aposta mesmo quando o flop não ajuda. Muito baixo desperdiça a iniciativa que o raise te deu.',
          },
          foldToCbet: {
            name: 'Fold para c-bet',
            meaning:
              'Quando quem deu o último raise antes do flop aposta no flop e você desiste. A porcentagem é sobre as c-bets que você enfrentou.',
            insight:
              'muito alto deixa os adversários ganharem apostando com qualquer mão. Muito baixo pode indicar que você insiste com mãos que não acertaram nada.',
          },
          riverCall: {
            name: 'Call no river',
            meaning:
              'Quando você paga uma aposta no river, a última carta. A porcentagem é sobre as vezes em que você enfrentou uma aposta no river.',
            insight:
              'alto sugere curiosidade demais; baixo, que você pode ser blefado no fim. Leia junto com o River call won.',
          },
          riverCallWon: {
            name: 'Call no river com vitória',
            meaning: 'Porcentagem dos seus calls no river em que você ganhou o pote.',
            insight:
              'mostra a qualidade dos seus calls. Para uma aposta do tamanho do pote, ganhar 1 em cada 3 já empata. Muito alto pode indicar que você só paga com mãos ótimas.',
          },
        },
        potType: {
          WALK: {
            name: 'Walk',
            meaning: 'Todos desistiram e o big blind levou o pote sem jogar.',
            insight: 'é um ganho pequeno e de graça. Não diz nada sobre suas decisões.',
          },
          LIMPED: {
            name: 'Limped pot',
            meaning: 'Pote em que alguém só pagou o big blind e ninguém deu raise antes do flop.',
            insight:
              'muitos potes assim podem indicar jogo passivo. Resultado ruim aqui sugere entrar com mãos fracas e sem iniciativa.',
          },
          SINGLE_RAISED: {
            name: 'Single Raised Pot',
            meaning: 'Pote com um único raise antes do flop. É o tipo mais comum entre os que são disputados.',
            insight:
              'é a base do seu resultado. Se você perde aqui, vale rever as mãos que joga e o seu jogo depois do flop.',
          },
          THREE_BET: {
            name: 'Pote de 3-bet',
            meaning: 'Pote com dois raises antes do flop: o de abertura e o 3-bet, seu ou de outro jogador.',
            insight:
              'os potes são maiores, então os erros custam mais. Perder aqui pode indicar calls de 3-bet com mãos fracas.',
          },
          FOUR_BET_PLUS: {
            name: 'Pote de 4-bet ou mais',
            meaning: 'Pote com três ou mais raises antes do flop. Muitas vezes termina em all-in.',
            insight: 'são poucos e enormes, então a sorte pesa muito. Olhe o EV antes de tirar conclusões.',
          },
        },
        position: {
          BTN: {
            name: 'Button (botão)',
            meaning: 'A posição do dealer. É a última a agir depois do flop.',
            insight:
              'é a melhor posição da mesa e deve ser a mais lucrativa. Se não for, você pode estar jogando poucas mãos aqui ou deixando de roubar blinds.',
          },
          SB: {
            name: 'Small Blind',
            meaning: 'Paga o blind menor e, com mais de dois jogadores, é o primeiro a agir depois do flop.',
            insight:
              'quase todo mundo perde aqui, então o objetivo é perder pouco. Prejuízo grande costuma vir de pagar demais fora de posição.',
          },
          BB: {
            name: 'Big Blind',
            meaning: 'Paga o blind maior e é o último a falar antes do flop.',
            insight:
              'perder aqui é normal, porque você paga sem ver as cartas. Desistir sempre custa 100 BB a cada 100 mãos nesta posição; perder menos que isso mostra que sua defesa ajuda.',
          },
          CO: {
            name: 'Cutoff',
            meaning: 'A posição logo antes do botão.',
            insight: 'é a segunda melhor posição e deve dar lucro. Dá para abrir mais mãos e tentar roubar os blinds.',
          },
          MP: {
            name: 'Middle Position',
            meaning: 'As posições do meio da mesa, entre o UTG e o cutoff.',
            insight:
              'ainda há vários jogadores para falar depois de você. Prejuízo aqui costuma indicar mãos demais para a posição.',
          },
          UTG: {
            name: 'Under The Gun',
            meaning: 'O primeiro a falar antes do flop, logo depois do big blind.',
            insight:
              'pede as mãos mais fortes, porque todos ainda vão agir. Prejuízo aqui costuma indicar que você abre mãos fracas demais.',
          },
        },
        metric: {
          bigBlinds: {
            name: 'Big Blinds',
            meaning: 'Valor medido em big blinds, a aposta obrigatória maior. 10 BB são dez vezes esse valor.',
            insight:
              'permite comparar resultados de limites diferentes: ganhar 50 BB significa o mesmo em qualquer mesa.',
          },
          allInEv: {
            name: 'All-in Expected Value',
            meaning:
              'Seu resultado se cada all-in pagasse a sua chance exata de ganhar, sem a sorte das cartas que faltavam. Só ajusta all-ins contra um adversário.',
            insight:
              'se o seu resultado real está abaixo do EV, você teve azar nos all-ins; se está acima, teve sorte. O EV mostra melhor como você jogou.',
          },
          bbPer100: {
            name: 'Big Blinds por 100 mãos',
            meaning: 'Quantos big blinds você ganha ou perde, em média, a cada 100 mãos.',
            insight:
              'é a medida do seu ritmo de ganho. Positivo é lucro, mas só confie nele com dezenas de milhares de mãos: antes disso, a sorte pesa muito.',
          },
          evBbPer100: {
            name: 'EV em Big Blinds por 100 mãos',
            meaning: 'O BB/100 calculado com o All-in EV, ou seja, sem a sorte dos all-ins.',
            insight:
              'se está acima do BB/100, você joga melhor do que o resultado mostra. Se está abaixo, a sorte tem ajudado.',
          },
          withShowdown: {
            name: 'Resultado com showdown',
            meaning: 'O que você ganhou ou perdeu nas mãos que foram até a hora de mostrar as cartas.',
            insight:
              'em queda, sugere que você paga apostas com mãos fracas. Em alta, que você chega ao fim com boas mãos.',
          },
          withoutShowdown: {
            name: 'Resultado sem showdown',
            meaning: 'O que você ganhou ou perdeu nas mãos que terminaram com alguém desistindo.',
            insight: 'é comum ser negativo. Uma queda forte pode indicar que você desiste demais ou blefa pouco.',
          },
          allInEquity: {
            name: 'Equity no all-in',
            meaning: 'Sua chance de ganhar o pote no momento em que o dinheiro entrou, contando metade dos empates.',
            insight:
              'acima de 50%, você entrou como favorito. Abaixo disso, o all-in ainda pode ser certo se o pote já era grande.',
          },
          roi: {
            name: 'Return On Investment',
            meaning: 'Seu lucro dividido pelo total pago em buy-ins. ROI de 10% é ganhar $10 a cada $100 investidos.',
            insight:
              'positivo indica lucro nos torneios. Com poucos torneios ele varia muito: um único prêmio grande muda tudo.',
          },
          itm: {
            name: 'In The Money',
            meaning: 'Porcentagem dos torneios em que você terminou na faixa de premiação.',
            insight:
              'alto com ROI baixo sugere que você joga para sobreviver e ganha só prêmios pequenos. Leia sempre junto com o ROI.',
          },
          dealer: {
            name: 'Dealer (botão)',
            meaning: 'Marca o jogador na posição de botão. Ela anda um lugar a cada mão.',
            insight: 'quanto mais perto do botão, à direita dele, melhor a sua posição: você age depois dos outros.',
          },
        },
      },
      potType: {
        WALK: 'Walk',
        LIMPED: 'Limp',
        SINGLE_RAISED: 'SRP',
        THREE_BET: '3-bet',
        FOUR_BET_PLUS: '4-bet+',
      },
      handReplay: {
        back: 'Voltar para as mãos da sessão',
        notFound: 'Mão não encontrada.',
        title: 'Mão #{{handId}}',
        unitLabel: 'Unidade dos valores',
        dollars: '$',
        chips: 'Fichas',
        bigBlinds: 'BB',
        tableLabel: 'Mesa da mão',
        pot: 'Pote',
        dealer: 'Botão do dealer',
        dealerSymbol: 'D',
        sittingOut: 'Sentado fora',
        hiddenCards: 'Cartas não reveladas',
        controls: {
          label: 'Controles do replay',
          first: 'Início da mão',
          previous: 'Ação anterior',
          next: 'Próxima ação',
          last: 'Resultado da mão',
          step: 'Passo {{current}} de {{total}}',
        },
        frame: {
          START: 'Blinds postados',
          RESULT: 'Resultado',
        },
        streets: {
          title: 'Ações por street',
          PRE_FLOP: 'Pré-flop',
          FLOP: 'Flop',
          TURN: 'Turn',
          RIVER: 'River',
        },
        actions: {
          ACTION_FOLD: 'Fold',
          ACTION_CHECK: 'Check',
          ACTION_CALL: 'Call',
          ACTION_BET: 'Bet',
          ACTION_RAISE: 'Raise',
          allIn: 'All-in',
        },
        summary: {
          title: 'Resumo da mão',
          totalPot: 'Pote total',
          bigBlind: 'Big blind',
          startingStack: 'Stack inicial',
          totalInvested: 'Investido',
          handRank: 'Mão final',
          handRankIfNotFolded: 'Sem o fold, teria',
          allInEquity: 'Equity no all-in',
          allInEv: 'Resultado EV',
          tagsLabel: 'Tipo de pote e suas decisões na mão',
          decisions: {
            vpip: 'VPIP',
            pfr: 'PFR',
            threeBet: '3-bet',
            foldedToThreeBet: 'Fold to 3-bet',
            stealAttempt: 'Steal',
            foldedToSteal: 'Fold to steal',
            wentToShowdown: 'Showdown',
          },
        },
        result: 'Resultado',
      },
      sessions: {
        title: 'Sessões',
        outcome: {
          WINNER: 'Campeão',
          IN_THE_MONEY: 'Premiado (ITM)',
        },
        table: {
          sessionId: 'Sessão',
          startTime: 'Data',
          handCount: 'Mãos',
          bigBlind: 'Blind',
          finishPosition: 'Colocação',
          buyIn: 'Buy-in',
          prize: 'Prêmio',
          netProfit: 'Resultado',
        },
        detail: {
          back: 'Voltar para sessões',
          notFound: 'Sessão não encontrada.',
          summary: '{{handCount}} mãos · {{duration}}',
          handsPerHour: '{{count}} mãos/h',
          viewHands: 'Ver mãos da sessão',
          stats: {
            netProfit: 'Resultado',
            netProfitInBb: 'Resultado (BB)',
            bbPer100: 'BB/100',
            finishPosition: 'Colocação',
            buyIn: 'Buy-in',
            prize: 'Prêmio',
          },
          chart: {
            cashTitle: 'Resultado acumulado',
            tournamentTitle: 'Stack',
            unitLabel: 'Unidade do gráfico',
            dollars: '$',
            chips: 'Fichas',
            bigBlinds: 'BB',
            pointLabel: 'Mão {{index}} · {{time}}',
            ariaLabel:
              '{{title}} ao longo de {{count}} mãos. Use as setas para percorrer as mãos; clique numa mão para abri-la.',
          },
          highlights: {
            best: 'Mão mais lucrativa',
            worst: 'Mão menos lucrativa',
            viewHand: 'Ver mão',
          },
          positions: {
            title: 'Resultado por posição',
            position: 'Posição',
            hands: 'Mãos',
            netProfit: 'Resultado',
            netProfitInBb: 'BB',
          },
        },
      },
      results: {
        title: 'Resultados',
        empty: 'Nenhuma mão encontrada para estes filtros.',
        filters: {
          position: 'Posição',
          allPositions: 'Todas',
          from: 'De',
          to: 'Até',
          clear: 'Limpar filtros',
        },
        metrics: {
          hands: 'Mãos',
          winLossInBb: 'BB ganhos',
          allInEvInBb: 'All-in EV (BB)',
          bbPer100: 'BB/100',
          evBbPer100: 'EV BB/100',
        },
        chart: {
          legend: 'Linhas do gráfico',
          hands: 'Mãos',
          series: {
            winLossInBb: 'Ganho/Perda (BB)',
            allInEvInBb: 'All-in EV (BB)',
            wonWithShowdownInBb: 'Com showdown (BB)',
            wonWithoutShowdownInBb: 'Sem showdown (BB)',
          },
          pointLabel: 'Mão {{handNumber}} · {{date}}',
          ariaLabel:
            'Resultado acumulado em BB ao longo de {{count}} mãos. Use as setas para percorrer as mãos; clique numa mão para abri-la.',
        },
        breakdown: {
          title: 'Detalhamento',
          total: 'Total',
          tabs: {
            POSITION: 'Posição',
            POT_TYPE: 'Tipo de pote',
            MONTH: 'Mês',
            STACK_DEPTH: 'Stack',
            VS_RAISE: 'Contra raise',
            BUY_IN: 'Buy-in',
          },
          stackDepth: {
            UNDER_12_BB: '< 12 BB',
            FROM_12_TO_25_BB: '12-25 BB',
            FROM_25_TO_40_BB: '25-40 BB',
            OVER_40_BB: '40+ BB',
          },
          vsRaiseDecision: {
            FOLD: 'Fold',
            FLAT: 'Flat',
            THREE_BET: '3-bet',
          },
        },
        heatmap: {
          title: 'Mapa de ganho/perda',
          metricLabel: 'Valor exibido no mapa',
          metrics: {
            WIN_LOSS: 'BB',
            ALL_IN_EV: 'EV',
            BB_PER_100: 'BB/100',
          },
          cellLabel: '{{hand}}: {{hands}} mãos, {{winLoss}} BB, {{bbPer100}} BB/100',
        },
        tournaments: {
          title: 'Torneios',
          tournaments: 'Torneios',
          buyIn: 'Buy-in',
          totalBuyIn: 'Buy-ins',
          totalPrize: 'Prêmios',
          netProfit: 'Resultado',
          roi: 'ROI',
          itm: 'ITM',
          wins: 'Vitórias',
          averageNetProfit: 'Média por torneio',
          pointLabel: 'Torneio {{number}} · {{sessionExternalId}} · {{result}}',
          chartLabel:
            'Resultado acumulado ao longo de {{count}} torneios. Use as setas para percorrer os torneios; clique num torneio para abri-lo.',
        },
      },
      settings: {
        title: 'Configurações',
        description: 'Importe suas mãos e veja suas contas.',
        upload: {
          title: 'Importar mãos',
          description:
            'Escolha a pasta de históricos do PokerStars. O JHand importa os arquivos .txt que encontrar nela.',
          selectFolder: 'Escolher a pasta HandHistory',
          filesFound: '{{count}} arquivos .txt encontrados',
          btnProcessing: 'Importando...',
          btnSync: 'Importar mãos',
          successToast: 'Mãos importadas!',
          errorToast: 'Não foi possível importar as mãos. Tente novamente.',
          noHeroToast:
            'Algum arquivo não tem as suas cartas (linha "Dealt to") ou é de outro nick em um site onde você já tem conta.',
        },
        accounts: {
          title: 'Suas contas',
          description:
            'O JHand reconhece a sua conta em cada arquivo importado pelas cartas que você recebeu. Você tem uma conta (um nick) por site.',
          empty: 'Nenhuma conta ainda: importe seus históricos para elas aparecerem aqui.',
          sessions_one: '{{count}} sessão',
          sessions_other: '{{count}} sessões',
          hands_one: '{{count}} mão',
          hands_other: '{{count}} mãos',
        },
      },
    },
  },
  en: {
    translation: {
      app: {
        name: 'JHand',
      },
      default: {
        success: 'Success!',
        loading: 'Loading...',
        emptyResult: 'No results found',
        errorResult: 'Could not load the data.',
        connectionError: 'Could not reach the server.',
        retry: 'Try again',
        importHands: 'Import hands',
        close: 'Close',
        notifications: 'Notifications',
        pagination: {
          label: 'Pagination',
          previous: 'Previous page',
          next: 'Next page',
        },
      },
      auth: {
        login: {
          title: 'Sign in',
          description: 'Sign in to your account to see your hands and results.',
          email: 'Email',
          password: 'Password',
          submit: 'Sign in',
          submitting: 'Signing in...',
          invalidCredentials: 'Invalid email or password.',
          unexpectedError: 'Could not sign in. Please try again.',
          noAccount: 'No account yet?',
          registerLink: 'Create account',
        },
        register: {
          title: 'Create account',
          description: 'Sign up to import and study your hands.',
          email: 'Email',
          password: 'Password',
          passwordHint: 'At least {{count}} characters.',
          confirmation: 'Confirm password',
          submit: 'Create account',
          submitting: 'Creating account...',
          hasAccount: 'Already have an account?',
          loginLink: 'Sign in',
          passwordTooShort: 'The password must have at least {{count}} characters.',
          passwordTooLong: 'The password is too long.',
          passwordMismatch: 'The passwords do not match.',
          emailTaken: 'This email is already registered.',
          invalidData: 'Check the email and the password.',
          unexpectedError: 'Could not create the account. Please try again.',
          createdToast: 'Account created! Sign in to continue.',
        },
        password: {
          show: 'Show password',
          hide: 'Hide password',
        },
        logout: {
          button: 'Sign out',
          errorToast: 'Could not sign out. Please try again.',
        },
      },
      pokerSite: {
        POKERSTARS: 'PokerStars',
      },
      sessionType: {
        label: 'Game type',
        CASH_GAME: 'Cash',
        TOURNAMENT: 'Tournament',
      },
      handRank: {
        HIGH_CARD: 'High card',
        PAIR: 'Pair',
        TWO_PAIR: 'Two pair',
        THREE_OF_A_KIND: 'Three of a kind',
        STRAIGHT: 'Straight',
        FLUSH: 'Flush',
        FULL_HOUSE: 'Full house',
        FOUR_OF_A_KIND: 'Four of a kind',
        STRAIGHT_FLUSH: 'Straight flush',
        ROYAL_FLUSH: 'Royal flush',
      },
      sidebar: {
        navigation: 'Main navigation',
        results: 'Results',
        hands: 'Hands',
        sessions: 'Sessions',
        preFlopChart: 'Pre Flop Chart',
        equityCalculator: 'Equity Calculator',
        settings: 'Settings',
        dashboard: 'Dashboard',
      },
      dashboard: {
        stats: {
          vpip: 'VPIP %',
          pfr: 'PFR %',
          totalHands: 'Total Hands',
          netProfit: 'Net Profit',
        },
        activity: {
          title: 'Activity',
          calendarLabel: 'Sessions per day in the last year',
          total_one: '{{count}} session in the last year',
          total_other: '{{count}} sessions in the last year',
          empty: 'No sessions in the last year.',
          day_one: '{{count}} session on {{date}}',
          day_other: '{{count}} sessions on {{date}}',
          emptyDay: 'No sessions on {{date}}',
          less: 'Less',
          more: 'More',
        },
        bankroll: {
          title: 'Bankroll Evolution',
        },
      },
      preFlopChart: {
        title: 'Pre Flop Chart',
        description:
          'Illustrative opening ranges (RFI) for 6-max tables. Pick a brush and click or drag over the hands to edit.',
        matrixLabel: 'Starting hands matrix',
        positions: 'Position',
        brush: {
          label: 'Brush',
          raise: 'Raise',
          call: 'Call',
          mixed: 'Raise 50% / Call 50%',
          fold: 'Fold (erase)',
        },
        stats: {
          title: 'Range summary',
          combos: '{{combos}} of {{total}} combos',
          percentage: '{{percentage}} of hands',
        },
        button: {
          reset: 'Reset to default',
          clear: 'Clear all',
        },
      },
      equityCalculator: {
        title: 'Equity Calculator',
        description: 'Click a slot and pick the card from the deck. The next empty slot is selected automatically.',
        hero: 'Hero',
        villain: 'Villain',
        board: 'Board',
        flop: 'Flop',
        turn: 'Turn',
        river: 'River',
        deck: 'Deck',
        slotLabel: '{{group}} — card {{index}}',
        tie: 'Tie',
        scenarios: '{{total}} scenarios evaluated',
        monteCarlo: 'Pre-flop: Monte Carlo simulation estimate.',
        incomplete: 'Pick the 2 hero cards and the 2 villain cards to calculate.',
        invalidBoard: 'The board must have 0, 3, 4 or 5 cards, filled in order.',
        error: 'Could not calculate the equity. Please try again.',
        calculating: 'Calculating...',
        button: {
          swap: 'Swap hero and villain',
          clear: 'Clear all',
        },
      },
      handResult: {
        filters: {
          title: 'Filters',
          handId: 'Hand ID',
          sessionId: 'Session',
          heroCards: 'Hero Cards',
          heroCardsSlot: 'Card {{index}}',
          heroCardsRank: 'Rank',
          heroCardsSuit: 'Suit',
          handRank: 'Hand Rank',
          position: 'Position',
          allPositions: 'All',
          allHandRanks: 'All',
          button: {
            clear: 'Clear',
            apply: 'Apply filters',
          },
        },
        table: {
          sessionId: 'Session',
          position: 'Position',
          cards: 'Cards',
          board: 'Board',
          dateTime: 'Date / Time',
          handRank: 'Hand Rank',
          totalPot: 'Pot',
          netProfit: 'Result',
          details: 'Details',
          openReplay: 'Open the replay of hand {{handId}}',
        },
      },
      heroStats: {
        vpip: 'VPIP',
        pfr: 'PFR',
        threeBet: '3-bet',
        foldToThreeBet: 'Fold to 3-bet',
        flatCall: 'Flat call',
        steal: 'Steal',
        foldToSteal: 'Fold to steal',
        wentToShowdown: 'WTSD',
        wonAtShowdown: 'W$SD',
        wonWhenSawFlop: 'WWSF',
        cbet: 'C-bet',
        foldToCbet: 'Fold to c-bet',
        riverCall: 'River call',
        riverCallWon: 'River call won',
      },
      glossary: {
        insightLabel: 'What it can tell you:',
        heroStats: {
          vpip: {
            name: 'Voluntarily Put Money In Pot',
            meaning:
              'You put money in the pot by choice before the flop, with a call or a raise (blinds and antes do not count). The percentage is over every hand.',
            insight:
              'it shows how many hands you play. At 6-max tables, 20% to 28% is common. Far above suggests playing too loose; far below, too tight.',
          },
          pfr: {
            name: 'Pre-Flop Raise',
            meaning: 'You raise before the flop. The percentage is over every hand.',
            insight:
              'it shows your pre-flop aggression. Compare it with VPIP: a PFR far below means you call too much instead of raising.',
          },
          threeBet: {
            name: '3-bet (re-raise)',
            meaning:
              'You raise again after the first raise, before the flop. The percentage is over the times you faced a single raise.',
            insight:
              'at 6-max tables, 6% to 11% is common. Very low usually means you only 3-bet premium hands, which is easy to read; very high, too many bluffs.',
          },
          foldToThreeBet: {
            name: 'Fold to 3-bet',
            meaning:
              'You open with a raise, face a 3-bet and give up the hand. The percentage is over the 3-bets you faced after opening.',
            insight:
              'very high, above about 60%, lets opponents profit from bluff 3-bets. Very low may mean you continue with weak hands.',
          },
          flatCall: {
            name: 'Flat call (just calling)',
            meaning:
              'You only call a raise before the flop, without 3-betting. The percentage is over the times you faced a single raise.',
            insight:
              'very high suggests passive play: you enter pots without the initiative. Compare it with your 3-bet to see which answer you prefer.',
          },
          steal: {
            name: 'Steal (blind steal)',
            meaning:
              'Everyone folds to you in the CO, BTN or SB and you raise, trying to take the blinds. The percentage is over those chances.',
            insight:
              'low means you leave easy blinds on the table. Very high can be punished by opponents who 3-bet a lot.',
          },
          foldToSteal: {
            name: 'Fold to steal',
            meaning:
              'You are in the SB or BB, face a steal attempt and fold. The percentage is over the steals you faced.',
            insight:
              'very high means you defend your blinds too little and opponents can steal freely. Very low may be defending with hands that are too weak.',
          },
          wentToShowdown: {
            name: 'Went To Showdown',
            meaning:
              'You saw the flop and got to showdown, when the cards are shown. The percentage is over the hands where you saw the flop.',
            insight:
              '25% to 32% is common. High suggests you call down too much; low, that you give up easily. Read it together with W$SD.',
          },
          wonAtShowdown: {
            name: 'Won Money At Showdown',
            meaning: 'Percentage of showdowns where you won the pot (a split pot counts as won).',
            insight:
              'around 50% is common. Low with a high WTSD means you reach the end with weak hands. Very high may mean you only get there with strong ones.',
          },
          wonWhenSawFlop: {
            name: 'Won When Saw Flop',
            meaning: 'Percentage of the hands where you saw the flop and won the pot, with or without showdown.',
            insight:
              'it shows how much you fight for pots after the flop. 45% to 52% is common at 6-max tables; below that, you may be giving up too often.',
          },
          cbet: {
            name: 'Continuation bet',
            meaning:
              'You made the last raise before the flop and bet again on the flop. The percentage is over the times you could do it.',
            insight:
              'very high is predictable, since you bet even when the flop does not help. Very low wastes the initiative your raise gave you.',
          },
          foldToCbet: {
            name: 'Fold to c-bet',
            meaning:
              'The last pre-flop raiser bets the flop and you fold. The percentage is over the c-bets you faced.',
            insight:
              'very high lets opponents win by betting any hand. Very low may mean you hang on with hands that missed.',
          },
          riverCall: {
            name: 'River call',
            meaning:
              'You call a bet on the river, the last card. The percentage is over the times you faced a river bet.',
            insight:
              'high suggests too much curiosity; low, that you can be bluffed at the end. Read it together with River call won.',
          },
          riverCallWon: {
            name: 'River call won',
            meaning: 'Percentage of your river calls where you won the pot.',
            insight:
              'it shows how good your calls are. Against a pot-sized bet, winning 1 in 3 already breaks even. Very high may mean you only call with great hands.',
          },
        },
        potType: {
          WALK: {
            name: 'Walk',
            meaning: 'Everyone folded and the big blind took the pot without playing.',
            insight: 'it is a small, free win. It says nothing about your decisions.',
          },
          LIMPED: {
            name: 'Limped pot',
            meaning: 'A pot where someone just called the big blind and nobody raised before the flop.',
            insight:
              'many of these can point to passive play. Poor results here suggest entering with weak hands and no initiative.',
          },
          SINGLE_RAISED: {
            name: 'Single Raised Pot',
            meaning: 'A pot with a single raise before the flop. It is the most common type among contested pots.',
            insight:
              'it is the foundation of your results. If you lose here, review the hands you play and your post-flop game.',
          },
          THREE_BET: {
            name: '3-bet pot',
            meaning: "A pot with two raises before the flop: the open and the 3-bet, yours or another player's.",
            insight: 'the pots are bigger, so mistakes cost more. Losing here may mean calling 3-bets with weak hands.',
          },
          FOUR_BET_PLUS: {
            name: '4-bet pot or bigger',
            meaning: 'A pot with three or more raises before the flop. It often ends in an all-in.',
            insight: 'they are few and huge, so luck weighs a lot. Check the EV before drawing conclusions.',
          },
        },
        position: {
          BTN: {
            name: 'Button',
            meaning: 'The dealer position. It acts last after the flop.',
            insight:
              'it is the best seat and should be your most profitable. If it is not, you may be playing too few hands here or missing blind steals.',
          },
          SB: {
            name: 'Small Blind',
            meaning: 'Posts the smaller blind and, with more than two players, acts first after the flop.',
            insight:
              'almost everyone loses here, so the goal is to lose little. Big losses usually come from calling too much out of position.',
          },
          BB: {
            name: 'Big Blind',
            meaning: 'Posts the bigger blind and acts last before the flop.',
            insight:
              'losing here is normal, since you pay before seeing your cards. Always folding costs 100 BB per 100 hands in this seat; losing less than that shows your defense helps.',
          },
          CO: {
            name: 'Cutoff',
            meaning: 'The seat right before the button.',
            insight:
              'it is the second best seat and should be profitable. You can open more hands and try to steal the blinds.',
          },
          MP: {
            name: 'Middle Position',
            meaning: 'The middle seats, between UTG and the cutoff.',
            insight:
              'several players still act after you. Losing here usually means playing too many hands for the seat.',
          },
          UTG: {
            name: 'Under The Gun',
            meaning: 'The first to act before the flop, right after the big blind.',
            insight:
              'it calls for the strongest hands, since everyone is still to act. Losing here usually means opening hands that are too weak.',
          },
        },
        metric: {
          bigBlinds: {
            name: 'Big Blinds',
            meaning: 'An amount measured in big blinds, the bigger forced bet. 10 BB is ten times that amount.',
            insight: 'it lets you compare results across stakes: winning 50 BB means the same at any table.',
          },
          allInEv: {
            name: 'All-in Expected Value',
            meaning:
              'Your result if every all-in paid your exact chance of winning, without the luck of the cards to come. Only all-ins against one opponent are adjusted.',
            insight:
              'if your real result is below EV, you ran bad in all-ins; if above, you ran well. EV shows better how you played.',
          },
          bbPer100: {
            name: 'Big Blinds per 100 hands',
            meaning: 'How many big blinds you win or lose, on average, every 100 hands.',
            insight:
              'it measures your win rate. Positive is profit, but only trust it after tens of thousands of hands: before that, luck weighs a lot.',
          },
          evBbPer100: {
            name: 'EV in Big Blinds per 100 hands',
            meaning: 'BB/100 calculated with All-in EV, that is, without the luck of all-ins.',
            insight:
              'if it is above BB/100, you play better than your results show. If it is below, luck has been helping.',
          },
          withShowdown: {
            name: 'Won with showdown',
            meaning: 'What you won or lost in the hands that reached the moment of showing the cards.',
            insight:
              'a falling line suggests you call bets with weak hands. A rising one, that you get to the end with good hands.',
          },
          withoutShowdown: {
            name: 'Won without showdown',
            meaning: 'What you won or lost in the hands that ended with someone folding.',
            insight: 'being negative is common. A steep fall may mean you fold too much or bluff too little.',
          },
          allInEquity: {
            name: 'All-in equity',
            meaning: 'Your chance of winning the pot when the money went in, counting half of the ties.',
            insight:
              'above 50%, you got it in as the favorite. Below that, the all-in can still be right if the pot was already big.',
          },
          roi: {
            name: 'Return On Investment',
            meaning:
              'Your profit divided by the total paid in buy-ins. A 10% ROI is winning $10 for every $100 invested.',
            insight:
              'positive means you profit in tournaments. Over few tournaments it swings a lot: a single big prize changes everything.',
          },
          itm: {
            name: 'In The Money',
            meaning: 'Percentage of the tournaments where you finished in the prizes.',
            insight:
              'high with a low ROI suggests you play to survive and only win small prizes. Always read it together with ROI.',
          },
          dealer: {
            name: 'Dealer button',
            meaning: 'Marks the player on the button. It moves one seat every hand.',
            insight:
              'the closer you are to the button, on its right, the better your position: you act after the others.',
          },
        },
      },
      potType: {
        WALK: 'Walk',
        LIMPED: 'Limp',
        SINGLE_RAISED: 'SRP',
        THREE_BET: '3-bet',
        FOUR_BET_PLUS: '4-bet+',
      },
      handReplay: {
        back: 'Back to the session hands',
        notFound: 'Hand not found.',
        title: 'Hand #{{handId}}',
        unitLabel: 'Amount unit',
        dollars: '$',
        chips: 'Chips',
        bigBlinds: 'BB',
        tableLabel: 'Hand table',
        pot: 'Pot',
        dealer: 'Dealer button',
        dealerSymbol: 'D',
        sittingOut: 'Sitting out',
        hiddenCards: 'Hidden cards',
        controls: {
          label: 'Replay controls',
          first: 'Start of the hand',
          previous: 'Previous action',
          next: 'Next action',
          last: 'Hand result',
          step: 'Step {{current}} of {{total}}',
        },
        frame: {
          START: 'Blinds posted',
          RESULT: 'Result',
        },
        streets: {
          title: 'Actions by street',
          PRE_FLOP: 'Preflop',
          FLOP: 'Flop',
          TURN: 'Turn',
          RIVER: 'River',
        },
        actions: {
          ACTION_FOLD: 'Fold',
          ACTION_CHECK: 'Check',
          ACTION_CALL: 'Call',
          ACTION_BET: 'Bet',
          ACTION_RAISE: 'Raise',
          allIn: 'All-in',
        },
        summary: {
          title: 'Hand summary',
          totalPot: 'Total pot',
          bigBlind: 'Big blind',
          startingStack: 'Starting stack',
          totalInvested: 'Invested',
          handRank: 'Final hand',
          handRankIfNotFolded: 'Without the fold',
          allInEquity: 'All-in equity',
          allInEv: 'EV result',
          tagsLabel: 'Pot type and your decisions in the hand',
          decisions: {
            vpip: 'VPIP',
            pfr: 'PFR',
            threeBet: '3-bet',
            foldedToThreeBet: 'Fold to 3-bet',
            stealAttempt: 'Steal',
            foldedToSteal: 'Fold to steal',
            wentToShowdown: 'Showdown',
          },
        },
        result: 'Result',
      },
      sessions: {
        title: 'Sessions',
        outcome: {
          WINNER: 'Winner',
          IN_THE_MONEY: 'In the money (ITM)',
        },
        table: {
          sessionId: 'Session',
          startTime: 'Date',
          handCount: 'Hands',
          bigBlind: 'Blind',
          finishPosition: 'Placement',
          buyIn: 'Buy-in',
          prize: 'Prize',
          netProfit: 'Result',
        },
        detail: {
          back: 'Back to sessions',
          notFound: 'Session not found.',
          summary: '{{handCount}} hands · {{duration}}',
          handsPerHour: '{{count}} hands/h',
          viewHands: 'View session hands',
          stats: {
            netProfit: 'Result',
            netProfitInBb: 'Result (BB)',
            bbPer100: 'BB/100',
            finishPosition: 'Placement',
            buyIn: 'Buy-in',
            prize: 'Prize',
          },
          chart: {
            cashTitle: 'Cumulative result',
            tournamentTitle: 'Stack',
            unitLabel: 'Chart unit',
            dollars: '$',
            chips: 'Chips',
            bigBlinds: 'BB',
            pointLabel: 'Hand {{index}} · {{time}}',
            ariaLabel:
              '{{title}} over {{count}} hands. Use the arrow keys to move between hands; click a hand to open it.',
          },
          highlights: {
            best: 'Most profitable hand',
            worst: 'Least profitable hand',
            viewHand: 'View hand',
          },
          positions: {
            title: 'Result by position',
            position: 'Position',
            hands: 'Hands',
            netProfit: 'Result',
            netProfitInBb: 'BB',
          },
        },
      },
      results: {
        title: 'Results',
        empty: 'No hands found for these filters.',
        filters: {
          position: 'Position',
          allPositions: 'All',
          from: 'From',
          to: 'To',
          clear: 'Clear filters',
        },
        metrics: {
          hands: 'Hands',
          winLossInBb: 'BB won',
          allInEvInBb: 'All-in EV (BB)',
          bbPer100: 'BB/100',
          evBbPer100: 'EV BB/100',
        },
        chart: {
          legend: 'Chart lines',
          hands: 'Hands',
          series: {
            winLossInBb: 'Win/Loss (BB)',
            allInEvInBb: 'All-in EV (BB)',
            wonWithShowdownInBb: 'Won with SD (BB)',
            wonWithoutShowdownInBb: 'Won without SD (BB)',
          },
          pointLabel: 'Hand {{handNumber}} · {{date}}',
          ariaLabel:
            'Cumulative result in BB over {{count}} hands. Use the arrow keys to move between hands; click a hand to open it.',
        },
        breakdown: {
          title: 'Breakdown',
          total: 'Total',
          tabs: {
            POSITION: 'Position',
            POT_TYPE: 'Pot type',
            MONTH: 'Month',
            STACK_DEPTH: 'Stack',
            VS_RAISE: 'Vs raise',
            BUY_IN: 'Buy-in',
          },
          stackDepth: {
            UNDER_12_BB: '< 12 BB',
            FROM_12_TO_25_BB: '12-25 BB',
            FROM_25_TO_40_BB: '25-40 BB',
            OVER_40_BB: '40+ BB',
          },
          vsRaiseDecision: {
            FOLD: 'Fold',
            FLAT: 'Flat',
            THREE_BET: '3-bet',
          },
        },
        heatmap: {
          title: 'Win/loss heatmap',
          metricLabel: 'Value shown on the heatmap',
          metrics: {
            WIN_LOSS: 'BB',
            ALL_IN_EV: 'EV',
            BB_PER_100: 'BB/100',
          },
          cellLabel: '{{hand}}: {{hands}} hands, {{winLoss}} BB, {{bbPer100}} BB/100',
        },
        tournaments: {
          title: 'Tournaments',
          tournaments: 'Tournaments',
          buyIn: 'Buy-in',
          totalBuyIn: 'Buy-ins',
          totalPrize: 'Prizes',
          netProfit: 'Result',
          roi: 'ROI',
          itm: 'ITM',
          wins: 'Wins',
          averageNetProfit: 'Average per tournament',
          pointLabel: 'Tournament {{number}} · {{sessionExternalId}} · {{result}}',
          chartLabel:
            'Cumulative result over {{count}} tournaments. Use the arrow keys to move between tournaments; click a tournament to open it.',
        },
      },
      settings: {
        title: 'Settings',
        description: 'Import your hands and see your accounts.',
        upload: {
          title: 'Import hands',
          description: 'Choose your PokerStars hand history folder. JHand imports the .txt files it finds there.',
          selectFolder: 'Choose the HandHistory folder',
          filesFound: '{{count}} .txt files found',
          btnProcessing: 'Importing...',
          btnSync: 'Import hands',
          successToast: 'Hands imported!',
          errorToast: 'Could not import the hands. Please try again.',
          noHeroToast:
            'A file has none of your cards ("Dealt to" line) or belongs to another nickname on a site where you already have an account.',
        },
        accounts: {
          title: 'Your accounts',
          description:
            'JHand recognizes your account in each imported file by the cards dealt to you. You have one account (one nickname) per site.',
          empty: 'No accounts yet: import your hand histories and they will show up here.',
          sessions_one: '{{count}} session',
          sessions_other: '{{count}} sessions',
          hands_one: '{{count}} hand',
          hands_other: '{{count}} hands',
        },
      },
    },
  },
} as const;

// Keeps <html lang> in sync with the active language (screen readers rely on it).
i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng;
});

void i18n.use(initReactI18next).init({
  resources,
  lng: detectLanguage(navigator.languages),
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});
