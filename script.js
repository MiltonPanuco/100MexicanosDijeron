document.addEventListener('DOMContentLoaded', () => {

    const defaultQuestions = window.QUESTION_BANK.normal;
    const BOARD_SLOTS = 8;

    // ================== CANAL ==================
    const bc = new BroadcastChannel('100_mexicanos_dijeron_channel');

    // ================== ESTADO ==================
    let gameState = {
        team1Name: 'Equipo 1',
        team2Name: 'Equipo 2',
        team1Score: 0,
        team2Score: 0,
        questions: [],
        currentQuestionIndex: null,
        currentQuestionData: null,
        revealedAnswers: [],
        strikes: 0,
        pendingPoints: null,
        roundPoints: 0,
        usedQuestionIndexes: [],
        lastScoreChange: null
    };

    // ================== SONIDOS ==================
    const soundReveal = new Audio('sounds/reveal.mp3');
    const soundStrike = new Audio('sounds/strike.mp3');
    const soundQuestion = new Audio('sounds/new_question.mp3');
    const soundRepeated = new Audio('sounds/repeated.mp3');
    let renderedStrikes = 0;
    let strikeOverlayTimer;
    let renderedBoardKey = null;
    let questionFilter = '';

    function playSound(audio) {
        audio.currentTime = 0;
        audio.play().catch(() => { });
    }

    function resetStoredDataOnce() {
        // ponytail: cambia esta versión únicamente cuando se requiera otro reinicio deliberado de datos.
        // Al cambiar el banco de preguntas se limpian las marcas de "usada"; las preguntas creadas a mano se conservan.
        const resetVersion = '2026-12-02-banco-estilo-programa';
        try {
            if (localStorage.getItem('mexicanos_data_version') === resetVersion) return;
            localStorage.removeItem('mexicanos_questions');
            sessionStorage.removeItem('mexicanos_used_questions');
            localStorage.setItem('mexicanos_data_version', resetVersion);
        } catch {
            // El juego sigue funcionando con el estado en memoria si el navegador bloquea el almacenamiento.
        }
    }

    resetStoredDataOnce();

    // ================== PANTALLAS ==================
    const homeScreen = document.getElementById('home-screen');
    const controlScreen = document.getElementById('control-screen');
    const gameScreen = document.getElementById('game-screen');

    const urlParams = new URLSearchParams(window.location.search);
    const screenType = urlParams.get('screen');
    const screenTitles = { control: 'Control', game: 'Juego' };
    document.title = `100 Mexicanos Dijeron · ${screenTitles[screenType] || 'Inicio'}`;

    const openScreen = (type) => {
        window.open(`${window.location.pathname}?screen=${type}`, '_blank');
    };

    document.querySelectorAll('[data-open-screen]').forEach(button => {
        button.addEventListener('click', () => openScreen(button.dataset.openScreen));
    });

    if (!screenType) {
        // Portada: las opciones se destapan una por una como respuestas del tablero.
        document.querySelectorAll('.home-slot').forEach((slot, index) => {
            setTimeout(() => slot.classList.add('revealed'), 700 + index * 450);
        });
    }

    if (screenType === 'control') {
        homeScreen.classList.add('hidden');
        controlScreen.classList.remove('hidden');
        initControl();
    } else if (screenType === 'game') {
        homeScreen.classList.add('hidden');
        gameScreen.classList.remove('hidden');
        initGame();
    }

    // ================== BROADCAST ==================
    bc.onmessage = (event) => {
        if (event.data === 'request_state') {
            if (screenType === 'control') bc.postMessage(gameState);
            return;
        }
        if (!event.data || typeof event.data !== 'object') return;
        if (!Array.isArray(event.data.questions)) return;
        gameState = { ...gameState, ...event.data };
        gameState.team1Name = typeof gameState.team1Name === 'string' ? gameState.team1Name.slice(0, 40) : 'Equipo 1';
        gameState.team2Name = typeof gameState.team2Name === 'string' ? gameState.team2Name.slice(0, 40) : 'Equipo 2';
        gameState.team1Score = Number.isInteger(gameState.team1Score) && gameState.team1Score >= 0 ? gameState.team1Score : 0;
        gameState.team2Score = Number.isInteger(gameState.team2Score) && gameState.team2Score >= 0 ? gameState.team2Score : 0;
        gameState.revealedAnswers = Array.isArray(gameState.revealedAnswers) ? gameState.revealedAnswers : [];
        gameState.usedQuestionIndexes = Array.isArray(gameState.usedQuestionIndexes) ? gameState.usedQuestionIndexes : [];
        gameState.lastScoreChange ??= null;
        gameState.currentQuestionData ??= gameState.currentQuestionIndex !== null
            ? gameState.questions[gameState.currentQuestionIndex]
            : null;
        if (screenType === 'control') renderControl();
        if (screenType === 'game') renderGame();
    };

    const broadcast = () => bc.postMessage(gameState);

    function announce(message) {
        const status = document.getElementById('operator-status');
        if (status) status.textContent = message;
    }

    function syncControl(message) {
        saveTeams();
        broadcast();
        renderControl();
        if (message) announce(message);
    }

    function resetRoundState() {
        gameState.revealedAnswers = [];
        gameState.strikes = 0;
        gameState.pendingPoints = null;
        gameState.roundPoints = 0;
        gameState.lastScoreChange = null;
    }

    // ================== CONTROL ==================
    function initControl() {
        loadQuestions();
        loadUsedQuestions();
        loadTeams();
        buildModalInputs();
        renderControl();
        bindControlEvents();
        setupLivePreview();
        bc.postMessage(gameState);
    }

    function bindControlEvents() {
        document.getElementById('incorrect-answer-btn').onclick = addStrike;
        document.getElementById('reset-round-btn').onclick = resetRound;
        document.getElementById('repeated-btn').onclick = () => playSound(soundRepeated);
        document.getElementById('prepare-question-btn').onclick = prepareNextQuestion;
        document.getElementById('reset-scores-btn').onclick = resetScores;

        ['team1-name-input', 'team2-name-input'].forEach(id => {
            const input = document.getElementById(id);
            input.addEventListener('keydown', event => {
                if (event.key === 'Enter') input.blur();
            });
            input.addEventListener('change', saveTeamNames);
        });

        document.querySelectorAll('[data-adjust-team]').forEach(button => {
            button.onclick = () => adjustScore(Number(button.dataset.adjustTeam), Number(button.dataset.delta));
        });

        document.querySelectorAll('[data-set-team]').forEach(form => {
            form.addEventListener('submit', event => {
                event.preventDefault();
                const team = Number(form.dataset.setTeam);
                const input = document.getElementById(`team${team}-score-input`);
                const value = Number(input.value);
                if (input.value === '' || !Number.isInteger(value) || value < 0 || value > 99999) {
                    announce('Escribe un puntaje entero entre 0 y 99999.');
                    input.focus();
                    return;
                }
                input.value = '';
                setScore(team, value);
            });
        });

        document.getElementById('question-search').addEventListener('input', event => {
            questionFilter = event.target.value.trim().toLowerCase();
            renderQuestionList();
        });

        document.addEventListener('keydown', handleShortcut);

        document.getElementById('questions-list').onclick = (e) => {
            const question = e.target.closest('[data-question-index]');
            if (!question) return;
            selectQuestion(Number(question.dataset.questionIndex));
        };

        document.getElementById('give-team1-points').onclick = () => addPoints(1);
        document.getElementById('give-team2-points').onclick = () => addPoints(2);
        document.getElementById('undo-points-btn').onclick = undoLastPoints;

        // Eventos del Modal de Preguntas
        const modal = document.getElementById('question-modal');
        document.getElementById('add-question-btn').onclick = () => {
            document.getElementById('question-text').value = '';
            for (let i = 0; i < 8; i++) {
                document.getElementById(`modal-ans-${i}`).value = '';
                document.getElementById(`modal-pts-${i}`).value = '';
            }
            modal.classList.remove('hidden');
            document.getElementById('question-text').focus();
        };

        document.getElementById('cancel-question-btn').onclick = () => {
            modal.classList.add('hidden');
        };

        modal.addEventListener('click', event => {
            if (event.target === modal) modal.classList.add('hidden');
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && !modal.classList.contains('hidden')) modal.classList.add('hidden');
        });

        document.getElementById('save-question-btn').onclick = () => {
            const questionText = document.getElementById('question-text').value.trim().slice(0, 160);
            if (!questionText) {
                alert('Por favor inserta el texto de la pregunta.');
                return;
            }

            const answers = [];
            for (let i = 0; i < 8; i++) {
                const t = document.getElementById(`modal-ans-${i}`).value.trim();
                const pointInput = document.getElementById(`modal-pts-${i}`).value;
                const p = pointInput === '' ? NaN : Number(pointInput);
                if ((t || pointInput) && (!t || !Number.isInteger(p) || p < 0 || p > 999)) {
                    alert(`Revisa la respuesta ${i + 1}: necesita texto y puntos entre 0 y 999.`);
                    return;
                }
                if (t && Number.isInteger(p) && p >= 0 && p <= 999) {
                    answers.push({ text: t.slice(0, 80), points: p });
                }
            }

            if (answers.length === 0) {
                alert('Debes agregar al menos una respuesta válida con sus puntos.');
                return;
            }

            // Ordenar respuestas de mayor a menor puntuación como en el programa original
            answers.sort((a, b) => b.points - a.points);

            gameState.questions.push({ text: questionText, answers: answers });
            saveQuestionsToStorage();
            modal.classList.add('hidden');
            renderControl();
            announce(`Pregunta creada con ${answers.length} respuestas.`);
        };
    }

    function buildModalInputs() {
        const container = document.getElementById('answers-container-inputs');
        container.innerHTML = '';
        for (let i = 0; i < 8; i++) {
            const row = document.createElement('div');
            row.className = 'flex gap-2 items-center';
            row.innerHTML = `
                 <span class="text-slate-400 font-bold w-6">${i + 1}.</span>
                 <input type="text" id="modal-ans-${i}" maxlength="80" placeholder="Respuesta" class="flex-grow bg-slate-700 rounded p-2 text-white text-sm">
                 <input type="number" id="modal-pts-${i}" min="0" max="999" placeholder="Puntos" class="w-20 bg-slate-700 rounded p-2 text-white text-sm text-center">
             `;
            container.appendChild(row);
        }
    }

    function renderControl() {
        const hasActiveQuestion = Boolean(gameState.currentQuestionData);
        document.getElementById('active-game-placeholder').classList.toggle('hidden', hasActiveQuestion);
        document.getElementById('active-game-controls').classList.toggle('hidden', !hasActiveQuestion);
        document.getElementById('team1-score').textContent = gameState.team1Score;
        document.getElementById('team2-score').textContent = gameState.team2Score;
        document.getElementById('round-points-display').textContent = gameState.roundPoints;
        document.getElementById('incorrect-answer-btn').disabled = !hasActiveQuestion || gameState.strikes >= 3;
        document.getElementById('reset-round-btn').disabled = !hasActiveQuestion;
        document.getElementById('repeated-btn').disabled = !hasActiveQuestion;
        document.getElementById('prepare-question-btn').disabled = !hasActiveQuestion;

        ['team1', 'team2'].forEach(team => {
            const input = document.getElementById(`${team}-name-input`);
            if (document.activeElement !== input) input.value = gameState[`${team}Name`];
        });

        renderQuestionList();
        renderActiveQuestionControl();
        renderAssignPointsBox();
        renderStrikesControl();
        renderUndoPointsButton();
    }

    function renderQuestionList() {
        const list = document.getElementById('questions-list');
        const listScroll = list.parentElement.scrollTop;
        list.innerHTML = '';
        const usedCount = gameState.usedQuestionIndexes.length;
        document.getElementById('questions-count').textContent = `Preguntas · ${usedCount}/${gameState.questions.length} usadas`;

        gameState.questions.forEach((question, index) => {
            if (questionFilter && !question.text.toLowerCase().includes(questionFilter)) return;
            const button = document.createElement('button');
            const isUsed = gameState.usedQuestionIndexes.includes(index);
            const isActive = gameState.currentQuestionIndex === index;
            button.className = `question-item ${isActive ? 'question-item--active' : ''} ${isUsed ? 'question-item--used' : ''}`;
            button.type = 'button';
            button.dataset.questionIndex = String(index);
            button.setAttribute('aria-current', isActive ? 'true' : 'false');
            button.setAttribute('aria-label', `${index + 1}. ${question.text}${isUsed ? ', pregunta usada' : ''}`);
            const number = document.createElement('span');
            const text = document.createElement('span');
            number.className = 'question-item__number';
            number.textContent = index + 1;
            text.className = 'question-item__text';
            text.textContent = question.text;
            button.append(number, text);
            list.appendChild(button);
        });
        if (!list.children.length) {
            const empty = document.createElement('p');
            empty.className = 'ctl-help';
            empty.textContent = 'Ninguna pregunta coincide con la búsqueda.';
            list.appendChild(empty);
        }
        list.parentElement.scrollTop = listScroll;
    }

    function saveTeamNames() {
        gameState.team1Name = document.getElementById('team1-name-input').value.trim().slice(0, 40) || 'Equipo 1';
        gameState.team2Name = document.getElementById('team2-name-input').value.trim().slice(0, 40) || 'Equipo 2';
        syncControl(`Equipos: ${gameState.team1Name} vs ${gameState.team2Name}.`);
    }

    function setupLivePreview() {
        const preview = document.getElementById('live-preview');
        const screen = document.getElementById('live-preview-screen');
        const frame = document.getElementById('live-preview-frame');
        const toggle = document.getElementById('preview-toggle-btn');

        const setCollapsed = collapsed => {
            preview.classList.toggle('live-preview--collapsed', collapsed);
            toggle.textContent = collapsed ? 'Mostrar' : 'Ocultar';
            toggle.setAttribute('aria-expanded', String(!collapsed));
            // La miniatura solo se carga mientras está visible.
            if (!collapsed && !frame.getAttribute('src')) frame.src = `${window.location.pathname}?screen=game`;
            if (collapsed) frame.removeAttribute('src');
            try { localStorage.setItem('mexicanos_preview_hidden', collapsed ? '1' : '0'); } catch { }
        };

        new ResizeObserver(() => {
            screen.style.setProperty('--preview-scale', String(screen.clientWidth / 1600));
        }).observe(screen);

        toggle.onclick = () => setCollapsed(!preview.classList.contains('live-preview--collapsed'));

        let hidden = false;
        try { hidden = localStorage.getItem('mexicanos_preview_hidden') === '1'; } catch { }
        setCollapsed(hidden);
    }

    function teamName(team) {
        return team === 1 ? gameState.team1Name : gameState.team2Name;
    }

    function setScore(team, value) {
        const key = `team${team}Score`;
        const clean = Math.max(0, Math.min(99999, Math.round(value)));
        if (clean === gameState[key]) return;
        gameState[key] = clean;
        // Un ajuste manual invalida el "deshacer" de la última asignación.
        gameState.lastScoreChange = null;
        syncControl(`Puntaje de ${teamName(team)} ajustado a ${clean}.`);
    }

    function adjustScore(team, delta) {
        if (!Number.isInteger(delta)) return;
        setScore(team, gameState[`team${team}Score`] + delta);
    }

    function handleShortcut(event) {
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        if (event.target instanceof Element && event.target.closest('input, textarea, select, button[type="submit"]')) return;
        if (!document.getElementById('question-modal').classList.contains('hidden')) return;
        if (!gameState.currentQuestionData) return;

        const key = event.key.toLowerCase();
        if (/^[1-8]$/.test(key)) {
            const index = Number(key) - 1;
            const answer = gameState.currentQuestionData.answers[index];
            if (answer) revealAnswer(index, answer.points);
        } else if (key === 'x') {
            addStrike();
        } else if (key === 'r') {
            playSound(soundRepeated);
        } else {
            return;
        }
        event.preventDefault();
    }

    function resetScores() {
        if (!confirm('¿Poner ambos marcadores en cero?')) return;
        gameState.team1Score = 0;
        gameState.team2Score = 0;
        gameState.lastScoreChange = null;
        syncControl('Marcadores reiniciados a cero.');
    }

    function selectQuestion(index) {
        if (!Number.isInteger(index) || !gameState.questions[index]) return;
        playSound(soundQuestion);
        gameState.currentQuestionIndex = index;
        gameState.currentQuestionData = gameState.questions[index];
        if (!gameState.usedQuestionIndexes.includes(index)) {
            gameState.usedQuestionIndexes.push(index);
            sessionStorage.setItem('mexicanos_used_questions', JSON.stringify(gameState.usedQuestionIndexes));
        }
        resetRoundState();
        syncControl(`Pregunta ${index + 1} cargada. Revela respuestas o registra strikes.`);
    }

    function renderActiveQuestionControl() {
        if (!gameState.currentQuestionData) return;

        const q = gameState.currentQuestionData;
        document.getElementById('active-question-title').textContent = q.text;

        const list = document.getElementById('active-answers-list');
        list.innerHTML = '';

        q.answers.forEach((a, i) => {
            const isRevealed = gameState.revealedAnswers.includes(i);
            const btn = document.createElement('button');
            btn.className = `control-answer ${isRevealed ? 'control-answer--revealed' : ''}`;
            const number = document.createElement('span');
            const label = document.createElement('span');
            const points = document.createElement('span');
            number.className = 'control-answer__number';
            number.textContent = isRevealed ? '✓' : i + 1;
            label.className = 'control-answer__text';
            label.textContent = a.text;
            points.className = 'control-answer__points';
            points.textContent = a.points;
            btn.append(number, label, points);
            btn.type = 'button';
            btn.disabled = isRevealed;
            btn.setAttribute('aria-label', isRevealed
                ? `${a.text}, ${a.points} puntos, ya revelada`
                : `Revelar ${a.text}, ${a.points} puntos`);
            btn.onclick = () => revealAnswer(i, a.points);
            list.appendChild(btn);
        });
    }

    function renderAssignPointsBox() {
        const pointsDiv = document.getElementById('points-buttons');
        if (gameState.pendingPoints !== null) {
            pointsDiv.classList.remove('hidden');
            document.getElementById('pending-points-value').textContent = gameState.pendingPoints;
            document.getElementById('give-team1-points').textContent = `Asignar a ${gameState.team1Name}`;
            document.getElementById('give-team2-points').textContent = `Asignar a ${gameState.team2Name}`;
        } else {
            pointsDiv.classList.add('hidden');
        }
    }

    function renderStrikesControl() {
        const strikesDiv = document.getElementById('strikes-display');
        strikesDiv.innerHTML = '';
        strikesDiv.setAttribute('aria-label', `Strikes: ${gameState.strikes} de 3 (${'X'.repeat(gameState.strikes) || 'ninguno'})`);
        for (let i = 1; i <= 3; i++) {
            const mark = document.createElement('span');
            mark.className = `strike-pip ${i <= gameState.strikes ? 'strike-pip--on' : ''}`;
            mark.textContent = 'X';
            strikesDiv.appendChild(mark);
        }
    }

    function renderUndoPointsButton() {
        const button = document.getElementById('undo-points-btn');
        const change = gameState.lastScoreChange;
        button.classList.toggle('hidden', !change);
        if (!change) return;
        const teamName = change.team === 1 ? gameState.team1Name : gameState.team2Name;
        button.textContent = `↶ Deshacer +${change.points} a ${teamName}`;
    }

    function resetRound() {
        resetRoundState();
        syncControl('Ronda reiniciada: respuestas, strikes y puntos parciales quedaron en cero.');
    }

    function prepareNextQuestion() {
        gameState.currentQuestionIndex = null;
        gameState.currentQuestionData = null;
        resetRoundState();
        syncControl('Pregunta cerrada. Elige la siguiente pregunta.');
    }

    function addStrike() {
        if (gameState.currentQuestionData && gameState.strikes < 3) {
            gameState.strikes++;
            playSound(soundStrike);

            if (gameState.strikes === 3) {
                gameState.pendingPoints = gameState.roundPoints;
            }

            syncControl(gameState.strikes === 3
                ? 'Tercer strike: asigna los puntos acumulados al equipo que corresponda.'
                : `Strike ${gameState.strikes} de 3 registrado.`);
        }
    }

    function revealAnswer(index, points) {
        if (!gameState.currentQuestionData || gameState.revealedAnswers.includes(index)) return;

        gameState.revealedAnswers.push(index);
        gameState.roundPoints += points;
        playSound(soundReveal);

        if (gameState.revealedAnswers.length === gameState.currentQuestionData.answers.length) {
            gameState.pendingPoints = gameState.roundPoints;
        }

        syncControl(gameState.pendingPoints !== null
            ? 'Todas las respuestas están visibles. Asigna los puntos acumulados.'
            : `Respuesta revelada. La ronda suma ${gameState.roundPoints} puntos.`);
    }

    function addPoints(team) {
        if (gameState.pendingPoints === null) return;

        const awardedPoints = gameState.pendingPoints;

        if (team === 1) gameState.team1Score += awardedPoints;
        if (team === 2) gameState.team2Score += awardedPoints;

        gameState.lastScoreChange = { team, points: awardedPoints };
        gameState.pendingPoints = null;
        gameState.roundPoints = 0;

        const teamName = team === 1 ? gameState.team1Name : gameState.team2Name;
        syncControl(`${awardedPoints} puntos asignados a ${teamName}. Puedes deshacer esta acción.`);
    }

    function undoLastPoints() {
        const change = gameState.lastScoreChange;
        if (!change) return;

        if (change.team === 1) gameState.team1Score = Math.max(0, gameState.team1Score - change.points);
        if (change.team === 2) gameState.team2Score = Math.max(0, gameState.team2Score - change.points);

        gameState.pendingPoints = change.points;
        gameState.roundPoints = change.points;
        gameState.lastScoreChange = null;
        syncControl(`Asignación corregida. Vuelve a elegir quién recibe ${change.points} puntos.`);
    }

    // ================== GAME ==================
    function initGame() {
        renderGame();
        bc.postMessage('request_state');
    }

    function setLed(id, value) {
        const el = document.getElementById(id);
        const text = String(value);
        if (el.textContent === text) return;
        el.textContent = text;
        el.classList.remove('led--bump');
        void el.offsetWidth;
        el.classList.add('led--bump');
    }

    function renderGame() {
        document.getElementById('game-team1-name').textContent = gameState.team1Name.toUpperCase();
        document.getElementById('game-team2-name').textContent = gameState.team2Name.toUpperCase();
        setLed('game-team1-score', gameState.team1Score);
        setLed('game-team2-score', gameState.team2Score);
        setLed('game-round-points', gameState.roundPoints);

        renderStrikeOverlay();
        for (let i = 1; i <= 3; i++) {
            document.getElementById(`strike-${i}`).classList.toggle('is-off', i > gameState.strikes);
        }

        const board = document.getElementById('game-board');
        const questionTitle = document.getElementById('game-question-title');
        const q = gameState.currentQuestionData;
        const boardKey = q ? JSON.stringify([q.text, q.answers]) : '';

        questionTitle.textContent = q ? q.text : 'Esperando pregunta...';
        questionTitle.classList.toggle('game-question--waiting', !q);

        // El tablero se reconstruye solo al cambiar de pregunta para que el giro se anime.
        if (boardKey !== renderedBoardKey) {
            renderedBoardKey = boardKey;
            board.innerHTML = '';
            for (let i = 0; i < BOARD_SLOTS; i++) {
                board.appendChild(createSlot(q?.answers[i], i));
            }
        }

        board.querySelectorAll('.answer-card').forEach(card => {
            const index = Number(card.dataset.index);
            const isRevealed = gameState.revealedAnswers.includes(index);
            if (isRevealed && !card.classList.contains('revealed')) {
                card.classList.add('revealed', 'just-revealed');
                setTimeout(() => card.classList.remove('just-revealed'), 1200);
            } else if (!isRevealed) {
                card.classList.remove('revealed', 'just-revealed');
            }
        });
    }

    function createSlot(answer, index) {
        if (!answer) {
            const empty = document.createElement('div');
            empty.className = 'answer-slot answer-slot--empty';
            return empty;
        }

        const card = document.createElement('div');
        const lengthClass = answer.text.length > 60 ? 'answer-card--very-long' : answer.text.length > 30 ? 'answer-card--long' : '';
        card.className = `answer-slot answer-card ${lengthClass}`;
        card.dataset.index = String(index);

        const front = document.createElement('div');
        const number = document.createElement('span');
        const back = document.createElement('div');
        const text = document.createElement('span');
        const points = document.createElement('span');
        front.className = 'front';
        number.className = 'answer-number';
        number.textContent = index + 1;
        back.className = 'back';
        text.className = 'answer-text';
        text.textContent = answer.text;
        points.className = 'answer-points led';
        points.textContent = answer.points;
        front.appendChild(number);
        back.append(text, points);
        card.append(front, back);
        return card;
    }

    function renderStrikeOverlay() {
        const strikeOverlay = document.getElementById('strike-overlay');
        if (gameState.strikes > renderedStrikes) {
            const label = `${gameState.strikes} ${gameState.strikes === 1 ? 'strike' : 'strikes'}`;
            const marks = document.getElementById('strike-overlay-marks');
            marks.innerHTML = '';
            for (let i = 0; i < gameState.strikes; i++) {
                const mark = document.createElement('span');
                mark.className = 'strike-box';
                mark.textContent = 'X';
                marks.appendChild(mark);
            }
            strikeOverlay.setAttribute('aria-label', label);
            strikeOverlay.setAttribute('aria-hidden', 'false');
            strikeOverlay.classList.remove('strike-overlay--visible');
            void strikeOverlay.offsetWidth;
            strikeOverlay.classList.add('strike-overlay--visible');
            clearTimeout(strikeOverlayTimer);
            strikeOverlayTimer = setTimeout(() => {
                strikeOverlay.classList.remove('strike-overlay--visible');
                strikeOverlay.setAttribute('aria-hidden', 'true');
            }, 1400);
        } else if (gameState.strikes === 0) {
            strikeOverlay.classList.remove('strike-overlay--visible');
            strikeOverlay.setAttribute('aria-hidden', 'true');
        }
        renderedStrikes = gameState.strikes;
    }

    // ================== STORAGE ==================
    function loadQuestions() {
        const local = localStorage.getItem('mexicanos_custom_questions');
        try {
            const saved = local ? JSON.parse(local) : [];
            const valid = Array.isArray(saved) && saved.every(question =>
                typeof question.text === 'string' &&
                Array.isArray(question.answers) &&
                question.answers.length > 0 &&
                question.answers.length <= 8 &&
                question.answers.every(answer =>
                    typeof answer.text === 'string' &&
                    Number.isInteger(answer.points) &&
                    answer.points >= 0 &&
                    answer.points <= 999
                )
            );
            if (valid) {
                gameState.questions = [...defaultQuestions, ...saved];
                return;
            }
        } catch {
            localStorage.removeItem('mexicanos_custom_questions');
        }

        gameState.questions = [...defaultQuestions];
        saveQuestionsToStorage();
    }

    function loadUsedQuestions() {
        try {
            const used = JSON.parse(sessionStorage.getItem('mexicanos_used_questions') || '[]');
            gameState.usedQuestionIndexes = Array.isArray(used)
                ? used.filter(index => Number.isInteger(index) && index >= 0 && index < gameState.questions.length)
                : [];
        } catch {
            gameState.usedQuestionIndexes = [];
            sessionStorage.removeItem('mexicanos_used_questions');
        }
    }

    function loadTeams() {
        try {
            const saved = JSON.parse(localStorage.getItem('mexicanos_teams') || 'null');
            if (typeof saved?.team1Name === 'string' && saved.team1Name.trim()) gameState.team1Name = saved.team1Name.slice(0, 40);
            if (typeof saved?.team2Name === 'string' && saved.team2Name.trim()) gameState.team2Name = saved.team2Name.slice(0, 40);
            const validScore = value => Number.isInteger(value) && value >= 0 && value <= 99999;
            if (validScore(saved?.team1Score)) gameState.team1Score = saved.team1Score;
            if (validScore(saved?.team2Score)) gameState.team2Score = saved.team2Score;
        } catch {
            localStorage.removeItem('mexicanos_teams');
        }
    }

    function saveTeams() {
        try {
            localStorage.setItem('mexicanos_teams', JSON.stringify({
                team1Name: gameState.team1Name,
                team2Name: gameState.team2Name,
                team1Score: gameState.team1Score,
                team2Score: gameState.team2Score
            }));
        } catch { }
    }

    function saveQuestionsToStorage() {
        localStorage.setItem('mexicanos_custom_questions', JSON.stringify(gameState.questions.slice(defaultQuestions.length)));
    }
});
