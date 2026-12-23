import test from 'node:test';
import assert from 'node:assert/strict';
import {
  checkClaraContradiction,
  checkMartaCipherAnswer,
  checkPlanRoom07,
  checkResearchPassword,
  countSolvedPuzzles,
  createInitialProgress,
  extractMartaCipher,
  isRoom07LookupValid,
  markDocDiscovered,
  markPuzzleSolved,
  normalizeRoute,
  parseStoredProgress,
  recordFinalChoice,
  setHeleneInterpretation,
} from './archiveLogic';

test('normalizeRoute handles standard, html-suffixed, hash, hidden, and 404 paths', () => {
  assert.equal(normalizeRoute(''), '/');
  assert.equal(normalizeRoute('/'), '/');
  assert.equal(normalizeRoute('#/about'), '/about');
  assert.equal(normalizeRoute('/index.html'), '/');
  assert.equal(normalizeRoute('/documents/clara.html'), '/documents/clara');
  assert.equal(normalizeRoute('/archive/room07.html'), '/archive/room07');
  assert.equal(normalizeRoute('/room-07'), '/room-07');
  assert.equal(normalizeRoute('/visitor'), '/visitor');
  assert.equal(normalizeRoute('/non-existent-doc'), '/404');
});

test('extractMartaCipher produces exact target phrase 記憶は誰のもの', () => {
  assert.equal(extractMartaCipher(), '記憶は誰のもの');
});

test('puzzle validators enforce exact expected answers', () => {
  assert.equal(isRoom07LookupValid('/archive/room07'), true);
  assert.equal(isRoom07LookupValid('room07'), true);
  assert.equal(isRoom07LookupValid('A-0007'), true);
  assert.equal(isRoom07LookupValid('/documents/clara'), false);

  assert.equal(checkClaraContradiction('1898-02-04'), true);
  assert.equal(checkClaraContradiction('1897-10-11'), false);
  assert.equal(checkClaraContradiction('', '1898年2月'), true);
  assert.equal(checkClaraContradiction('', '1897年'), false);

  assert.equal(checkMartaCipherAnswer('記憶は誰のもの'), true);
  assert.equal(checkMartaCipherAnswer('「記憶は誰のもの」'), true);
  assert.equal(checkMartaCipherAnswer('記憶は私のもの'), false);

  assert.equal(checkPlanRoom07('room-07-void'), true);
  assert.equal(checkPlanRoom07('room-03'), false);

  assert.equal(checkResearchPassword('happiness'), true);
  assert.equal(checkResearchPassword('  HAPPINESS '), true);
  assert.equal(checkResearchPassword('HAPPY'), false);
});

test('progress state transitions and persistence parser work cleanly', () => {
  let state = createInitialProgress();
  assert.equal(countSolvedPuzzles(state), 0);

  state = markDocDiscovered(state, 'A-0003');
  state = markDocDiscovered(state, 'A-0003');
  assert.deepEqual(state.discoveredDocs, ['A-0003']);

  state = markPuzzleSolved(state, 'claraContradiction');
  state = markPuzzleSolved(state, 'researchUnlocked');
  state = setHeleneInterpretation(state, 'undetermined');
  assert.equal(countSolvedPuzzles(state), 3);
  assert.equal(state.heleneInterpretation, 'undetermined');

  state = recordFinalChoice(state, 'right', '2026-12-23T00:00:00.000Z');
  assert.equal(state.visitedRoom07, true);
  assert.equal(state.finalChoice, 'right');

  const restored = parseStoredProgress(JSON.stringify(state));
  assert.deepEqual(restored, state);

  const fallback = parseStoredProgress('{invalid-json');
  assert.deepEqual(fallback, createInitialProgress());
});
