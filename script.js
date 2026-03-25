const BOARD_SIZE = 24;

const questionBank = {
    facil: [
        { q: "O sinal de trânsito está amarelo. O que você deve fazer?", options: ["Acelerar antes que feche", "Frear e parar o veículo com segurança", "Buzinar e passar"], answer: 1 },
        { q: "Qual a cor da placa que indica 'Parada Obrigatória'?", options: ["Amarela", "Verde", "Vermelha"], answer: 2 },
        { q: "A faixa de pedestres serve para:", options: ["O pedestre atravessar com segurança", "O ciclista andar mais rápido", "Estacionar o carro"], answer: 0 },
        { q: "O cinto de segurança no banco de trás:", options: ["É opcional", "É obrigatório para todos", "Só é necessário na rodovia"], answer: 1 },
        { q: "É permitido falar ao celular enquanto dirige?", options: ["Sim, se for rápido", "Sim, se estiver no viva-voz e não segurar o aparelho", "Não, nunca é permitido"], answer: 1 }
    ],
    medio: [
        { q: "Qual é a velocidade máxima permitida em vias urbanas locais (sem placas)?", options: ["30 km/h", "40 km/h", "60 km/h"], answer: 0 },
        { q: "Quando é permitido ultrapassar outro veículo pela direita?", options: ["Sempre que a faixa da esquerda estiver lenta", "Quando o veículo da frente der sinal que vai entrar à esquerda", "Em rodovias de mão dupla"], answer: 1 },
        { q: "Veículos de emergência (ambulâncias, bombeiros) com sirene ligada:", options: ["Têm prioridade e você deve ceder a passagem", "Devem esperar o semáforo abrir como todos", "Só podem passar se a via estiver vazia"], answer: 0 },
        { q: "Crianças com menos de 10 anos devem ser transportadas no banco dianteiro?", options: ["Sim, sempre", "Sim, com cadeirinha", "Não, elas devem ir no banco traseiro (com raras exceções)"], answer: 2 },
        { q: "A placa 'Proibido Estacionar' (com um corte apenas) permite que você:", options: ["Fique no local com pisca-alerta", "Pare rapidamente apenas para embarque ou desembarque", "Estacione por até 15 minutos"], answer: 1 }
    ],
    dificil: [
        { q: "Segundo o CTB, qual a penalidade por recusar o teste do bafômetro?", options: ["Multa leve, perde o direito de dirigir por 1 mês", "Multa gravíssima (10x) e suspensão da CNH por 12 meses", "Apenas uma advertência"], answer: 1 },
        { q: "Dirigir com CNH vencida há mais de 30 dias é infração de que tipo?", options: ["Média", "Grave", "Gravíssima"], answer: 2 },
        { q: "O que é aquaplanagem?", options: ["Efeito do cloro sobre a pintura", "Perda do contato dos pneus com o solo devido à água na pista", "Uso de pneus lisos em dias úmidos"], answer: 1 },
        { q: "Nas vias urbanas arteriais, onde não houver sinalização, a velocidade máxima é de:", options: ["40 km/h", "60 km/h", "80 km/h"], answer: 1 },
        { q: "Luz baixa deve ser usada durante o dia em quais vias?", options: ["Todas as vias do país", "Vias de rodovia de pista simples, fora dos perímetros urbanos", "Nenhuma, basta o farolete"], answer: 1 },
        { q: "Qual a distância mínima exigida por lei ao ultrapassar um ciclista?", options: ["1,0 metro", "1,5 metros", "2,0 metros"], answer: 1 }
    ]
};

const spacesInfo = {
    0: { type: 'start', title: 'SAÍDA 🚗', desc: 'Início da jornada.' },
    1: { type: 'quiz', title: 'Blitz 🤔', desc: 'Responda a pergunta das leis de trânsito!', action: { type: 'quiz' } },
    2: { type: 'warn', title: 'Área Escolar 🚸', desc: 'Velocidade reduzida obrigatória. Perca 1 turno!', action: { type: 'skip', val: 1 } },
    3: { type: 'quiz', title: 'Blitz 🤔', desc: 'Responda a pergunta das leis de trânsito!', action: { type: 'quiz' } },
    4: { type: 'good', title: 'Via Expressa Livre 🛣️', desc: 'Trânsito livre na velocidade correta! Avance 2 casas.', action: { type: 'move', val: 2 } },
    5: { type: 'danger', title: 'Sinal Vermelho 🚦', desc: 'INFRAÇÃO: Você avançou no sinal vermelho! Volte 2 casas.', action: { type: 'move', val: -2 } },
    6: { type: 'quiz', title: 'Blitz 🤔', desc: 'Responda a pergunta das leis de trânsito!', action: { type: 'quiz' } },
    7: { type: 'warn', title: 'Ambulância 🚑', desc: 'Abra passagem para a emergência! Fique 1 turno aguardando.', action: { type: 'skip', val: 1 } },
    8: { type: 'quiz', title: 'Blitz 🤔', desc: 'Responda a pergunta das leis de trânsito!', action: { type: 'quiz' } },
    9: { type: 'good', title: 'Posto Autônomo ⛽', desc: 'Parada super rápida. Você ganha fôlego para avançar 1 casa.', action: { type: 'move', val: 1 } },
    10: { type: 'quiz', title: 'Blitz 🤔', desc: 'Responda a pergunta das leis de trânsito!', action: { type: 'quiz' } },
    11: { type: 'danger', title: 'Radar 📸', desc: 'MULTA: Excesso de velocidade. Volte 2 casas.', action: { type: 'move', val: -2 } },
    13: { type: 'quiz', title: 'Blitz 🤔', desc: 'Responda a pergunta das leis de trânsito!', action: { type: 'quiz' } },
    14: { type: 'danger', title: 'Contramão 🚫', desc: 'INFRAÇÃO GRAVE: Dirigindo na contramão. Volte 3 casas.', action: { type: 'move', val: -3 } },
    15: { type: 'quiz', title: 'Blitz 🤔', desc: 'Responda a pergunta das leis de trânsito!', action: { type: 'quiz' } },
    16: { type: 'good', title: 'Sinal Verde 🟢', desc: 'Fluxo perfeito. Ganhe uma rodada extra!', action: { type: 'extra_turn' } },
    17: { type: 'quiz', title: 'Blitz 🤔', desc: 'Responda a pergunta das leis de trânsito!', action: { type: 'quiz' } },
    18: { type: 'warn', title: 'Chuva Forte 🌧️', desc: 'Risco de aquaplanagem! Visibilidade baixa, fique 1 turno parado.', action: { type: 'skip', val: 1 } },
    19: { type: 'quiz', title: 'Blitz 🤔', desc: 'Responda a pergunta das leis de trânsito!', action: { type: 'quiz' } },
    20: { type: 'danger', title: 'Buraco 🕳️', desc: 'Pneu Furou! Volte 2 casas.', action: { type: 'move', val: -2 } },
    21: { type: 'warn', title: 'Pedestres 🚶', desc: 'Dê preferência! Fique 1 turno parado.', action: { type: 'skip', val: 1 } },
    22: { type: 'quiz', title: 'Blitz 🤔', desc: 'Responda a pergunta das leis de trânsito!', action: { type: 'quiz' } },
    23: { type: 'finish', title: 'CHEGADA 🏁', desc: 'Fim da corrida!' }
};

let players = [
    { id: 'p1', name: 'Jogador 1', pos: 0, avatar: '🚙', skipTurns: 0 },
    { id: 'p2', name: 'Jogador 2', pos: 0, avatar: '🚕', skipTurns: 0 }
];

let currentPlayerIdx = 0;
let isAnimating = false;

const boardEl = document.getElementById('board');
const rollBtn = document.getElementById('roll-btn');
const diceEl = document.getElementById('dice');
const msgEl = document.getElementById('action-message');
const turnIndicator = document.getElementById('turn-indicator');
const modal = document.getElementById('modal');

function createBoard() {
    boardEl.innerHTML = '';
    
    const isMobile = window.innerWidth <= 900;
    const cols = isMobile ? 4 : 6;
    
    for (let i = 0; i < BOARD_SIZE; i++) {
        const space = document.createElement('div');
        space.classList.add('space');
        space.id = `space-${i}`;
        
        // Caminho em zigue-zague
        let row = Math.floor(i / cols) + 1;
        let col = (i % cols) + 1;
        if (row % 2 === 0) col = (cols + 1) - col; 

        space.style.gridRow = row;
        space.style.gridColumn = col;

        const info = spacesInfo[i];
        
        let titleHtml = '';
        if (info) {
            space.classList.add(info.type);
            titleHtml = `<div class="space-title">${info.title}</div>`;
        } else {
            titleHtml = `<div class="space-title">Rua Tranquila</div>`;
        }

        space.innerHTML = `
            <span class="number">${i}</span>
            ${titleHtml}
            <div class="players-area" id="area-${i}"></div>
        `;
        
        boardEl.appendChild(space);
    }
}

function initPieces() {
    // Cria as peças do dom e insere na casa 0
    players.forEach(p => {
        let existingPiece = document.getElementById(`piece-${p.id}`);
        if(existingPiece) existingPiece.remove();

        const piece = document.createElement('div');
        piece.id = `piece-${p.id}`;
        piece.className = `player-piece p${p.id === 'p1' ? '1' : '2'}`;
        piece.innerHTML = p.avatar;
    });
    
    // Força atualização da posição de inicio
    updatePiecesPosition();
}

function updatePiecesPosition() {
    players.forEach(p => {
        const piece = document.getElementById(`piece-${p.id}`);
        const area = document.getElementById(`area-${p.pos}`);
        if(piece && area) {
            area.appendChild(piece);
        }
        document.getElementById(`${p.id}-pos`).innerText = `Casa ${p.pos}`;
    });
}

// Redesenhar o grid apenas não corrompe mais o movimento, pois reimprimimos as peças.
window.addEventListener('resize', () => {
    createBoard();
    updatePiecesPosition();
});

function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
}

const diceFaces = ['🎲','⚀','⚁','⚂','⚃','⚄','⚅'];

async function wait(ms) {
    return new Promise(r => setTimeout(r, ms));
}

function showModal(title, desc, quizParams = null) {
    return new Promise(resolve => {
        const modalTitle = document.getElementById('modal-title');
        const modalDesc = document.getElementById('modal-desc');
        const quizContainer = document.getElementById('quiz-container');
        const modalClose = document.getElementById('modal-close');
        
        modalTitle.innerText = title;
        modalTitle.style.color = title.includes('INFRAÇÃO') ? 'var(--danger)' : 
                                 title.includes('Blitz') ? 'var(--quiz-color)' : 'var(--warn)';
        modalDesc.innerText = desc;
        modalDesc.style.color = 'var(--text-color)';
        
        modalClose.style.display = 'inline-block';
        modalClose.innerText = 'Confirmar';
        quizContainer.style.display = 'none';

        if(quizParams) {
            quizContainer.style.display = 'block';
            modalClose.style.display = 'none'; 
            
            const qData = questionBank[quizParams.difficulty][quizParams.qIndex];
            document.getElementById('quiz-question').innerText = qData.q;
            
            const optionsContainer = document.getElementById('quiz-options');
            optionsContainer.innerHTML = '';
            
            let answered = false;
            
            qData.options.forEach((optText, idx) => {
                const btn = document.createElement('button');
                btn.className = 'option-btn';
                btn.innerText = optText;
                btn.onclick = async () => {
                    if(answered) return;
                    answered = true;
                    
                    const isCorrect = (idx === qData.answer);
                    if(isCorrect) {
                        btn.classList.add('correct');
                        modalDesc.innerText = '🎉 Resposta Correta!';
                        modalDesc.style.color = 'var(--accent)';
                    } else {
                        btn.classList.add('wrong');
                        optionsContainer.children[qData.answer].classList.add('correct');
                        modalDesc.innerText = '❌ Resposta Incorreta!';
                        modalDesc.style.color = 'var(--danger)';
                    }
                    
                    quizParams.onAnswer(isCorrect);
                    
                    await wait(800);
                    modalClose.style.display = 'inline-block';
                    modalClose.innerText = 'Continuar';
                };
                optionsContainer.appendChild(btn);
            });
        }
        
        modal.showModal();
        
        modalClose.onclick = () => {
            modal.close();
            modalDesc.style.color = ''; 
            resolve();
        };
    });
}

function getMovePenaltyBonus(difficulty, isCorrect) {
    if (isCorrect) {
        return difficulty === 'facil' ? 2 : difficulty === 'medio' ? 3 : 4;
    } else {
        return difficulty === 'facil' ? -1 : difficulty === 'medio' ? -2 : -3;
    }
}

async function playTurn() {
    if (isAnimating) return;
    isAnimating = true;
    rollBtn.disabled = true;

    let player = players[currentPlayerIdx];
    
    const diffNode = document.getElementById('difficulty-select');
    const globalDifficulty = diffNode ? diffNode.value : 'facil';

    if (player.skipTurns > 0) {
        player.skipTurns--;
        msgEl.innerText = `${player.name} está parado. (${player.skipTurns} rodadas de punição restantes)`;
        await wait(2000);
        endTurn();
        return;
    }

    diceEl.classList.add('rolling');
    msgEl.innerText = `${player.name} está rolando o dado...`;
    
    for(let k=0; k<10; k++) {
        diceEl.innerText = diceFaces[Math.floor(Math.random() * 6) + 1];
        await wait(50);
    }

    diceEl.classList.remove('rolling');
    
    const dicenum = rollDice();
    diceEl.innerText = diceFaces[dicenum];
    msgEl.innerText = `${player.name} tirou ${dicenum}!`;
    
    await wait(1000);

    for(let i=0; i<dicenum; i++) {
        if(player.pos < BOARD_SIZE - 1) {
            player.pos++;
            updatePiecesPosition();
            await wait(300);
        }
    }

    const space = spacesInfo[player.pos];
    let extraTurn = false;

    if (space) {
        await wait(600);
        
        if (space.action && space.action.type === 'quiz') {
            const qList = questionBank[globalDifficulty];
            const qIndex = Math.floor(Math.random() * qList.length);
            let isCorrect = false;

            await showModal(space.title, `${player.name}, boa sorte na resposta! Se acertar, você avança algumas casas. Se errar, você recua.`, {
                difficulty: globalDifficulty, qIndex: qIndex, onAnswer: (c) => isCorrect = c
            });

            let moveDir = getMovePenaltyBonus(globalDifficulty, isCorrect);
            msgEl.innerText = isCorrect ? `${player.name} vai AVANÇAR ${moveDir} casas!` : `${player.name} vai VOLTAR ${Math.abs(moveDir)} casas!`;
            
            await wait(1500);
            
            let steps = Math.abs(moveDir);
            let dir = Math.sign(moveDir);
            for(let i=0; i<steps; i++){
                player.pos += dir;
                if(player.pos < 0) player.pos = 0;
                if(player.pos >= BOARD_SIZE) player.pos = BOARD_SIZE - 1;
                updatePiecesPosition();
                await wait(300);
            }
        } 
        else {
            await showModal(space.title, `${player.name}, ` + space.desc);

            if (space.action) {
                if (space.action.type === 'move') {
                    msgEl.innerText = `${player.name} vai mover ${space.action.val} casas...`;
                    await wait(1000);

                    let steps = Math.abs(space.action.val);
                    let dir = Math.sign(space.action.val);
                    
                    for(let i=0; i<steps; i++){
                        player.pos += dir;
                        if(player.pos < 0) player.pos = 0;
                        if(player.pos >= BOARD_SIZE) player.pos = BOARD_SIZE - 1;
                        updatePiecesPosition();
                        await wait(300);
                    }
                } else if (space.action.type === 'skip') {
                    player.skipTurns += space.action.val;
                } else if (space.action.type === 'extra_turn') {
                    extraTurn = true;
                }
            }
        }
    }

    if (player.pos >= BOARD_SIZE - 1) {
        await wait(500);
        await showModal('Fim de Jogo! 🏁', `${player.name} venceu a corrida e chegou ao destino!`);
        location.reload();
        return;
    }

    if (extraTurn) {
        msgEl.innerText = `${player.name} ganhou uma rodada extra!`;
        await wait(1500);
        isAnimating = false;
        rollBtn.disabled = false;
        msgEl.innerText = "Jogue novamente!";
    } else {
        endTurn();
    }
}

function endTurn() {
    document.querySelector('.player1').classList.remove('active');
    document.querySelector('.player2').classList.remove('active');
    
    currentPlayerIdx = (currentPlayerIdx + 1) % players.length;
    document.querySelector(`.player${currentPlayerIdx+1}`).classList.add('active');

    let nextPlayer = players[currentPlayerIdx];
    turnIndicator.innerText = `Vez de: ${nextPlayer.name}`;
    turnIndicator.style.color = currentPlayerIdx === 0 ? 'var(--accent)' : 'var(--warn)';
    
    isAnimating = false;
    
    if(nextPlayer.skipTurns > 0) {
        msgEl.innerText = `${nextPlayer.name} deve aguardar (Punição). Clique para processar o turno.`;
        rollBtn.disabled = false;
        rollBtn.innerText = "Aguardar Turno";
    } else {
        msgEl.innerText = `Sua vez, ${nextPlayer.name}! Role o dado.`;
        rollBtn.disabled = false;
        rollBtn.innerText = "Rolar Dado";
    }
}

rollBtn.addEventListener('click', () => {
    if(!isAnimating) {
        playTurn();
    }
});

// Create board physically, set pieces up visually inside DOM
createBoard();
initPieces();

document.querySelector('.player1').classList.add('active');
rollBtn.disabled = false;
