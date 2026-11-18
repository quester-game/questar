const assert = require("node:assert/strict");
const { test } = require("node:test");

global.window = globalThis;
require("../learning-content.js");

const catalog = globalThis.QUESTAR_LEARNING;

test("the catalog gives every grade separate BASA and BILANG paths", () => {
  assert.deepEqual(catalog.grades, [7, 8, 9, 10, 11, 12]);
  for (const grade of catalog.grades) {
    assert.equal(catalog.getTopics(grade, "basa").length, 1, `Grade ${grade} BASA`);
    assert.ok(catalog.getTopics(grade, "bilang").length > 0, `Grade ${grade} BILANG`);
  }
  assert.deepEqual(catalog.getSubjects(12).sort(), ["Chemistry", "Physics"]);
  assert.equal(catalog.getTopics(11, "bilang").some((topic) => topic.subject), false);
});

test("every grade, topic, and difficulty has a complete reviewer and valid four-choice quiz", () => {
  for (const topic of catalog.catalog) {
    assert.ok(topic.topicList.length > 0, `${topic.id} curriculum topics`);
    for (const difficulty of catalog.difficulties) {
      const lesson = catalog.getLesson(topic, difficulty);
      assert.equal(lesson.difficulty, catalog.levelInfo[difficulty].label);
      assert.ok(lesson.objectives.length >= 3, `${topic.id}/${difficulty} objectives`);
      assert.ok(lesson.introduction && lesson.explanation && lesson.example && lesson.realLife);
      assert.ok(lesson.keyTerms.length >= 3 && lesson.commonMistakes.length >= 2);

      const questions = catalog.buildQuestions(topic, difficulty);
      assert.equal(questions.length, 3, `${topic.id}/${difficulty} quiz size`);
      for (const question of questions) {
        assert.ok(question.prompt && question.explanation, `${topic.id}/${difficulty} question explanation`);
        assert.equal(question.choices.length, 4);
        assert.equal(new Set(question.choices.map((choice) => choice.label)).size, 4);
        assert.ok(question.choices.some((choice) => choice.id === question.correctId && choice.label === question.correctAnswer));
      }
    }
  }
});

test("difficulty levels change reading texts and math questions", () => {
  for (const topic of catalog.catalog) {
    if (topic.mode === "basa") {
      assert.equal(new Set(catalog.difficulties.map((level) => catalog.getReadingPassage(topic, level))).size, 3, topic.id);
    } else {
      const banks = catalog.difficulties.map((level) => catalog.buildQuestions(topic, level).map((question) => question.prompt).join("|"));
      assert.equal(new Set(banks).size, 3, topic.id);
    }
  }
});

test("representative mathematical answers match their worked solutions", () => {
  const expectedAnswers = [
    ["integer-operations", "easy", ["3", "-1", "-11"]],
    ["quadratic-equations", "medium", ["x = 2 or x = 5", "x = -3 or x = 4", "x = -1 or x = 6"]],
    ["circle-geometry", "hard", ["30", "40", "45"]],
    ["gas-laws", "hard", ["1", "8", "4"]],
    ["measurement-and-statistics", "medium", ["250", "4.3", "0.16"]]
  ];
  for (const [topicId, difficulty, expected] of expectedAnswers) {
    const topic = catalog.catalog.find((item) => item.id === topicId);
    assert.ok(topic, topicId);
    assert.deepEqual(catalog.buildQuestions(topic, difficulty).map((question) => question.correctAnswer), expected, topicId);
  }
});
