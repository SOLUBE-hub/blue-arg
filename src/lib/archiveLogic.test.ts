import test from 'node:test';
import assert from 'node:assert/strict';
import {
  checkStage1,
  checkStage2,
  checkStage3,
  checkStage4,
  checkStage5,
  checkStage6,
  checkStage7,
  countClearedStages,
  createInitialStateV3,
  extractMartaCipherByWrongOrder,
  extractMartaCipherChronological,
  getActiveEffects,
  getNarrativePhase,
  markStageCleared,
  normalizeRoute,
  parseStoredStateV3,
  recordVisit,
  setFinalEndingChoice,
} from './archiveLogic';

test('normalizeRoute maps all Ver.3.0 archive pages and legacy aliases cleanly', () => {
  assert.equal(normalizeRoute('/'), '/');
  assert.equal(normalizeRoute('#/people.html'), '/people');
  assert.equal(normalizeRoute('/preservation'), '/preservation');
  assert.equal(normalizeRoute('/archive/photographs'), '/archive/photographs');
  assert.equal(normalizeRoute('/archive/correspondence'), '/archive/correspondence');
  assert.equal(normalizeRoute('/archive/architecture'), '/archive/architecture');
  assert.equal(normalizeRoute('/archive/medical'), '/archive/medical');
  assert.equal(normalizeRoute('/archive/inventory'), '/archive/inventory');
  assert.equal(normalizeRoute('/documents/plan-a'), '/documents/plan-a');
  assert.equal(normalizeRoute('/documents/plan-b'), '/documents/plan-b');
  assert.equal(normalizeRoute('/documents/plan-c'), '/documents/plan-c');
  assert.equal(normalizeRoute('/documents/alber-note'), '/documents/alber-note');
  assert.equal(normalizeRoute('/documents/edward-report'), '/documents/edward-report');
  assert.equal(normalizeRoute('/documents/helene-letter'), '/documents/helene-letter');
  assert.equal(normalizeRoute('/research/overview'), '/research/overview');
  assert.equal(normalizeRoute('/research/subjects'), '/research/subjects');
  assert.equal(normalizeRoute('/research/observations'), '/research/observations');
  assert.equal(normalizeRoute('/research/restricted'), '/research/restricted');
  assert.equal(normalizeRoute('/access-log'), '/access-log');
  assert.equal(normalizeRoute('/room-07'), '/room-07');
  assert.equal(normalizeRoute('/visitor'), '/visitor');
  assert.equal(normalizeRoute('/unknown-path'), '/404');
});

test('Stage 3 composite cipher yields EAST chronologically and ATES under wrong registry order', () => {
  assert.equal(extractMartaCipherChronological(), 'EAST');
  assert.equal(extractMartaCipherByWrongOrder(), 'ATES');
});

test('all 8 stage validators strictly verify expected solutions', () => {
  assert.equal(checkStage1('A-0007'), true);
  assert.equal(checkStage1('A-0006'), false);

  assert.equal(checkStage2('1898-02-04'), true);
  assert.equal(checkStage2('1897-10-11'), false);

  assert.equal(checkStage3('east'), true);
  assert.equal(checkStage3('ATES'), false);

  assert.equal(checkStage4('07'), true);
  assert.equal(checkStage4('06'), false);

  assert.equal(checkStage5('e-04'), true);
  assert.equal(checkStage5('C-01'), false);

  assert.equal(checkStage6('happiness'), true);
  assert.equal(checkStage6('TRUTH'), false);

  const s7Fail = checkStage7({ docId: 'A-0007', direction: 'WEST', roomNo: '07', subjectId: 'E-04' });
  assert.equal(s7Fail.valid, false);
  assert.equal(s7Fail.details.direction, false);

  const s7Pass = checkStage7({ docId: 'A-0007', direction: 'EAST', roomNo: '07', subjectId: 'E-04' });
  assert.equal(s7Pass.valid, true);
});

test('narrative phases, E01-E12 effects, and persistence transitions remain deterministic', () => {
  let state = createInitialStateV3();
  assert.equal(getNarrativePhase(state), 1);
  assert.equal(countClearedStages(state), 0);

  state = recordVisit(state, '/documents/clara');
  state = recordVisit(state, '/documents/marta');
  state = recordVisit(state, '/documents/medical-report');
  assert.equal(getActiveEffects(state).E01_claraShift, true);
  assert.equal(getActiveEffects(state).E02_photoCaptionAnomaly, true);

  state = markStageCleared(state, 's1');
  state = markStageCleared(state, 's2');
  assert.equal(getNarrativePhase(state), 2);
  assert.equal(getActiveEffects(state).E04_404Anomaly, true);

  state = markStageCleared(state, 's3');
  state = markStageCleared(state, 's4');
  assert.equal(getNarrativePhase(state), 3);
  assert.equal(getActiveEffects(state).E03_unlistedRoom07Link, true);
  assert.equal(getActiveEffects(state).E05_newsAnomaly, true);

  state = markStageCleared(state, 's5');
  state = markStageCleared(state, 's6');
  assert.equal(getNarrativePhase(state), 4);
  assert.equal(getActiveEffects(state).E08_claraRevisitLine, true);
  assert.equal(getActiveEffects(state).E09_edwardWarning, true);
  assert.equal(getActiveEffects(state).E07_authBanner, true);

  state = markStageCleared(state, 's7');
  assert.equal(getNarrativePhase(state), 5);
  assert.equal(getActiveEffects(state).E10_hideNavInRoom07, true);

  state = setFinalEndingChoice(state, 'save', '2026-12-23T03:00:00.000Z');
  assert.equal(countClearedStages(state), 8);
  assert.equal(getActiveEffects(state).E12_endingTailored, true);

  const restored = parseStoredStateV3(JSON.stringify(state));
  assert.deepEqual(restored, state);
});
