import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const js = readFileSync(new URL('./script.js', import.meta.url), 'utf8');
const questionsJs = readFileSync(new URL('./questions.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('./styles.css', import.meta.url), 'utf8');
assert.ok(existsSync(new URL('./icon.jpg', import.meta.url)), 'Falta el icono icon.jpg');

assert.doesNotThrow(() => new Function(js), 'script.js debe tener sintaxis válida');
assert.doesNotThrow(() => new Function(questionsJs), 'questions.js debe tener sintaxis válida');

const questionWindow = {};
new Function('window', questionsJs)(questionWindow);
const { normal: defaultQuestions } = questionWindow.QUESTION_BANK;

function functionSource(name) {
    const start = js.indexOf(`function ${name}(`);
    assert.notEqual(start, -1, `Falta la función ${name}`);
    const bodyStart = js.indexOf('{', start);
    let depth = 0;
    for (let index = bodyStart; index < js.length; index++) {
        if (js[index] === '{') depth++;
        if (js[index] === '}' && --depth === 0) return js.slice(start, index + 1);
    }
    assert.fail(`La función ${name} no está balanceada`);
}

assert.equal(defaultQuestions.length, 40, 'Debe haber exactamente 40 preguntas normales');
assert.ok(defaultQuestions.every(question => {
    const points = question.answers.map(answer => answer.points);
    return question.answers.length >= 4 && question.answers.length <= 8 &&
        points.every((value, index) => index === 0 || value <= points[index - 1]) &&
        points.reduce((total, value) => total + value, 0) <= 100;
}), 'Cada pregunta debe tener de 4 a 8 respuestas, ordenadas de mayor a menor y sumar 100 o menos');
assert.equal(new Set(defaultQuestions.map(question => question.text)).size, defaultQuestions.length, 'No debe haber preguntas repetidas');

assert.equal(questionWindow.QUESTION_BANK.wildcard, undefined, 'Ya no debe haber preguntas de comodín');

const htmlIds = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(htmlIds).size, htmlIds.length, 'Los id del HTML deben ser únicos');

const staticIdReferences = [...js.matchAll(/getElementById\('([^'$]+)'\)/g)].map(match => match[1]);
for (const id of new Set(staticIdReferences)) {
    assert.ok(htmlIds.includes(id), `Falta el elemento #${id} usado por script.js`);
}

assert.equal((html.match(/<div\b/g) || []).length, (html.match(/<\/div>/g) || []).length, 'Las etiquetas div deben estar balanceadas');
assert.equal((css.match(/{/g) || []).length, (css.match(/}/g) || []).length, 'Las llaves de styles.css deben estar balanceadas');
assert.doesNotMatch(html, /\sonclick=/, 'Los eventos deben enlazarse desde script.js');
assert.match(html, /<link rel="icon" type="image\/jpeg" href="icon\.jpg">/);
assert.ok(html.indexOf('src="questions.js"') < html.indexOf('src="script.js"'), 'El banco debe cargar antes que la lógica');
assert.match(js, /window\.QUESTION_BANK\.normal/);
assert.doesNotMatch(js, /Menciona un dato que se pregunta en un censo/, 'Las preguntas no deben vivir en script.js');
assert.match(js, /document\.title = `100 Mexicanos Dijeron ·/);
assert.match(html, /id="strike-overlay"/);
assert.match(js, /'X'\.repeat\(gameState\.strikes\)/);
assert.match(css, /\.answer-card--very-long/);
assert.match(css, /-webkit-line-clamp:\s*2/);
assert.doesNotMatch(html, /tournament|wildcard|comod/i, 'No debe quedar rastro del torneo ni de los comodines');
assert.doesNotMatch(js, /tournament|wildcard/i, 'La lógica no debe incluir torneo ni comodines');
assert.match(html, /id="team1-name-input"/);
assert.match(html, /id="team2-name-input"/);
assert.match(js, /BOARD_SLOTS = 8/);
assert.match(js, /function setScore\(team, value\)/, 'Debe poder ajustarse el puntaje a mano');
assert.match(html, /data-adjust-team="1"/);
assert.match(html, /data-adjust-team="2"/);
assert.match(html, /id="team1-score-input"/);
assert.match(html, /id="team2-score-input"/);
assert.match(css, /\.board-bulbs/);
assert.match(js, /createElement\('button'\)/);
assert.match(css, /\.control-card/);
assert.match(js, /function undoLastPoints\(\)/);
assert.match(js, /usedQuestionIndexes\.includes\(index\)/);
assert.match(js, /function loadUsedQuestions\(\)/);
assert.match(css, /\.question-item--used::after/);
assert.match(js, /function resetStoredDataOnce\(\)/);
assert.match(js, /removeItem\('mexicanos_questions'\)/);
assert.match(js, /mexicanos_custom_questions/);
assert.match(js, /removeItem\('mexicanos_used_questions'\)/);
assert.match(js, /function resetRoundState\(/);
assert.match(html, /id="operator-status"[^>]*aria-live="polite"/);
console.log(`OK: sintaxis, ${htmlIds.length} elementos, tablero y panel verificados.`);
