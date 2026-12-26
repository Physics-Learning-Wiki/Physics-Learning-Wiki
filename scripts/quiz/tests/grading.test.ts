import assert from "node:assert/strict";
import test from "node:test";

import {
  countProgress,
  describeSummary,
  reviewNeeds,
  gradeQuestion,
  gradeNumericAnswer,
  isAnswerComplete,
  isResponseEntered,
  makeResult,
  parseNumeric,
  summarizeConcepts,
  summarizeObjectives
} from "../src/grading.js";
import type { Question } from "../src/types.js";

test("numeric grading preserves tiny scales, finite extremes, exact units and scientific notation", () => {
  const expected = (value: number, tolerance: { type: "absolute" | "relative"; value: number }) => ({
    value,
    tolerance,
    unit: { required: true, canonical: "m", accepted: ["m", "metre"] }
  });
  assert.equal(
    gradeNumericAnswer(expected(1e-30, { type: "relative", value: 0.01 }), { value: "1.005e-30", unit: "metre" }),
    true
  );
  assert.equal(
    gradeNumericAnswer(expected(1e-30, { type: "relative", value: 0.01 }), { value: "1e-20", unit: "m" }),
    false
  );
  assert.equal(
    gradeNumericAnswer(expected(1e300, { type: "relative", value: 0.01 }), { value: "1.005e300", unit: "m" }),
    true
  );
  assert.equal(
    gradeNumericAnswer(expected(0, { type: "absolute", value: 1e-30 }), { value: "5e-31", unit: "m" }),
    true
  );
  assert.equal(gradeNumericAnswer(expected(1, { type: "absolute", value: 0 }), { value: "1e0", unit: "M" }), false);
  assert.equal(gradeNumericAnswer(expected(1, { type: "absolute", value: 0 }), { value: "1e309", unit: "m" }), false);
});

const base = {
  id: "q",
  version: 1,
  status: "published" as const,
  choiceOrder: "fixed" as const,
  topicIds: ["mechanics.dynamics"],
  conceptIds: ["concept-1"],
  objectiveIds: ["obj-1"],
  relatedPages: [],
  stemHtml: "",
  feedback: { correctHtml: "", incorrectHtml: "" },
  hintsHtml: [],
  solutionHtml: "",
  difficulty: 1,
  cognitiveLevel: "understand" as const,
  style: "conceptual" as const,
  assets: {},
  estimatedSeconds: 10
};

test("grades all supported answer kinds", () => {
  const single = { ...base, type: "single_choice", choices: [], answer: { choice: "A" } } as Question;
  const multiple = { ...base, type: "multiple_choice", choices: [], answer: { choices: ["A", "C"] } } as Question;
  const boolean = { ...base, type: "true_false", answer: { value: true } } as Question;
  const numeric = {
    ...base,
    type: "numeric",
    answer: { value: 10, tolerance: { type: "relative", value: 0.01 }, unit: { required: true, accepted: ["m"] } }
  } as Question;
  assert.equal(gradeQuestion(single, "A"), true);
  assert.equal(gradeQuestion(multiple, ["C", "A"]), true);
  assert.equal(gradeQuestion(boolean, true), true);
  assert.equal(gradeQuestion(numeric, { value: "10.05", unit: "m" }), true);
  assert.equal(gradeQuestion(numeric, { value: "10.05", unit: "cm" }), false);
});

test("numeric parser rejects expressions and non-finite values", () => {
  assert.equal(parseNumeric("1e2"), 100);
  assert.equal(parseNumeric("1/2"), null);
  assert.equal(parseNumeric("Infinity"), null);
});

test("numeric answers become complete only after a valid value and required unit", () => {
  const numeric = {
    ...base,
    type: "numeric",
    answer: { value: 4, tolerance: { type: "absolute", value: 0.01 }, unit: { required: true, accepted: ["m"] } }
  } as Question;
  assert.equal(isAnswerComplete(numeric, null), false);
  assert.equal(isAnswerComplete(numeric, { value: "10", unit: "" }), false);
  assert.equal(isAnswerComplete(numeric, { value: "1/2", unit: "m" }), false);
  assert.equal(isAnswerComplete(numeric, { value: "10", unit: "m" }), true);
  assert.equal(makeResult(numeric, { value: "10", unit: "" }, false).unanswered, true);
  assert.deepEqual(countProgress([numeric], { q: { value: "10", unit: "" } }, { q: true }), {
    answered: 0,
    unanswered: 1,
    uncertain: 1
  });
});

test("concept and objective summaries aggregate correctly", () => {
  const q1 = {
    ...base,
    id: "q1",
    type: "single_choice",
    answer: { choice: "A" },
    conceptIds: ["c1", "c2"],
    objectiveIds: ["o1"]
  } as unknown as Question;
  const q2 = {
    ...base,
    id: "q2",
    type: "single_choice",
    answer: { choice: "B" },
    conceptIds: ["c2"],
    objectiveIds: ["o2"]
  } as unknown as Question;

  const r1 = makeResult(q1, "A", false);
  const r2 = makeResult(q2, "wrong", true);

  const conceptSum = summarizeConcepts([r1, r2]);
  assert.equal(conceptSum["c1"].total, 1);
  assert.equal(conceptSum["c1"].correct, 1);
  assert.equal(conceptSum["c2"].total, 2);
  assert.equal(conceptSum["c2"].uncertain, 1);

  const objSum = summarizeObjectives([r1, r2]);
  assert.equal(objSum["o1"].total, 1);
  assert.equal(objSum["o2"].total, 1);
  assert.equal(objSum["o2"].uncertain, 1);
});

test("minimal draft question without feedback or metadata grades safely", () => {
  const draftQuestion: Question = {
    id: "q-draft",
    version: 1,
    status: "draft" as const,
    type: "single_choice" as const,
    choiceOrder: "fixed" as const,
    topicIds: [],
    conceptIds: [],
    objectiveIds: [],
    relatedPages: [],
    stemHtml: "<p>stem</p>",
    hintsHtml: [],
    solutionHtml: "sol",
    assets: {},
    choices: [
      { id: "A", contentHtml: "A" },
      { id: "B", contentHtml: "B" }
    ],
    answer: { choice: "A" }
  };
  assert.equal(gradeQuestion(draftQuestion, "A"), true);
  assert.equal(gradeQuestion(draftQuestion, "B"), false);
  const res = makeResult(draftQuestion, "A", false);
  assert.equal(res.correct, true);
});

test("self-assessed free responses require text and a rubric level", () => {
  const question = {
    ...base,
    id: "q-free",
    type: "free_response",
    response: { format: "plain_text", required: true, minChars: 5, maxChars: 100 },
    grading: {
      mode: "self_assessed",
      rubric: [
        { id: "partial", label: "部分掌握", points: 0.5 },
        { id: "complete", label: "基本掌握", points: 1 }
      ]
    },
    referenceAnswerHtml: "<p>参考答案</p>"
  } as unknown as Question;

  assert.equal(isAnswerComplete(question, { text: "太短", levelId: "complete" }), false);
  assert.equal(isAnswerComplete(question, { text: "完整答案内容", levelId: null }), false);
  assert.equal(isAnswerComplete(question, { text: "完整答案内容", levelId: "partial" }), true);
  const result = makeResult(question, { text: "完整答案内容", levelId: "partial" }, false);
  assert.equal(result.evaluation?.mode, "self_assessed");
  assert.equal(result.evaluation?.score, 0.5);
  assert.equal(result.correct, false);
  assert.equal(result.unanswered, false);
});

test("isResponseEntered distinguishes valid text from rubric selection", () => {
  const question = {
    ...base,
    id: "q-free",
    type: "free_response",
    response: { format: "plain_text", required: true, minChars: 5, maxChars: 100 },
    grading: {
      mode: "self_assessed",
      rubric: [
        { id: "partial", label: "部分掌握", points: 0.5 },
        { id: "complete", label: "基本掌握", points: 1 }
      ]
    },
    referenceAnswerHtml: "<p>参考答案</p>"
  } as unknown as Question;

  assert.equal(isResponseEntered(question, null), false);
  assert.equal(isResponseEntered(question, { text: "太短", levelId: null }), false);
  assert.equal(isResponseEntered(question, { text: "完整答案内容", levelId: null }), true);
  assert.equal(isResponseEntered(question, { text: "完整答案内容", levelId: "complete" }), true);

  const progEntered = countProgress([question], { "q-free": { text: "完整答案内容", levelId: null } }, {}, "entered");
  assert.equal(progEntered.answered, 1);
  assert.equal(progEntered.unanswered, 0);

  const progComplete = countProgress([question], { "q-free": { text: "完整答案内容", levelId: null } }, {}, "complete");
  assert.equal(progComplete.answered, 0);
  assert.equal(progComplete.unanswered, 1);
});

test("review priorities distinguish self ratings, answers, omissions and explicit doubts", () => {
  const q = {
    ...base,
    type: "free_response",
    response: { format: "plain_text", required: true },
    grading: {
      mode: "self_assessed",
      rubric: [
        { id: "full", label: "完整", points: 2 },
        { id: "partial", label: "部分", points: 1 }
      ]
    }
  } as Question;
  const full = makeResult(q, { text: "proof", levelId: "full" }, false);
  const partial = makeResult(q, { text: "step", levelId: "partial" }, false);
  const summary = summarizeObjectives([full])["obj-1"];
  assert.equal(describeSummary(summary), "1 题自评（1 题满档）");
  assert.equal(reviewNeeds(summary).reason, "");
  assert.equal(reviewNeeds(summarizeObjectives([{ ...full, uncertain: true }])["obj-1"]).reason, "主动标疑");
  const mixed = summarizeObjectives([
    full,
    partial,
    makeResult(q, null, false),
    makeResult({ ...base, type: "true_false", answer: { value: true } }, false, false)
  ])["obj-1"];
  assert.deepEqual(reviewNeeds(mixed), { count: 3, reason: "客观题答错、自评未满档、未作答" });
  assert.equal(describeSummary(mixed), "0 / 1 自动正确 · 2 题自评（1 题满档） · 1 题未答");
});
