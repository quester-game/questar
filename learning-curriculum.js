(() => {
  "use strict";

  const gradeNames = Array.from({ length: 6 }, (_, index) => `Grade ${index + 7}`);
  const difficulties = {
    easy: { label: "Easy", reward: 6, guidance: "Guided examples and direct clues" },
    medium: { label: "Medium", reward: 10, guidance: "Moderate reasoning with less guidance" },
    hard: { label: "Hard", reward: 16, guidance: "Advanced analysis and minimal hints" }
  };

  const basaTopics = {
    "Grade 7": ["Informational texts", "Author's purpose", "Main ideas and supporting details", "Summarizing", "Text organization"],
    "Grade 8": ["Central message", "Inferred meaning", "Character and situation analysis", "Context and clues", "Author's intended message"],
    "Grade 9": ["Text-to-self connections", "Fact and opinion", "Claims and evidence", "Argument evaluation", "Truthfulness and credibility"],
    "Grade 10": ["Argument evaluation", "Bias", "Persuasive language", "Fact-checking", "Source credibility"],
    "Grade 11": ["21st-century literature", "Theme and character", "Figurative language", "Author's perspective", "Literature and society"],
    "Grade 12": ["Academic reading", "Critical claims and evidence", "Synthesis", "Comparing sources", "Assumptions and implications"]
  };

  const bilangTopics = {
    "Grade 7": ["Data collection", "Tables and graphs", "Integer operations", "One-variable equations", "Multi-step equations"],
    "Grade 8": ["Linear equations", "Variables on both sides", "Simple probability", "Sample spaces", "Real-life probability"],
    "Grade 9": ["Quadratic expressions", "Quadratic functions", "Solving quadratics", "Quadratic graphs", "Quadratic applications"],
    "Grade 10": ["Circle chords", "Circle tangents", "Circle angles", "Compound probability", "Real-life probability"],
    "Grade 11": ["Mean, median, and mode", "Variance", "Standard deviation", "Probability distributions", "Statistical interpretation"],
    "Grade 12": ["Chemistry: Avogadro's Law", "Chemistry: Combined Gas Law", "Chemistry: Ideal Gas Law", "Physics: Unit conversion", "Physics: Mean and standard deviation"]
  };

  function clampGrade(grade) {
    return gradeNames.includes(grade) ? grade : "Grade 7";
  }

  function gradeNumber(grade) {
    return Number(String(clampGrade(grade)).replace(/\D/g, "")) || 7;
  }

  function escapeText(value) {
    return String(value ?? "");
  }

  function shuffled(items) {
    const result = items.slice();
    for (let index = result.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(Math.random() * (index + 1));
      [result[index], result[swap]] = [result[swap], result[index]];
    }
    return result;
  }

  function uniqueChoices(correct, distractors) {
    const values = [correct];
    for (const value of distractors) {
      if (String(value) !== String(correct) && !values.includes(value)) values.push(value);
      if (values.length === 4) break;
    }
    while (values.length < 4) values.push(`Not applicable (${values.length})`);
    return shuffled(values);
  }

  function reviewer(mode, grade, difficulty, topic) {
    const level = gradeNumber(grade);
    const difficultyInfo = difficulties[difficulty];
    if (mode === "basa") {
      const title = `${topic}: ${grade} Reading Guide`;
      const objective = `Learn to use textual evidence to analyze "${topic}" accurately at ${difficultyInfo.label.toLower} difficulty.`;
      const introduction = `${difficultyInfo.guidance}. At Grade ${level}, reading is strongest when a reader identifies what the text says, what it suggests, and why the evidence supports that interpretation.`;
      const explanation = `First identify the purpose or form of the text. Then locate the exact words or details that answer the question. Finally, connect the evidence to a clear conclusion without adding an idea that the passage does not support.`;
      const passage = difficulty === "easy"
        ? `The barangay science club measured water from two nearby fountains. It recorded clean containers, clear labels, and the time of each measurement. The first note says that the west fountain looked clear. The second note says both fountains were checked before noon. The club plans to make a short report for next week's meeting.`
        : difficulty === "medium"
          ? `For its monthly report, the barangay science club compared two fountains. Students recorded appearance, collection time, and container type, while the adviser warned them not to conclude that clear water was always safe. The data showed that both fountains looked clear and were checked before noon. Because appearance and laboratory information answered different questions, the club kept both kinds of evidence separate.`
          : `A barangay science club's monthly report compared two water stations. The researchers documented collection conditions and the limits of visual observation, yet their brief used "clear" as if it meant "safe." A careful reader must distinguish the recorded observation from the unsupported conclusion and examine whether the report has enough evidence for the claim it presents.`;
      const terms = {
        "Informational texts": "Text that explains facts or ideas",
        "Central message": "The main idea the writer wants the reader to understand",
        "Claim": "A statement that may require evidence",
        "Synthesis": "Combining information from multiple sources",
        "Symbolism": "A detail used to suggest a larger idea"
      };
      const keyTerm = Object.entries(terms).find(([name]) => topic.toLowerCase().includes(name.toLower()))?.[1] || "Textual evidence: a detail that supports an interpretation";
      return {
        title, grade, mode: "BASA", difficulty: difficultyInfo.label, objective,
        introduction, explanation, passage, keyTerm,
        steps: [
          "Read the text once for the overall idea.",
          "Mark details that directly relate to the question.",
          "Choose the interpretation supported by the details.",
          "Explain why an alternative answer is less accurate."
        ],
        example: `In the passage, "the club plans to make a short report" suggests the purpose is to communicate observations. The time, container, and appearance details are supporting evidence.`,
        mistakes: "A common mistake is choosing an answer that is reasonable in real life but is not supported by the passage.",
        recap: `At ${grade}, support every analysis of "${topic}" with the clearest available textual evidence.`,
        practice: generateBasaQuestions(grade, difficulty, topic)
      };
    }

    const topicLower = topic.toLowerCase();
    let formula = "Use the correct operation or relationship before substituting values.";
    let explanation = "Identify the known values, choose the formula, substitute carefully, and check units.";
    if (topicLower.includes("avogadro")) formula = "V₁/n₁ = V₂/n₂";
    else if (topicLower.includes("combined")) formula = "(P₁V₁)/T₁ = (P₂V₂)/T₂";
    else if (topicLower.includes("ideal")) formula = "PV = nRT";
    else if (topicLower.includes("linear")) formula = "ax + b = c";
    else if (topicLower.includes("quadratic")) formula = "ax² + bx + c = 0";
    else if (topicLower.includes("probability")) formula = "P(event) = favorable outcomes / total outcomes";
    else if (topicLower.includes("standard deviation")) formula = "Population standard deviation: √(Σ(x−μ)²/N)";
    else if (topicLower.includes("mean")) formula = "Mean = sum of values / number of values";
    else if (topicLower.includes("integer")) formula = "Subtracting a negative is equivalent to adding";
    else if (topicLower.includes("unit")) formula = "Multiply by a conversion factor equal to 1";
    else if (topicLower.includes("circle")) formula = "Inscribed angle = ½ the intercepted arc";

    return {
      title: `${topic}: ${grade} Practice Guide`,
      grade, mode: "BILANG", difficulty: difficultyInfo.label,
      objective: `Solve ${topic} problems accurately with grade-appropriate reasoning.`,
      introduction: `${difficultyInfo.guidance}. This lesson builds computation and explanation skills step by step.`,
      explanation, formula,
      steps: [
        "Identify the known quantities and required answer.",
        "Choose the formula or relationship.",
        "Substitute values and keep units consistent.",
        "Calculate, estimate, and verify that the answer is reasonable."
      ],
      example: formulaExample(topic, difficulty),
      mistakes: "Common mistakes include changing a sign, using inconsistent units, and substituting a value without checking what the symbol represents.",
      recap: `For "${topic}", show the formula, substitution, calculation, and a unit or interpretation when applicable.`,
      passage: "",
      practice: {
        passage: "",
        questions: generateMathQuestions(grade, difficulty, topic)
      }
    };
  }

  function formulaExample(topic, difficulty) {
    const lower = topic.toLowerCase();
    if (lower.includes("avogadro")) return "A gas with n₁ = 1 mol and V₁ = 24 L becomes n₂ = 2 mol. V₂ = (24 × 2)/1 = 48 L.";
    if (lower.includes("combined")) return "Given P₁ = 2 atm, V₁ = 3 L, T₁ = 300 K, and P₂ = 1 atm, T₂ = 300 K: V₂ = P₁V₁T₂/(T₁P₂) = 6 L.";
    if (lower.includes("ideal")) return "For P = 2 atm, V = 4 L, n = 0.2 mol, and R = 0.0821 L·atm/mol·K: T = PV/(nR) ≈ 487 K.";
    if (lower.includes("linear")) return "Solve 3x + 5 = 20: subtract 5 to obtain 3x = 15, then divide by 3 to get x = 5.";
    if (lower.includes("quadratic")) return "For x² − 5x + 6 = 0, factor into (x−2)(x−3)=0, so x = 2 or x = 3.";
    if (lower.includes("probability")) return "A bag has 3 red and 5 blue marbles. P(red) = 3/8.";
    if (lower.includes("standard deviation")) return "For [2, 4, 6], the mean is 4 and the population standard deviation is √(8/3) ≈ 1.63.";
    if (lower.includes("unit")) return "To convert 2.5 km to metres, multiply by 1000 m/1 km, giving 2500 m.";
    if (lower.includes("circle")) return "If an intercepted arc measures 80°, an inscribed angle in that arc measures 40°.";
    return difficulty === "easy"
      ? "Read the information, identify the operation, substitute, and check the answer."
      : "Break the problem into quantities, apply the relationship, and verify the result in context.";
  }

  function generateBasaQuestions(grade, difficulty, topic) {
    const level = gradeNumber(grade);
    const skill = topic;
    const pass = difficulty === "easy"
      ? "Mina joined a school group that organizes donated books. Each book was checked for torn pages, then placed on a labeled shelf."
      : difficulty === "medium"
        ? "Mina joined a school group that organizes donated books. The group first sorted books by subject and then recorded unreadable pages. Their adviser noted that popular titles did not necessarily make the clearest donation choices."
        : "Mina joined a school group evaluating donated books. Although a popular title attracted attention, the group prioritized usable condition, subject relevance, and accurate information. Mina cautioned that a large number of donations could hide quality problems.";

    const easyQuestion = {
      prompt: "What did the group in the passage do first?",
      choices: ["It checked the books for torn pages", "It gave every book to a student", "It threw away the labels", "It canceled the project"],
      answer: 0,
      explanation: "The passage directly states that the books were checked before shelving."
    };
    const mediumQuestion = {
      prompt: `Which detail best supports a conclusion about ${skill.toLowerCase()}?`,
      choices: ["The group recorded unreadable pages and checked relevance", "Mina liked the color of the shelves", "Every student brought one book", "The meeting lasted one hour"],
      answer: 0,
      explanation: "Recording condition and relevance gives evidence for how the group made decisions."
    };
    const hardQuestion = {
      prompt: "What interpretation is best supported by Mina's caution?",
      choices: ["Quantity alone may conceal problems with quality", "Popular books are always unsuitable", "Quality should be ignored", "The donation count should never be recorded"],
      answer: 0,
      explanation: "Mina warns that many donations do not by themselves prove that the books are useful or accurate."
    };

    const questions = [
      difficulty === "easy" ? easyQuestion : difficulty === "medium" ? mediumQuestion : hardQuestion,
      {
        prompt: difficulty === "hard" ? "Which statement would provide the strongest opposing evidence?" :
          difficulty === "medium" ? "What detail would best weaken a claim that popularity equals usefulness?" :
          `What is the clearest purpose of studying ${skill}?`,
        choices: difficulty === "hard"
          ? ["A quality check showing many popular books were damaged", "Mina's preference for one shelf", "The meeting date", "The school's color scheme"]
          : ["A book was unsuitable despite being popular", "The shelves were clean", "The group met weekly", "Mina was in Grade 7"],
        answer: difficulty === "hard" ? 0 : 0,
        explanation: "The strongest response uses relevant evidence from or about the books rather than unrelated details."
      },
      {
        prompt: `Which question should a ${grade} student ask when analyzing this text?`,
        choices: [
          "What evidence supports the interpretation?",
          "Which color is most fashionable?",
          "How can the passage be made longer?",
          "Which character has the most coins?"
        ],
        answer: 0,
        explanation: "Text analysis depends on evidence and the relationship between details and conclusions."
      },
      {
        prompt: difficulty === "easy"
          ? "Which detail is most directly stated?"
          : "Which conclusion requires the reader to combine more than one clue?",
        choices: difficulty === "easy"
          ? ["The books were checked for torn pages", "Mina planned to hide the books", "The adviser disliked reading", "A donation was guaranteed to be accurate"]
          : ["Quality and relevance must both be considered", "One student owns every book", "The shelf is made of wood", "Books cannot be donated"],
        answer: 0,
        explanation: difficulty === "easy"
          ? "The detail is explicitly stated in the passage."
          : "The conclusion is supported by the attention to condition, subject relevance, and quality."
      }
    ];

    return {
      passage: pass,
      questions: questions.map((item, index) => {
        const choices = uniqueChoices(item.choices[item.answer], item.choices.filter((_, choiceIndex) => choiceIndex !== item.answer));
        const correctLabel = item.choices[item.answer];
        return {
          id: `basa-${grade.replace(/\s/g, "-").toLowerCase()}-${difficulty}-${skill.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-${index + 1}`,
          prompt: item.prompt,
          choices: choices.map((label, choiceIndex) => ({ id: `c${choiceIndex + 1}`, label })),
          correctId: `c${choices.indexOf(correctLabel) + 1}`,
          explanation: item.explanation
        };
      })
    };
  }

  function generateMathQuestions(grade, difficulty, topic) {
    const gradeNo = gradeNumber(grade);
    const lower = topic.toLowerCase();
    let template = [];

    if (lower.includes("avogadro")) template = gasAvogadro(difficulty);
    else if (lower.includes("combined")) template = gasCombined(difficulty);
    else if (lower.includes("ideal")) template = gasIdeal(difficulty);
    else if (lower.includes("unit conversion") || lower.includes("physical quantities")) template = unitProblems(difficulty);
    else if (lower.includes("standard deviation") || lower.includes("mean")) template = statisticsProblems(difficulty);
    else if (lower.includes("quadratic")) template = quadraticProblems(difficulty);
    else if (lower.includes("probability") || lower.includes("sample space")) template = probabilityProblems(difficulty);
    else if (lower.includes("linear") || lower.includes("variable")) template = linearProblems(difficulty);
    else if (lower.includes("standard deviation") || lower.includes("variance")) template = statisticsProblems(difficulty);
    else if (lower.includes("circle")) template = circleProblems(difficulty);
    else if (lower.includes("integer")) template = integerProblems(difficulty);
    else if (lower.includes("equation")) template = linearProblems(difficulty);
    else if (lower.includes("tables") || lower.includes("graph") || lower.includes("data")) template = dataProblems(difficulty);
    else template = generalMathProblems(difficulty, gradeNo);

    return template.map((item, index) => ({
      id: `bilang-${grade.replace(/\s/g, "-").toLowerCase()}-${difficulty}-${topic.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-${index + 1}`,
      prompt: item.prompt,
      choices: item.choices.map((label, choiceIndex) => ({ id: `c${choiceIndex + 1}`, label: String(label) })),
      correctId: `c${item.choices.indexOf(item.answer) + 1}`,
      explanation: item.explanation
    }));
  }

  function problem(prompt, answer, alternatives, explanation) {
    const choices = uniqueChoices(answer, alternatives);
    return { prompt, answer, choices, explanation };
  }

  function integerProblems(difficulty) {
    return difficulty === "easy"
      ? [problem("What is −6 + 10?", "4", ["−16", "−4", "16"], "Starting at −6 and moving 10 units gives 4."),
         problem("What is 7 − 12?", "−5", ["5", "−19", "19"], "12 minus 7 is 5, but the result has the sign of the larger value."),
         problem("What is −3 − 4?", "−7", ["1", "−1", "7"], "Add the magnitudes of two negative values: −3−4 = −7."),
         problem("What is (−2) × 5?", "−10", ["10", "−7", "3"], "A negative times a positive is negative.")]
      : difficulty === "medium"
        ? [problem("What is −4 − (−9)?", "5", ["−13", "−5", "13"], "Subtracting −9 is the same as adding 9."),
           problem("What is (−3) × (−6)?", "18", ["−18", "−9", "9"], "The product of two negative integers is positive."),
           problem("What is 24 ÷ (−6)?", "−4", ["4", "−30", "30"], "A positive divided by a negative is negative."),
           problem("What is −12 + 5 − 3?", "−10", ["−20", "4", "10"], "−12 + 5 = −7, then −7 − 3 = −10.")]
        : [problem("What is [−18 ÷ 3] + (−4) × 2?", "−14", ["−10", "14", "−2"], "−18 ÷ 3 = −6 and (−4)×2 = −8; the sum is −14."),
           problem("What is −5 × [6 − (−4)]?", "−50", ["50", "−10", "10"], "Inside the brackets: 6+4=10; −5×10 = −50."),
           problem("If the temperature falls 3°C each hour for 5 hours from 8°C, what is it?", "−7°C", ["−15°C", "−3°C", "7°C"], "The change is −15°C, so 8−15 = −7°C."),
           problem("What is (−2)³ + 12?", "4", ["20", "−20", "−4"], "(−2)³ = −8; −8+12 = 4.")];
  }

  function linearProblems(difficulty) {
    return difficulty === "easy"
      ? [problem("Solve x + 7 = 12.", "x = 5", ["x = 19", "x = −5", "x = 84"], "Subtract 7 from both sides."),
         problem("Solve 3x = 15.", "x = 5", ["x = 45", "x = 12", "x = 3"], "Divide both sides by 3."),
         problem("Solve x − 4 = 9.", "x = 13", ["x = 5", "x = −13", "x = 36"], "Add 4 to both sides."),
         problem("Solve 2x + 1 = 9.", "x = 4", ["x = 5", "x = 8", "x = 10"], "Subtract 1, then divide by 2.")]
      : difficulty === "medium"
        ? [problem("Solve 4x − 6 = 2x + 10.", "x = 8", ["x = 2", "x = 4", "x = −8"], "Subtract 2x and add 6: 2x = 16."),
           problem("Solve 3(x − 2) = 15.", "x = 7", ["x = 5", "x = 17", "x = 3"], "Divide by 3, then add 2."),
           problem("A ticket costs ₱120 plus ₱30 per ride. What is x rides if the total is ₱270?", "5 rides", ["3 rides", "4 rides", "6 rides"], "120 + 30x = 270 gives x = 5."),
           problem("Solve 5x + 2 = 3x + 20.", "x = 9", ["x = 11", "x = 6", "x = −9"], "Subtract 3x and 2: 2x = 18.")]
        : [problem("Solve 2(3x−4)+5=4x+13.", "x = 8", ["x = 4", "x = 2", "x = −8"], "Expand to 6x−8+5=4x+13; 2x=16."),
           problem("A number is 5 more than twice another. Their sum is 38. What is the larger number?", "27", ["11", "33", "21"], "Let smaller x: x+(2x+5)=38, so x=11 and larger=27."),
           problem("Solve (x+2)/3= (2x−1)/5.", "x = 13", ["x = 7", "x = −13", "x = 1"], "Cross-multiply: 5x+10=6x−3."),
           problem("Three consecutive integers sum to 72. What is the largest?", "25", ["23", "24", "26"], "The integers are 23,24,25.")];
  }

  function quadraticProblems(difficulty) {
    return difficulty === "easy"
      ? [problem("Which expression is quadratic?", "x² + 3x + 2", ["3x + 2", "x³ + 2", "5"], "A quadratic expression has a variable raised to the second power."),
         problem("Evaluate x² − 1 at x = 3.", "8", ["6", "9", "4"], "3² − 1 = 9−1 = 8."),
         problem("Solve x² = 25.", "x = ±5", ["x = 5", "x = 25", "x = 12.5"], "Both 5 and −5 have a square of 25."),
         problem("Solve x² − 9 = 0.", "x = ±3", ["x = 9", "x = 3", "x = 0"], "Factor into (x−3)(x+3)=0.")]
      : difficulty === "medium"
        ? [problem("Solve x² − 5x + 6 = 0.", "x = 2 or 3", ["x = −2 or −3", "x = 1 or 6", "x = 5 or 6"], "Factor (x−2)(x−3)."),
           problem("For y = x² − 4, what is y at x = −2?", "0", ["−8", "4", "−4"], "Substitute: 4−4=0."),
           problem("What are the roots of x² + 2x − 8 = 0?", "2 and −4", ["−2 and 4", "1 and −8", "−1 and 8"], "Factor (x+4)(x−2)."),
           problem("A rectangle has area x(x+3)=40. The positive value of x is?", "5", ["8", "4", "10"], "x²+3x−40=(x+8)(x−5), so x=5.")]
        : [problem("Using the quadratic formula, solve 2x² − 3x − 2 = 0.", "x = 2 or −0.5", ["x = 1 or −2", "x = 4 or −0.25", "x = −2 or 0.5"], "x=[3±√25]/4."),
           problem("The height h=−5t²+20t+1 describes a ball. At t=2, h is?", "21", ["41", "16", "25"], "−20+40+1=21."),
           problem("What is the vertex x-coordinate of y=2x²−8x+3?", "2", ["−2", "4", "8"], "x = −b/(2a)=8/4=2."),
           problem("Solve x²−6x+13=0.", "No real roots", ["x=3", "x=±√13", "x=1 or 13"], "The discriminant 36−52 is negative.")];
  }

  function probabilityProblems(difficulty) {
    return difficulty === "easy"
      ? [problem("A fair coin is tossed once. P(heads) is?", "1/2", ["1/4", "1", "1/3"], "One favorable outcome in two equally likely outcomes."),
         problem("A die shows 6 possible outcomes. P(a 2) is?", "1/6", ["1/3", "2/6", "1/2"], "Only one face has a 2."),
         problem("A bag has 2 red and 3 blue counters. P(red) is?", "2/5", ["3/5", "1/5", "1/2"], "There are 2 red outcomes among 5."),
         problem("P(an event impossible) is?", "0", ["1", "1/2", "100"], "An impossible event has probability zero.")]
      : difficulty === "medium"
        ? [problem("Two coins are tossed. P(exactly one head) is?", "1/2", ["1/4", "3/4", "1"], "HT and TH are two of four outcomes."),
           problem("A die is rolled. P(an even number) is?", "1/2", ["1/3", "2/3", "1/6"], "3 of 6 outcomes are even."),
           problem("A bag has 3 green and 2 yellow. P(green, then yellow) without replacement is?", "3/10", ["6/25", "1/5", "2/5"], "3/5 × 2/4 = 3/10."),
           problem("P(not rolling a 6) on one die is?", "5/6", ["1/6", "1/2", "4/6"], "Only one of six outcomes is 6.")]
        : [problem("Two dice are rolled. P(sum 7) is?", "1/6", ["7/36", "1/12", "1/36"], "Six of 36 ordered outcomes sum to 7."),
           problem("A 52-card deck has 13 hearts. P(2 hearts with replacement) is?", "1/16", ["1/52", "13/52", "1/26"], "(13/52)² = 1/16."),
           problem("P(at least one head) in two coin tosses is?", "3/4", ["1/2", "1/4", "1"], "Only TT has no head."),
           problem("A box has 4 red and 6 blue. P(red then blue) without replacement is?", "4/15", ["24/100", "2/5", "1/10"], "4/10 × 6/9 = 24/90 = 4/15.")];
  }

  function dataProblems(difficulty) {
    const easy = [problem("What is the most appropriate label for a column containing 'Blue, Red, Green'?", "Favorite color", ["Time", "Height", "Distance"], "The entries name color choices."),
                    problem("A bar chart shows 6 apples and 4 oranges. How many more apples are shown?", "2", ["10", "4", "6"], "Subtract 4 from 6."),
                    problem("Data recorded once from each student is called?", "A survey result", ["An estimate", "A formula", "A graph axis"], "A survey gathers observations."),
                    problem("Which graph is suitable for comparing favorite subjects?", "Bar graph", ["Circle only", "Number line", "Tally text"], "Bar graphs compare categories clearly.")];
    const medium = [problem("A table lists 12, 15, 15, 18. What is the mean?", "15", ["14", "16", "18"], "(12+15+15+18)/4 = 15."),
                    problem("Which choice is best for showing temperature change by hour?", "Line graph", ["Picture graph", "Pie chart", "Sorted list"], "A line graph shows change over time."),
                    problem("A dataset has 6, 8, 10. What is the range?", "4", ["8", "24", "10"], "Highest 10 minus lowest 6."),
                    problem("Which measure describes the middle value?", "Median", ["Mean", "Mode", "Range"], "The median is the middle value when ordered.")];
    const hard = [problem("A graph omits a broken axis. What should a reader do?", "Check whether the scale distorts differences", ["Trust its height automatically", "Ignore units", "Assume every bar is equal"], "An incomplete or broken scale can mislead."),
                  problem("Two samples have mean 10. One range is 2 and one is 18. Which is more consistent?", "Range 2", ["Range 18", "Both are equally consistent", "The means decide variability"], "A smaller range indicates less spread."),
                  problem("A bar chart uses 3D effects that cover values. What is the concern?", "The representation may impair accurate reading", ["The chart has too much color", "The categories are text", "The graph is always correct"], "Visual distortion can hide exact comparisons."),
                  problem("Which presentation should preserve a dataset's original values?", "Table", ["Unlabeled symbol", "Broad average only", "Decorative chart"], "A table records exact observations.")];
    return difficulty === "easy" ? easy : difficulty === "medium" ? medium : hard;
  }

  function circleProblems(difficulty) {
    return difficulty === "easy"
      ? [problem("A circle has radius 5 cm. What is its diameter?", "10 cm", ["2.5 cm", "15 cm", "25 cm"], "Diameter = 2r."),
         problem("An inscribed angle intercepts an 80° arc. What is the angle?", "40°", ["80°", "160°", "20°"], "Inscribed angle is half the arc."),
         problem("A chord joins?", "Two points on a circle", ["The center and a point", "Two exterior points", "A tangent and center"], "A chord has endpoints on the circle."),
         problem("A tangent touches a circle at?", "One point", ["Two points", "The center", "Every point"], "A tangent touches a circle at one point.")]
      : difficulty === "medium"
        ? [problem("Two chords intersect. One segment pair is 3 and 8; the other unknown x and 6. Solve 3×8 = 6x.", "x = 4", ["x = 48", "x = 14", "x = 2"], "The intersecting-chords theorem gives 24=6x."),
           problem("Two tangents meet outside. One tangent segment is 9 cm. The other is?", "9 cm", ["18 cm", "4.5 cm", "81 cm"], "Tangent segments from the same external point are equal."),
           problem("An arc is 120°. What is a central angle intercepting it?", "120°", ["60°", "240°", "30°"], "A central angle equals its intercepted arc."),
           problem("A tangent is perpendicular to what at the point of tangency?", "Radius", ["Chord", "Diameter only", "Any secant"], "The radius and tangent are perpendicular.")]
        : [problem("A 60° central angle and a 100° arc meet in a tangent-secant arrangement. Which angle is formed by the tangent and chord?", "Half the intercepted arc", ["The full arc", "Twice the arc", "The central angle only"], "The tangent-chord angle equals half the intercepted arc."),
           problem("Two secants intersect outside a circle. One secant has arc measures 110° and 30°. What is the external angle?", "40°", ["140°", "80°", "55°"], "The exterior angle is half the difference: (110−30)/2."),
           problem("Intersecting chords divide lengths 5, 4 and 10, x. Solve 5×4=10x.", "x = 2", ["x = 20", "x = 8", "x = 1"], "The products of segment pairs are equal."),
           problem("An inscribed quadrilateral has opposite angles 70° and 110°. What relationship holds?", "Opposite angles sum to 180°", ["They are equal", "Each is 70°", "They sum to 360°"], "Opposite angles of an inscribed quadrilateral are supplementary.")];
  }

  function statisticsProblems(difficulty) {
    const easy = [problem("Find the mean of 4, 6, 8.", "6", ["7", "8", "18"], "The sum 18 divided by 3 is 6."),
                  problem("Find the median of 2, 5, 9.", "5", ["2", "9", "16"], "The median is the middle ordered value."),
                  problem("Find the mode of 1, 3, 3, 7.", "3", ["1", "7", "10"], "3 occurs most often."),
                  problem("The range of 5, 8, 10 is?", "5", ["10", "3", "23"], "Highest 10 minus lowest 5."),
                  problem("Which unit could describe measurement variation?", "Centimetres", ["A mean only", "A category", "A color"], "Variation is measured in the data's original unit.")];
    const medium = [problem("A dataset 2,4,6,8 has variance about?", "5", ["4", "8", "20"], "Population variance is average squared deviation: (4+0+4+16)/4=5."),
                    problem("Find the median of 3,1,8,6.", "4.5", ["3", "6", "8"], "Order 1,3,6,8; median=(3+6)/2."),
                    problem("Three measurements are 9.8,10.0,10.2 cm. What is the mean?", "10.0 cm", ["9.9 cm", "10.2 cm", "30 cm"], "Sum 30.0 divided by 3."),
                    problem("Which measure is most affected by an extreme value?", "Mean", ["Median", "Mode", "Category label"], "An extreme value changes the sum used by the mean.")];
    const hard = [problem("Dataset A varies little around 10; Dataset B ranges 2–18. Which has greater standard deviation?", "Dataset B", ["Dataset A", "Both equal", "Cannot compare without data"], "The wider spread creates greater standard deviation."),
                  problem("A set [2,4,6] has population standard deviation?", "√(8/3)", ["2", "4", "√4"], "The mean is 4; sum squared deviations is 8, divided by 3."),
                  problem("Which result indicates more consistent experimental measurements?", "Lower standard deviation", ["Higher mean", "Higher range", "More categories"], "Lower standard deviation indicates values are closer to the mean."),
                  problem("Two classes have mean 75 but class A SD=2 and B SD=12. What differs?", "Consistency and spread", ["No difference", "Both means are different", "Only sample size"], "A is more consistent than B despite equal means.")];
    return difficulty === "easy" ? easy : difficulty === "medium" ? medium : hard;
  }

  function gasAvogadro(difficulty) {
    return difficulty === "easy"
      ? [problem("At constant temperature and pressure, volume is directly related to?", "Amount of gas", ["Only pressure", "Only time", "Container color"], "Avogadro's Law relates volume and amount."),
         problem("2 mol of gas has volume 20 L. About what volume does 4 mol occupy?", "40 L", ["10 L", "22 L", "80 L"], "Volume doubles when amount doubles."),
         problem("In V₁/n₁ = V₂/n₂, n represents?", "Amount in moles", ["Newton", "Number of seconds", "None"], "n is amount of gas in moles."),
         problem("Temperature and pressure must be kept?", "Constant", ["Both zero", "At maximum", "Unmeasured"], "Avogadro's Law applies with T and P constant.")]
      : difficulty === "medium"
        ? [problem("If V₁=12 L, n₁=1 mol, n₂=3 mol, find V₂.", "36 L", ["4 L", "24 L", "15 L"], "V₂=V₁n₂/n₁."),
           problem("A 24 L sample contains 2 mol. Find volume for 5 mol.", "60 L", ["12 L", "48 L", "30 L"], "24/2=12 L/mol; 12×5."),
           problem("At constant T and P, 0.5 mol occupies 11 L. What volume is 1 mol?", "22 L", ["5.5 L", "16.5 L", "44 L"], "It doubles to 22 L."),
           problem("Which variable remains constant in Avogadro's Law?", "Temperature and pressure", ["Volume and amount", "Pressure and amount", "Temperature and volume"], "Both T and P are constant.")]
        : [problem("A gas has V₁=18.5 L and n₁=0.75 mol. n₂=1.25 mol; find V₂.", "30.83 L", ["11.10 L", "23.13 L", "46.25 L"], "V₂=18.5×1.25/0.75."),
           problem("Moles change 0.8 to 2.4 mol while P/T are constant. What happens to volume?", "It triples", ["It doubles", "It halves", "It stays constant"], "Volume is directly proportional to amount."),
           problem("A 10 L sample with 0.40 mol expands until volume is 25 L. Find moles.", "1.00 mol", ["0.16 mol", "6.25 mol", "0.625 mol"], "n₂=n₁V₂/V₁."),
           problem("Why must temperature and pressure be constant?", "To isolate the volume–amount relationship", ["To make R unnecessary", "To keep n equal", "To avoid unit conversion"], "Constants prevent other gas variables from changing volume.")];
  }

  function gasCombined(difficulty) {
    return difficulty === "easy"
      ? [problem("In P₁V₁/T₁=P₂V₂/T₂, which temperature unit is used?", "Kelvin", ["Celsius", "Fahrenheit", "Pascal"], "Gas-law temperatures must be absolute Kelvin."),
         problem("Convert 25°C to Kelvin.", "298 K", ["25 K", "273 K", "298°C"], "Add 273 to Celsius: 25+273≈298 K."),
         problem("In the Combined Gas Law, amount n is?", "Constant", ["Always doubled", "Solved by R", "Ignored as a unit"], "The Combined Gas Law assumes fixed amount."),
         problem("Which units may be used for pressure as long as consistent?", "Same pressure units on both sides", ["Different units in P₁ and P₂", "Only Kelvin", "Litres"], "P₁ and P₂ must use matching units.")]
      : difficulty === "medium"
        ? [problem("P₁=2 atm, V₁=3 L, T₁=300 K, P₂=1 atm, T₂=300 K. Find V₂.", "6 L", ["1.5 L", "3 L", "12 L"], "V₂=P₁V₁T₂/(P₂T₁)."),
           problem("A gas at 300 K is heated to 600 K at fixed pressure/amount. V₂ is?", "Twice V₁", ["Half V₁", "Equal to V₁", "One-third V₁"], "Volume is directly proportional to Kelvin temperature."),
           problem("P rises from 1 atm to 2 atm at constant T/n. V₂ is?", "Half V₁", ["Twice V₁", "Equal", "Zero"], "At constant T, pressure and volume are inversely related."),
           problem("Which rearrangement solves for T₂?", "T₂=P₂V₂T₁/(P₁V₁)", ["T₂=P₁V₁T₁", "T₂=P₂/V₂", "T₂=P₁V₁/(P₂V₂)"], "Cross-multiply and isolate T₂.")]
        : [problem("P₁=1.5 atm, V₁=4 L, T₁=300 K, P₂=3 atm, V₂=2 L. Find T₂.", "300 K", ["150 K", "600 K", "450 K"], "T₂=(3×2×300)/(1.5×4)=300 K."),
           problem("A gas is 2 atm, 5 L, 250 K; pressure becomes 4 atm and volume 2.5 L. Find T₂.", "250 K", ["125 K", "500 K", "375 K"], "PV/T stays 0.04 on both states."),
           problem("V₁=10 L, T₁=280 K, T₂=350 K, P constant. Find V₂.", "12.5 L", ["8 L", "35 L", "14 L"], "V₂=10×350/280."),
           problem("Why cannot Celsius be inserted directly in this gas law?", "The proportional relationship uses absolute temperature", ["Celsius has no units", "Kelvin is volume", "It is a pressure unit"], "Kelvin prevents negative and offset temperatures in ratios.")];
  }

  function gasIdeal(difficulty) {
    return difficulty === "easy"
      ? [problem("In PV=nRT, P represents?", "Pressure", ["Particles", "Pascal only", "Power"], "P is gas pressure."),
         problem("In PV=nRT, n represents?", "Amount of gas in moles", ["Number of litres", "Newton", "Number density"], "n is amount in moles."),
         problem("R is called?", "Ideal gas constant", ["Rate", "Radius", "Resistance"], "R is the ideal gas constant."),
         problem("Temperature in the ideal gas law must be?", "Kelvin", ["Celsius", "Fahrenheit", "Percent"], "T is absolute temperature.")]
      : difficulty === "medium"
        ? [problem("P=2 atm, V=4 L, n=0.2 mol, R=0.0821. About what is T?", "487 K", ["97 K", "12 K", "820 K"], "T=PV/(nR)."),
           problem("n=1 mol, T=300 K, V=24.63 L, R=0.0821. About what is P?", "1 atm", ["2 atm", "0.5 atm", "24 atm"], "P=nRT/V."),
           problem("How many moles are n=PV/(RT) when P=1 atm, V=22.4 L, T=273 K?", "1 mol", ["0.5 mol", "2 mol", "22.4 mol"], "Substitution gives about 1 mol."),
           problem("Which value of R matches L·atm/mol·K?", "0.0821", ["8.314 in all units", "273", "1.00"], "Choose R with pressure and volume units that match.")]
        : [problem("P=1.8 atm, V=12 L, n=0.75 mol, R=0.0821. Find T.", "351 K", ["219 K", "624 K", "175 K"], "T=PV/(nR)=21.6/0.061575."),
           problem("n=0.25 mol, T=400 K, P=2 atm. Find V.", "4.105 L", ["12.3 L", "2.05 L", "8.21 L"], "V=nRT/P."),
           problem("A 10 L container holds 0.41 mol at 300 K. Find P.", "1 atm", ["0.82 atm", "10 atm", "0.1 atm"], "P=(0.41×0.0821×300)/10."),
           problem("A sample's P, V, and T are known. Which calculated result gives amount?", "n=PV/(RT)", ["n=RT/(PV)", "n=PVRT", "n=PVR"], "Rearrange PV=nRT to solve n.")];
  }

  function unitProblems(difficulty) {
    return difficulty === "easy"
      ? [problem("Convert 2.5 km to metres.", "2500 m", ["25 m", "250 m", "25000 m"], "Multiply by 1000."),
         problem("Which is a unit of mass?", "kilogram", ["metre", "second", "ampere"], "Kilogram measures mass."),
         problem("Convert 120 cm to metres.", "1.20 m", ["12 m", "0.12 m", "1200 m"], "Divide centimetres by 100."),
         problem("Which quantity uses metres per second?", "Speed", ["Mass", "Time", "Temperature"], "Speed is distance divided by time.")]
      : difficulty === "medium"
        ? [problem("Convert 3.6 km/h to m/s.", "1 m/s", ["36 m/s", "10 m/s", "100 m/s"], "Divide 3.6 km/h by 3.6."),
           problem("Convert 2500 mL to litres.", "2.5 L", ["25 L", "0.25 L", "250 L"], "Divide millilitres by 1000."),
           problem("Convert 0.0045 kg to grams.", "4.5 g", ["0.45 g", "450 g", "45 g"], "Multiply kilograms by 1000."),
           problem("How many seconds are in 2.5 minutes?", "150 s", ["120 s", "250 s", "60 s"], "2.5×60.")]
        : [problem("Convert 18 km/h to m/s.", "5 m/s", ["18 m/s", "64.8 m/s", "1.8 m/s"], "18×1000/3600=5."),
           problem("Convert 0.35 g/cm³ to kg/m³.", "350 kg/m³", ["35 kg/m³", "3500 kg/m³", "0.35 kg/m³"], "Multiply by 1000."),
           problem("A 2.5 m² area is how many cm²?", "25000 cm²", ["250 cm²", "2500 cm²", "250000 cm²"], "1 m²=10000 cm²."),
           problem("Convert 72 km/h to metres per minute.", "1200 m/min", ["72 m/min", "720 m/min", "4320 m/min"], "72 km/h = 72000 m/60 min.")];
  }

  function generalMathProblems(difficulty, gradeNo) {
    if (difficulty === "easy") {
      return [problem("What is 25 + 17?", "42", ["32", "52", "40"], "Add tens and ones: 25+17=42."),
              problem("What is 20 − 8?", "12", ["28", "18", "32"], "20−8=12."),
              problem("What is 6 × 4?", "24", ["20", "30", "10"], "Four groups of six equal 24."),
              problem("What is 36 ÷ 6?", "6", ["30", "42", "8"], "Six groups of six make 36.")];
    }
    if (difficulty === "medium") {
      return [problem("A₁ = 1/2 × 8 × 6. Which expression gives 24?", "1/2 × 8 × 6", ["8 + 6", "8 × 6", "(8−6)/2"], "Half of 48 is 24."),
              problem("What is 15% of 200?", "30", ["15", "20", "215"], "0.15×200=30."),
              problem("Simplify 18/24.", "3/4", ["9/12", "2/3", "6/8"], "Divide numerator and denominator by 6."),
              problem("Solve 2x+9=25.", "x = 8", ["x = 17", "x = 16", "x = 34"], "Subtract 9 and divide by 2.")];
    }
    return [problem("A price rises 20% then falls 20%. Is the final price original?", "It is 4% lower", ["It is unchanged", "It is 4% higher", "It is 20% lower"], "1.20×0.80=0.96."),
            problem("A triangular prism scale is 1:100. A 0.5 cm model represents?", "0.5 m", ["50 m", "5 cm", "100 cm"], "0.5×100 cm=50 cm=0.5 m."),
            problem("Solve √(x+5)=4.", "x = 11", ["x = 16", "x = 3", "x = 21"], "Square both sides: x+5=16."),
            problem("A compound investment doubles in 10 years. Which statement is justified?", "It may double more than once with time", ["It gains no interest", "It loses half", "It is linear by assumption"], "Compounding can increase the rate over repeated periods.")];
  }

  function getTopics(grade, mode) {
    return mode === "basa" ? [...basaTopics[clampGrade(grade)]] : [...bilangTopics[clampGrade(grade)]];
  }

  function getReviewer(grade, mode, difficulty, topic) {
    return reviewer(mode, clampGrade(grade), difficulty, topic);
  }

  window.QUESTAR_CURRICULUM = {
    grades: gradeNames,
    difficulties,
    getTopics,
    getReviewer
  };
})();
