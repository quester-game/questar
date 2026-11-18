(() => {
  "use strict";

  const reading = [
    {
      grade: 7, id: "informational-reading", title: "Informational Reading",
      topicList: ["Informational and expository texts", "Author's purpose", "Main ideas and supporting details", "Summarizing", "Important and less relevant details"],
      passages: {
        easy: {
          passage: "A rain garden is a shallow planted area that collects rain from roofs and paths. Its soil and roots help water soak into the ground instead of rushing into drains. Native plants often grow well there because they are suited to local weather. A rain garden is not a pond: it usually drains after a storm.",
          questions: [
            { prompt: "What is the passage mainly about?", choices: ["How rain gardens collect and absorb runoff", "How to build a roof", "Why ponds need fish", "How drains are manufactured"], correct: "How rain gardens collect and absorb runoff", explanation: "The sentences explain what a rain garden does and how it works." },
            { prompt: "Why are native plants often used?", choices: ["They suit local weather", "They keep water from ever draining", "They need no soil", "They make every garden a pond"], correct: "They suit local weather", explanation: "The passage says native plants are suited to local weather." },
            { prompt: "What is the author's main purpose?", choices: ["To explain how rain gardens work", "To persuade readers to buy flowers", "To tell a fictional adventure", "To describe a swimming pool"], correct: "To explain how rain gardens work", explanation: "The passage gives factual information about rain gardens." }
          ]
        },
        medium: {
          passage: "After heavy rain, water from paved school grounds can carry soil and litter into nearby drains. A planted strip beside the court slows some of this runoff. The leaves catch light debris, while the soil lets water seep downward. Students who measured the strip after three storms found less standing water near the drain, although they did not measure every kind of pollution. The observation suggests a benefit, but a longer study would be needed to prove how much the strip improves water quality.",
          questions: [
            { prompt: "Which detail is the strongest evidence for reduced standing water?", choices: ["Students observed less water near the drain after three storms", "The court is paved", "The strip has leaves", "The school has students"], correct: "Students observed less water near the drain after three storms", explanation: "It is a measured observation directly related to standing water." },
            { prompt: "Which statement best summarizes the passage?", choices: ["A planted strip may slow runoff, but more study is needed to measure its full effects", "Plants remove every pollutant from all drains", "Three storms prove the strip always prevents floods", "Students should never use paved courts"], correct: "A planted strip may slow runoff, but more study is needed to measure its full effects", explanation: "The summary preserves both the observed benefit and the study's limitation." },
            { prompt: "Why does the author mention that not every kind of pollution was measured?", choices: ["To distinguish an observation from a broader conclusion", "To show the study was about leaves only", "To claim pollution is harmless", "To explain how to pave a court"], correct: "To distinguish an observation from a broader conclusion", explanation: "That limitation keeps the evidence from being overstated." }
          ]
        },
        hard: {
          passage: "A school district compared two ways to reduce heat around classrooms. In one courtyard, it planted shade trees; in another, it installed a light-colored roof. On sunny afternoons, both sites were cooler than an unmodified building, but the district report did not control for differences in building use or wind. Tree shade also reduced surface temperature beneath the canopy, while roof measurements reflected the building as a whole. The report therefore supports further testing of both approaches, not a simple ranking of their effectiveness. A fair comparison would measure the same locations over the same periods and account for weather and occupancy.",
          questions: [
            { prompt: "What conclusion is best supported by the report?", choices: ["Both approaches merit further testing, but the evidence does not establish a winner", "Trees always cool buildings more than roofs", "Light roofs have no effect", "The two courtyards were identical in every way"], correct: "Both approaches merit further testing, but the evidence does not establish a winner", explanation: "The report notes cooler readings but also uncontrolled differences." },
            { prompt: "Why are the different measurement locations important?", choices: ["They make direct comparison less certain", "They prove the roof was measured incorrectly", "They show trees cannot provide shade", "They mean weather did not matter"], correct: "They make direct comparison less certain", explanation: "Canopy surface readings and whole-building roof readings are not equivalent measures." },
            { prompt: "Which study improvement follows the author's reasoning?", choices: ["Measure comparable locations at matching times while recording weather and occupancy", "Ask only which courtyard looks nicer", "Stop collecting temperature data", "Compare measurements from unrelated seasons"], correct: "Measure comparable locations at matching times while recording weather and occupancy", explanation: "The final sentence specifies controls needed for a fair comparison." }
          ]
        }
      },
      lesson: {
        intro: "Informational and expository texts explain a subject using ideas, facts, and examples. Read for the central point before deciding which details matter.",
        terms: [["Main idea", "The central point that the text develops."], ["Supporting detail", "A fact, example, or reason that explains or supports the main idea."], ["Author's purpose", "The reason a text was written, such as to explain, inform, or persuade."], ["Summary", "A concise account of the main idea and essential support in your own words."]],
        rule: "A useful summary keeps the central idea and essential evidence, removes repeated or minor details, and does not add claims the text never makes.",
        examples: { easy: "The rain-garden passage explains a purpose (absorb runoff) and two supporting details (roots help water soak in; native plants suit local weather).", medium: "Separate the measured observation—less standing water after three storms—from the untested claim that all pollution was removed.", hard: "Compare what was measured with what the evidence can establish; a limitation belongs in an accurate summary." },
        use: "Use headings, topic sentences, repeated terms, and evidence to organize information from textbooks, reports, and news explainers.",
        mistakes: ["Copying a minor example as the main idea.", "Treating an author's inference as a measured fact.", "Adding personal opinions to a summary."]
      }
    },
    {
      grade: 8, id: "message-and-inference", title: "Message, Context & Inference",
      topicList: ["Central message", "Implied meaning", "Character and situation", "Author's intent", "Inference from textual evidence", "Context and tone"],
      passages: {
        easy: {
          passage: "When the class mural was finished, Mina noticed that one corner had peeled away. She fetched paste and held the paper flat while her classmates pressed it back into place. Their teacher thanked the whole group. Mina smiled and returned the brush to the shared box.",
          questions: [
            { prompt: "What did Mina do when she saw the mural corner?", choices: ["She helped repair it", "She painted over the whole mural", "She left the room", "She hid the brush"], correct: "She helped repair it", explanation: "She fetched paste and held the paper while classmates pressed it flat." },
            { prompt: "What message is most clearly suggested?", choices: ["Shared effort can help a group care for its work", "Only the teacher should repair projects", "A mural should never be displayed", "Tools should be kept by one person"], correct: "Shared effort can help a group care for its work", explanation: "Mina and classmates worked together to fix their shared project." },
            { prompt: "How does Mina probably feel at the end?", choices: ["Pleased to have helped", "Angry about the brush", "Afraid of the mural", "Bored with the class"], correct: "Pleased to have helped", explanation: "Her smile after the group is thanked supports this inference." }
          ]
        },
        medium: {
          passage: "Every afternoon, Joel's grandfather sat beside the window with an unopened radio. Joel assumed he disliked music. One evening, a storm interrupted the power, and Grandfather began humming a tune Joel had never heard. He explained that the radio belonged to his sister, who had taught him the song while they waited for the ferry to their first jobs. The radio had stopped working years ago, but he kept it near the window because that was where they used to listen together.",
          questions: [
            { prompt: "Why did Grandfather keep the radio by the window?", choices: ["It reminded him of listening with his sister", "He expected the storm to repair it", "He disliked every song", "He wanted Joel to sell it"], correct: "It reminded him of listening with his sister", explanation: "He describes the shared memory connected to the radio and window." },
            { prompt: "What assumption does Joel revise?", choices: ["That Grandfather disliked music", "That the radio was new", "That storms make power", "That the ferry was nearby"], correct: "That Grandfather disliked music", explanation: "The humming and story reveal a meaningful connection to music." },
            { prompt: "What does the radio most likely symbolize in this passage?", choices: ["A connection to a shared past", "A warning about storms", "A wish to travel alone", "A broken school rule"], correct: "A connection to a shared past", explanation: "The object holds a memory of Grandfather and his sister." }
          ]
        },
        hard: {
          passage: "The council notice called the old footbridge 'unsafe and unused.' Lira crossed it each morning to deliver bread to the far bank, where the road added forty minutes to her walk. At the meeting, she did not argue that the bridge was safe. Instead, she showed a notebook of delivery times and asked whether repairs could be compared with the cost of a new road. The chairperson turned the notice over and wrote 'review access and repair options' on the blank back.",
          questions: [
            { prompt: "What is Lira's strongest implied argument?", choices: ["The council should weigh repair and access costs before deciding", "The bridge is certainly safe", "The road should be closed", "Delivery times do not matter"], correct: "The council should weigh repair and access costs before deciding", explanation: "Her evidence and question ask for a comparison, not an unsupported safety claim." },
            { prompt: "Why does the author mention that Lira does not claim the bridge is safe?", choices: ["To show she acknowledges uncertainty and argues from relevant evidence", "To prove she cannot use the bridge", "To show the notice is false", "To suggest the notebook is empty"], correct: "To show she acknowledges uncertainty and argues from relevant evidence", explanation: "She distinguishes the unresolved safety question from the access issue." },
            { prompt: "What does the chairperson writing on the notice suggest?", choices: ["The discussion has shifted toward reviewing alternatives", "The bridge has already been repaired", "The meeting has been canceled", "Lira's evidence was ignored"], correct: "The discussion has shifted toward reviewing alternatives", explanation: "The new note reflects the comparison Lira requested." }
          ]
        }
      },
      lesson: {
        intro: "An inference is a reasoned conclusion, not a guess. Combine clues in the text with what the situation makes reasonable, then check whether the evidence supports your reading.",
        terms: [["Inference", "A conclusion supported by clues and context."], ["Central message", "An idea about people, choices, or situations developed by a text."], ["Tone", "The attitude conveyed by the author's word choice and details."], ["Context", "The circumstances that shape how an event or statement is understood."]],
        rule: "Use the pattern clue + context = inference. If two interpretations seem possible, compare the evidence for each and avoid claiming more than the text shows.",
        examples: { easy: "Mina smiles after helping; the action and reaction support the inference that she is pleased.", medium: "The radio's location and the story about the sister connect the object to a memory.", hard: "Lira's careful wording signals a practical request, not proof that the bridge meets safety standards." },
        use: "Use inference when reading fiction, dialogue, announcements, and situations where meaning is implied rather than directly stated.",
        mistakes: ["Confusing a personal guess with a text-supported inference.", "Ignoring context or tone.", "Treating an implied idea as a directly quoted fact."]
      }
    },
    {
      grade: 9, id: "arguments-and-evidence", title: "Arguments, Evidence & Credibility",
      topicList: ["Text-to-self connections", "Fact versus opinion", "Claims and supporting evidence", "Argument strength", "Truthfulness and credibility", "Reasoning"],
      passages: {
        easy: {
          passage: "A student council proposal asks the school to add a shaded bench near the library. It states that students wait there after class and includes a count of 28 students observed waiting on Monday. The proposal also says, 'A shaded bench would make the best corner on campus.' The count is a recorded observation; the word 'best' expresses a judgment.",
          questions: [
            { prompt: "Which statement is a fact reported in the passage?", choices: ["Twenty-eight students were observed waiting on Monday", "The corner is the best on campus", "Every student wants a bench", "Shade is always perfect"], correct: "Twenty-eight students were observed waiting on Monday", explanation: "The passage presents the count as a recorded observation." },
            { prompt: "What is the proposal's claim?", choices: ["The school should add a shaded bench near the library", "Twenty-eight is the best number", "The library should close", "Students never wait after class"], correct: "The school should add a shaded bench near the library", explanation: "That is the action the proposal asks the school to take." },
            { prompt: "Which text-to-self connection would be most relevant?", choices: ["A time you waited outdoors and needed shade", "A favorite song unrelated to waiting", "A recipe you cooked indoors", "A game score from last year"], correct: "A time you waited outdoors and needed shade", explanation: "It connects a personal experience to the proposal's situation." }
          ]
        },
        medium: {
          passage: "A community group argues that the library should stay open one evening later each week. In a two-week poll, 64 of 90 respondents said they would use the extra hour; the group also notes that the library recorded 120 evening visits during the previous month. The poll link was shared mainly in the library's social-media group, so frequent visitors may be overrepresented. These figures support interest among respondents, but they do not prove that the schedule would serve every neighborhood equally.",
          questions: [
            { prompt: "What does the poll directly support?", choices: ["Many respondents express interest in an extra hour", "Every resident wants later hours", "The new schedule will pay for itself", "No one visits during the day"], correct: "Many respondents express interest in an extra hour", explanation: "The poll reports responses from 90 people, not all residents." },
            { prompt: "What is a limitation of the poll?", choices: ["It may overrepresent frequent library visitors", "It includes too many neighborhoods", "It measures the library building's height", "It proves all responses are false"], correct: "It may overrepresent frequent library visitors", explanation: "The link was shared mostly with a group of existing visitors." },
            { prompt: "Which additional evidence would best test neighborhood-wide access?", choices: ["A survey that reaches residents across different neighborhoods", "Another poll only in the same social-media group", "A list of library book titles", "A count of chairs inside the library"], correct: "A survey that reaches residents across different neighborhoods", explanation: "A broader sample would address the stated representation concern." }
          ]
        },
        hard: {
          passage: "An editorial claims that replacing printed notices with a phone app will reduce missed school announcements. It cites a pilot in which 82% of families who installed the app opened at least one alert. The report does not say how many families never installed it, and the pilot schools offered no printed reminder during the same period. The editorial concludes that the app 'solves the communication gap.' The pilot demonstrates engagement among installers, but comparison data and installation rates are needed before concluding that it reaches families who currently miss notices.",
          questions: [
            { prompt: "Which criticism most directly challenges the editorial's conclusion?", choices: ["The pilot does not report installation rates or compare the app with printed reminders", "Some families opened an alert", "Phones can display text", "School notices contain information"], correct: "The pilot does not report installation rates or compare the app with printed reminders", explanation: "Those missing data are necessary to judge whether the app closes the communication gap." },
            { prompt: "What does the 82% figure actually describe?", choices: ["The share of installer families who opened at least one alert", "The share of all families reached", "The number who preferred printed notices", "The reduction in missed announcements"], correct: "The share of installer families who opened at least one alert", explanation: "The passage explicitly limits the statistic to families who installed the app." },
            { prompt: "Which conclusion is best calibrated to the evidence?", choices: ["Many installing families engaged with alerts; broader reach remains untested", "The app solves all communication problems", "The app has no value", "Printed reminders always work better"], correct: "Many installing families engaged with alerts; broader reach remains untested", explanation: "It states what the pilot supports and what it does not establish." }
          ]
        }
      },
      lesson: {
        intro: "An argument connects a claim to reasons and evidence. Evaluate not only whether evidence exists, but also whether it is relevant, reliable, representative, and sufficient for the conclusion.",
        terms: [["Claim", "A position or conclusion an author wants readers to consider."], ["Evidence", "Information used to support or challenge a claim."], ["Fact", "A statement that can be checked against evidence."], ["Opinion", "A judgment or preference that may not be settled by checking a single observation."], ["Credibility", "How trustworthy a source or piece of evidence is for a particular claim."]],
        rule: "Match each piece of evidence to the claim it supports. Check who was counted, how information was gathered, what is missing, and whether the conclusion goes beyond the evidence.",
        examples: { easy: "A recorded count can be checked; calling a corner 'best' expresses a preference.", medium: "A poll of library social-media followers may not represent all residents.", hard: "An app-open rate among installers cannot establish the reach among every family." },
        use: "Use these checks for editorials, school proposals, surveys, online claims, and personal connections to a text.",
        mistakes: ["Calling a claim true because it includes a number.", "Treating a small or biased sample as everyone.", "Confusing a personal connection with evidence that proves an argument."]
      }
    },
    {
      grade: 10, id: "bias-and-credibility", title: "Bias, Persuasion & Source Credibility",
      topicList: ["Evaluating arguments", "Bias and point of view", "Persuasive language", "Fact-checking", "Source credibility", "Objective and subjective statements", "Misleading reasoning"],
      passages: {
        easy: {
          passage: "A school poster says, 'Our new refill station is a brilliant choice!' It also reports that students filled 310 bottles during its first week, based on the station's counter. The count can be checked against the counter, while 'brilliant' signals the poster's positive opinion. The poster does not compare the station with other ways to reduce plastic.",
          questions: [
            { prompt: "Which word most clearly signals persuasive opinion?", choices: ["brilliant", "week", "counter", "bottles"], correct: "brilliant", explanation: "'Brilliant' is evaluative language rather than a neutral measurement." },
            { prompt: "What supports the claim that the station was used?", choices: ["The counter recorded 310 fills", "The word 'brilliant'", "The poster is colorful", "The school has a hallway"], correct: "The counter recorded 310 fills", explanation: "The reported count is evidence of use." },
            { prompt: "What is missing from a comparison of effectiveness?", choices: ["Information about other ways to reduce plastic", "The station's color", "A longer slogan", "More opinion words"], correct: "Information about other ways to reduce plastic", explanation: "The passage says the poster makes no comparison with alternatives." }
          ]
        },
        medium: {
          passage: "Two local reports discuss a proposed ferry schedule. The operator's notice says the change will 'unlock reliable travel' and gives the planned departure times. A commuters' association lists missed connections from a three-day diary but does not state how members were chosen. Both sources provide useful details, yet each has a perspective: the operator describes its plan, while the association records selected commuters' experiences. Checking a longer period and published on-time data could clarify the disagreement.",
          questions: [
            { prompt: "Which phrase is most clearly promotional?", choices: ["unlock reliable travel", "three-day diary", "departure times", "longer period"], correct: "unlock reliable travel", explanation: "The phrase promises a positive outcome rather than simply describing a schedule." },
            { prompt: "Why should readers ask how association members were chosen?", choices: ["To judge whether the diary represents commuters more broadly", "To verify the operator's slogan", "To find the ferry color", "To determine the planned departure times"], correct: "To judge whether the diary represents commuters more broadly", explanation: "Selection affects how far the recorded experiences can be generalized." },
            { prompt: "Which evidence could best help evaluate the disagreement?", choices: ["A longer series of published on-time and connection data", "A second copy of the operator's slogan", "One unrelated travel story", "A vote on which report sounds nicer"], correct: "A longer series of published on-time and connection data", explanation: "Comparable operational records could test claims from both perspectives." }
          ]
        },
        hard: {
          passage: "A sponsored article argues that a particular study app improves examination results. It quotes a 12-point average increase among students who chose to use the app, then describes a school that adopted it and saw scores rise the following term. The article does not report a comparison group, prior score trends, or whether the app sponsor funded the evaluation. The observations are worth investigating, but self-selection, other changes, and sponsorship could affect the apparent result. A controlled comparison and transparent funding disclosure would make the claim easier to assess.",
          questions: [
            { prompt: "Which issue most weakens the claim that the app caused the score increase?", choices: ["No comparison group or prior trend is reported", "The article mentions an examination", "Some students chose an app", "The results are described in points"], correct: "No comparison group or prior trend is reported", explanation: "Without a comparison or baseline, other factors may explain the increase." },
            { prompt: "How could self-selection affect the result?", choices: ["Students choosing the app may differ from nonusers in other relevant ways", "It guarantees random assignment", "It proves the app cannot help anyone", "It removes the need to examine scores"], correct: "Students choosing the app may differ from nonusers in other relevant ways", explanation: "A self-selected group may not be comparable to a control group." },
            { prompt: "Why is sponsor disclosure relevant?", choices: ["It lets readers assess a possible interest affecting how results are presented", "It proves every sponsored claim is false", "It replaces a comparison group", "It changes the arithmetic mean"], correct: "It lets readers assess a possible interest affecting how results are presented", explanation: "A financial relationship is context for evaluating, not automatic disproof of, a claim." }
          ]
        }
      },
      lesson: {
        intro: "Bias is a perspective that may shape selection or presentation; it is not automatically proof that a statement is false. Separate verifiable information from persuasive language and examine source methods.",
        terms: [["Bias", "A tendency or perspective that can influence what is selected or emphasized."], ["Persuasive technique", "Language or structure used to influence an audience."], ["Objective statement", "A statement presented as checkable information."], ["Credibility", "Trustworthiness for a specific claim, based on source, methods, and evidence."]],
        rule: "Identify the claim, trace its evidence, check what is omitted, compare independent sources, and consider the source's expertise and interests.",
        examples: { easy: "The counter's 310 fills are checkable; 'brilliant' is an approving judgment.", medium: "Both ferry reports have useful but limited viewpoints; longer comparable records can test them.", hard: "A score increase after adoption does not prove causation without a suitable comparison and baseline." },
        use: "Apply source checks when reading advertisements, sponsored posts, editorials, reports, and fact-checks.",
        mistakes: ["Assuming emotionally strong language is evidence.", "Assuming a source with a perspective must be entirely wrong.", "Confusing correlation or sequence with causation."]
      }
    },
    {
      grade: 11, id: "contemporary-literature", title: "Contemporary Literature & Interpretation",
      topicList: ["21st-century literature", "Contemporary themes and social context", "Character development", "Symbolism and figurative language", "Author's perspective", "Literature and society"],
      passages: {
        easy: {
          passage: "At the end of the market day, Sela folded the paper sign that read 'Fresh mangoes.' Her grandmother turned the blank side outward and wrote tomorrow's price. Sela added a small drawing of a sun beside the words. The next morning, the sign stood between their baskets, its old letters hidden but its paper still useful.",
          questions: [
            { prompt: "What does the family do with the old sign?", choices: ["They reuse it for the next day's prices", "They throw away the baskets", "They stop selling mangoes", "They paint the market"], correct: "They reuse it for the next day's prices", explanation: "Grandmother writes a new price on the sign's blank side." },
            { prompt: "What could the reused sign symbolize?", choices: ["Making something useful from what remains", "A promise to close the market", "A fear of sunlight", "A lost basket"], correct: "Making something useful from what remains", explanation: "The sign changes purpose but continues to serve the family." },
            { prompt: "Which detail shows Sela contributes her own idea?", choices: ["She draws a sun beside the words", "The day ends", "The baskets are present", "The sign is made of paper"], correct: "She draws a sun beside the words", explanation: "The drawing is Sela's addition to the sign." }
          ]
        },
        medium: {
          passage: "During the town's annual river festival, Niko filmed the lanterns from the bridge while his aunt stood below with a bucket. He thought she was waiting for the parade. She explained that families along the bank had agreed to collect floating decorations after the ceremony. Niko lowered his phone and joined her. In the video he later shared, the brightest moment was not the lanterns drifting past, but the neighbors passing a full bucket hand to hand.",
          questions: [
            { prompt: "How does Niko's view of the festival change?", choices: ["He shifts from recording the spectacle to joining community care", "He decides the river is empty", "He refuses to speak to his aunt", "He thinks lanterns are useless"], correct: "He shifts from recording the spectacle to joining community care", explanation: "He puts down his phone and helps collect decorations." },
            { prompt: "What might the hand-to-hand bucket symbolize?", choices: ["Shared responsibility among neighbors", "A contest between families", "A parade route", "The end of the festival"], correct: "Shared responsibility among neighbors", explanation: "Neighbors cooperate to care for the riverbank." },
            { prompt: "Which theme is best supported?", choices: ["A community celebration can include responsibility for its effects", "Technology always harms a festival", "Traditions should never change", "One person must clean alone"], correct: "A community celebration can include responsibility for its effects", explanation: "The story links celebration with collective cleanup." }
          ]
        },
        hard: {
          passage: "The relocation notice was pasted over the old sari-sari store's hand-painted hours. In the novel's final scene, Mara carries the notice to the new apartment but leaves the faded sign on the wall for one more day. Her brother calls it clutter; she says the painted letters are the only map their grandmother ever needed. Outside, workers mark the next building for demolition. The narrator never tells us whether Mara keeps the sign. Instead, the story ends with her tracing one letter while the wall vibrates.",
          questions: [
            { prompt: "What tension does the sign most strongly represent?", choices: ["The pull between practical relocation and preserving shared memory", "A disagreement about store prices only", "A plan to stop construction permanently", "A conflict over handwriting lessons"], correct: "The pull between practical relocation and preserving shared memory", explanation: "The sign links family memory to a place that is about to change." },
            { prompt: "Why might the author leave the sign's fate unresolved?", choices: ["To invite readers to consider what can be carried forward when a place changes", "To show the narrator forgot the ending", "To prove Mara dislikes her family", "To explain how to build a wall"], correct: "To invite readers to consider what can be carried forward when a place changes", explanation: "The open ending makes preservation and loss a question for the reader." },
            { prompt: "How does the setting shape the scene's meaning?", choices: ["Demolition makes the personal memory feel vulnerable to social change", "The apartment proves the shop never existed", "The wall removes the family's connection", "The notice turns the scene into a comedy"], correct: "Demolition makes the personal memory feel vulnerable to social change", explanation: "The marked building places an intimate memory beside redevelopment." }
          ]
        }
      },
      lesson: {
        intro: "Literary interpretation connects specific details to larger ideas. A symbol can gather meaning through how it changes in a story; context helps explain why a conflict matters.",
        terms: [["Theme", "A broader idea developed through a text, not just its subject."], ["Symbol", "An image or object that gathers meaning beyond its literal role."], ["Perspective", "The viewpoint through which events are presented."], ["Context", "Cultural, historical, and social circumstances that inform a text."]],
        rule: "Make an interpretation, cite a concrete detail, and explain how the detail supports the interpretation. More than one reading can be defensible when each fits the text.",
        examples: { easy: "The sign is literally reused and can suggest resourcefulness because its purpose changes while its usefulness remains.", medium: "Niko's lowered phone and shared bucket support a theme of community responsibility.", hard: "The unresolved sign and demolition allow a reading about memory under pressure from relocation." },
        use: "Use close reading when discussing contemporary fiction, poetry, drama, and texts that engage with community or social change.",
        mistakes: ["Treating a theme as a one-word topic.", "Assigning a symbol meaning without evidence from the text.", "Claiming the author's intention with certainty when the text leaves room for interpretation."]
      }
    },
    {
      grade: 12, id: "academic-reading-synthesis", title: "Academic Reading & Synthesis",
      topicList: ["Critical and academic reading", "Technical vocabulary in context", "Claims, evidence, and assumptions", "Comparing sources", "Synthesis and implications", "Evidence-based conclusions"],
      passages: {
        easy: {
          passage: "Source A reports that a classroom's average temperature fell from 31°C to 29°C after curtains were installed. Source B explains that an average combines measurements into one summary value. The two sources together show a lower reported average after installation, but they do not tell us whether every classroom cooled by the same amount.",
          questions: [
            { prompt: "What change does Source A report?", choices: ["The average fell by 2°C", "Every room fell by 2°C", "The curtains raised the average", "No temperatures were measured"], correct: "The average fell by 2°C", explanation: "31°C minus 29°C equals a reported 2°C decrease in the average." },
            { prompt: "What limitation is stated?", choices: ["The sources do not show whether every room changed equally", "The sources give no numbers", "The sources define a classroom", "The sources disagree about curtains"], correct: "The sources do not show whether every room changed equally", explanation: "An average does not reveal the result for each room." },
            { prompt: "What does the word 'average' mean here?", choices: ["A summary value calculated from measurements", "The hottest single room", "A type of curtain", "A prediction about next year"], correct: "A summary value calculated from measurements", explanation: "Source B explicitly describes an average as a summary value." }
          ]
        },
        medium: {
          passage: "A campus report finds that students who used a quiet study room completed more practice items than students who did not. A separate interview study says users valued fewer interruptions. The report notes that students chose whether to enter the room; it did not assign them randomly. Read together, the sources suggest that students value quiet and that room users completed more practice, but they do not establish that the room alone caused the difference.",
          questions: [
            { prompt: "Which synthesis best represents both sources?", choices: ["Users valued fewer interruptions and completed more practice, though self-selection limits causal claims", "The room caused every student to study more", "The interviews measured practice-item completion", "The report proves students dislike quiet"], correct: "Users valued fewer interruptions and completed more practice, though self-selection limits causal claims", explanation: "It combines the interview finding, reported association, and design limitation." },
            { prompt: "What assumption would be needed to claim the room caused higher completion?", choices: ["That users and nonusers did not differ in other relevant ways", "That every student used the room", "That interviews contain numbers", "That practice items have no answers"], correct: "That users and nonusers did not differ in other relevant ways", explanation: "Self-selection means groups may differ for reasons besides room access." },
            { prompt: "What does the interview study add?", choices: ["A description of users' reasons and experiences", "Random assignment", "A measurement of every student's score", "Proof of causation"], correct: "A description of users' reasons and experiences", explanation: "Interviews provide context about perceived interruptions, not causal proof." }
          ]
        },
        hard: {
          passage: "A review of three studies on community gardens reports increased vegetable access in two sites and no measurable change in the third. One study measured harvests; another surveyed household purchases; the third tracked participation but not food intake. The review proposes that local gardens may improve access when harvests are distributed regularly, while noting that the studies used different outcomes and follow-up periods. It cautions against treating participation as a direct measure of nutrition.",
          questions: [
            { prompt: "Which conclusion best synthesizes the evidence?", choices: ["Gardens may improve access in some settings, but different measures and mixed results limit a universal claim", "Every garden improves nutrition", "Participation directly measures food intake", "The three studies used identical methods"], correct: "Gardens may improve access in some settings, but different measures and mixed results limit a universal claim", explanation: "It reflects the two positive sites, one unchanged site, and differences in measurement." },
            { prompt: "Why should participation not be treated as a direct measure of nutrition?", choices: ["Taking part does not itself show what food people consumed", "Participation is always harmful", "Harvests cannot be measured", "Nutrition has no relation to food"], correct: "Taking part does not itself show what food people consumed", explanation: "Participation and food intake are different outcomes." },
            { prompt: "What does the condition about regular distribution do in the review's claim?", choices: ["It narrows the proposed conclusion to a circumstance supported by the synthesis", "It proves every site distributed harvests", "It erases the unchanged result", "It changes the studies' original methods"], correct: "It narrows the proposed conclusion to a circumstance supported by the synthesis", explanation: "The condition avoids an overbroad claim about all gardens." }
          ]
        }
      },
      lesson: {
        intro: "Synthesis brings sources into conversation. Preserve what each source actually measured, distinguish association from cause, and identify assumptions and limits before drawing a conclusion.",
        terms: [["Synthesis", "A reasoned account that combines relevant ideas from multiple sources."], ["Assumption", "An idea treated as true without being established by the evidence at hand."], ["Implication", "A consequence or meaning that follows from a claim or finding."], ["Operational measure", "The specific way a concept is measured in a study."]],
        rule: "Compare questions, samples, measures, and time periods. State where findings agree or differ, then make a conclusion no broader than the evidence.",
        examples: { easy: "A lower room average does not mean every room cooled by the same amount.", medium: "The study-room sources suggest valued quiet and an association, not proof of cause.", hard: "Garden participation, harvest, purchase, and intake are distinct measures; synthesis must preserve that distinction." },
        use: "Apply synthesis to academic articles, research summaries, policy discussions, and technical reports.",
        mistakes: ["Blending source claims until their differences disappear.", "Treating association as cause.", "Using a broad conclusion that exceeds the samples or measures."]
      }
    }
  ];

  const math = [
    {
      grade: 7, id: "data-and-graphs", title: "Data Collection, Tables & Graphs",
      topicList: ["Collecting and organizing data", "Tables and graphs", "Interpreting and comparing data", "Choosing a suitable display"],
      skill: "Organize observations so the data can be read, compared, and communicated accurately.",
      terms: [["Frequency", "The number of times a value or category occurs."], ["Data set", "A collection of observations gathered for a question."], ["Scale", "The intervals used on a graph axis."], ["Category", "A group used to sort observations."]],
      rule: "Use a table to organize exact counts. Choose a bar graph for categories, label axes and units, and check the scale before comparing values.",
      examples: { easy: "If 6 students choose mango and 4 choose banana, the table should show counts 6 and 4.", medium: "A bar chart with a vertical scale of 2 must be read by intervals, not by the grid-line count alone.", hard: "When comparing two classes, use the same category definitions and a consistent scale so differences are meaningful." },
      use: "Class surveys, attendance summaries, and tracking weather observations.",
      mistakes: ["Forgetting axis labels or units.", "Starting a graph scale at an unexplained value.", "Claiming a cause from a graph that only shows counts."]
    },
    {
      grade: 7, id: "integer-operations", title: "Integers & Integer Operations",
      topicList: ["Positive and negative integers", "Addition and subtraction", "Multiplication and division", "Real-world integer situations"],
      skill: "Represent signed quantities and apply operation rules with attention to direction and sign.",
      terms: [["Integer", "A whole number, its negative, or zero."], ["Opposites", "Numbers the same distance from zero in opposite directions."], ["Absolute value", "Distance from zero, which is never negative."]],
      rule: "For addition, same signs add their distances and keep the sign; different signs subtract distances and keep the sign of the greater absolute value. Subtracting a number means adding its opposite. In multiplication and division, equal signs give positive and different signs give negative.",
      examples: { easy: "−3 + 8 = 5 because the distances differ by 5 and 8 has the greater absolute value.", medium: "−6 − (−4) = −6 + 4 = −2.", hard: "−3[4 − (−2)] = −3(6) = −18; simplify inside parentheses before multiplying." },
      use: "Temperature changes, elevations, game scores, and money owed or gained.",
      mistakes: ["Assuming subtracting always makes a number smaller.", "Dropping parentheses around a negative number.", "Using addition sign rules for multiplication."]
    },
    {
      grade: 7, id: "simple-equations", title: "One- and Multi-Step Equations",
      topicList: ["Solving simple equations", "Inverse operations", "Checking solutions", "Word problems"],
      skill: "Find the value that makes an equation true while preserving equality.",
      terms: [["Variable", "A symbol representing an unknown or changing value."], ["Inverse operations", "Operations that undo one another, such as addition and subtraction."], ["Solution", "A value that makes an equation true."]],
      rule: "Apply the same operation to both sides. Undo addition or subtraction before multiplication or division, then substitute the result to check.",
      examples: { easy: "x + 7 = 15; subtract 7 from both sides, so x = 8.", medium: "3x + 4 = 19; subtract 4, then divide by 3: x = 5.", hard: "2(x − 3) + 4 = 18; expand or undo operations carefully to get x = 10." },
      use: "Finding an unknown cost, distance, or number from a relationship.",
      mistakes: ["Changing only one side of an equation.", "Undoing operations in the wrong order.", "Not checking the answer in the original equation."]
    },
    {
      grade: 8, id: "linear-equations", title: "Linear Equations",
      topicList: ["Multi-step linear equations", "Variables on both sides", "Equivalent equations", "Modeling situations"],
      skill: "Solve linear equations using equivalent operations and interpret the solution in context.",
      terms: [["Coefficient", "The number multiplying a variable."], ["Like terms", "Terms with the same variable part and exponent."], ["Equivalent equation", "An equation with the same solution set as the original."]],
      rule: "Simplify each side, collect variable terms on one side and constants on the other, divide by the nonzero coefficient, and check.",
      examples: { easy: "4x − 6 = 18 gives 4x = 24, so x = 6.", medium: "5x + 2 = 2x + 17 gives 3x = 15, so x = 5.", hard: "3(2x − 1) = 4x + 9 gives 6x − 3 = 4x + 9, then x = 6." },
      use: "Comparing plans with a fixed fee and a per-use cost.",
      mistakes: ["Combining unlike terms.", "Forgetting to distribute across every term in parentheses.", "Dividing by zero or skipping a check."]
    },
    {
      grade: 8, id: "probability-and-sample-spaces", title: "Probability & Sample Spaces",
      topicList: ["Simple events", "Sample spaces", "Theoretical probability", "Fractions, decimals, and percentages"],
      skill: "Describe possible outcomes and compare favorable outcomes with all equally likely outcomes.",
      terms: [["Sample space", "The complete set of possible outcomes."], ["Event", "An outcome or group of outcomes of interest."], ["Theoretical probability", "Favorable equally likely outcomes divided by total equally likely outcomes."]],
      rule: "For equally likely outcomes, P(event) = favorable outcomes / total outcomes. A probability is from 0 to 1; multiply by 100 to express it as a percent.",
      examples: { easy: "A fair coin has 1 head outcome in 2 outcomes, so P(head) = 1/2.", medium: "A bag with 3 red and 5 blue counters has P(red) = 3/8.", hard: "For two independent coin tosses, the sample space is HH, HT, TH, TT; P(exactly one head) = 2/4 = 1/2." },
      use: "Games of chance, surveys, and describing uncertainty in everyday decisions.",
      mistakes: ["Counting outcomes that are not equally likely as equal.", "Leaving out an outcome in the sample space.", "Reporting a probability above 1."]
    },
    {
      grade: 9, id: "quadratic-functions", title: "Quadratic Functions & Representations",
      topicList: ["Quadratic functions", "Evaluating expressions", "Roots and intercepts", "Graph features and applications"],
      skill: "Interpret a quadratic rule and connect its values, roots, and graph features.",
      terms: [["Quadratic function", "A function whose highest variable power is 2."], ["Root", "An input that makes a function's output zero."], ["Vertex", "The turning point of a parabola."], ["Axis of symmetry", "A line through the vertex that divides the parabola into matching halves."]],
      rule: "For f(x)=ax²+bx+c, substitute the input using parentheses. The axis of symmetry is x=−b/(2a); roots are inputs for which f(x)=0.",
      examples: { easy: "For f(x)=x²+2, f(3)=3²+2=11.", medium: "For f(x)=x²−4x+3, the axis is x=−(−4)/(2)=2.", hard: "For f(x)=−x²+6x−5, the axis is x=3 and f(3)=4, so the vertex is (3,4), a maximum because a<0." },
      use: "Modeling a projectile's height, an area relationship, or a changing quantity with a turning point.",
      mistakes: ["Forgetting to square a negative input in parentheses.", "Confusing a root with the vertex.", "Ignoring whether a is positive or negative when interpreting the graph."]
    },
    {
      grade: 9, id: "quadratic-equations", title: "Solving Quadratic Equations",
      topicList: ["Quadratic equations", "Factoring", "Roots and solutions", "Checking solutions and applications"],
      skill: "Find inputs that make a quadratic expression equal zero and verify them in the original equation.",
      terms: [["Standard form", "An equation written ax²+bx+c=0, with a not equal to zero."], ["Factor", "An expression multiplied by another expression to produce a product."], ["Zero-product property", "If a product is zero, at least one factor must be zero."]],
      rule: "Set the equation equal to zero, factor when possible, and use the zero-product property. Check each root by substitution.",
      examples: { easy: "x²−9=0 factors as (x−3)(x+3)=0, so x=3 or x=−3.", medium: "x²−5x+6=0 factors as (x−2)(x−3)=0, so x=2 or 3.", hard: "2x²−8x=0 factors as 2x(x−4)=0, so x=0 or 4; do not divide away the possible zero root." },
      use: "Find dimensions, intercepts, or times when a modeled quantity reaches zero.",
      mistakes: ["Forgetting to set the equation equal to zero.", "Keeping only one root.", "Dividing by a variable and losing a possible solution."]
    },
    {
      grade: 10, id: "circle-geometry", title: "Circle Geometry: Chords, Arcs & Tangents",
      topicList: ["Chords and tangents", "Central and inscribed angles", "Intersecting chords", "Tangent and secant relationships"],
      skill: "Use circle relationships and identify which theorem applies to an angle or segment configuration.",
      terms: [["Chord", "A segment whose endpoints lie on the circle."], ["Tangent", "A line that touches a circle at one point and is perpendicular to the radius there."], ["Inscribed angle", "An angle with its vertex on the circle."], ["Secant", "A line that intersects a circle at two points."]],
      rule: "A central angle equals its intercepted arc measure. An inscribed angle is half its intercepted arc. An angle formed by intersecting chords inside is half the sum of the intercepted arcs; an exterior angle formed by two secants is half the difference of the far and near arcs.",
      examples: { easy: "A central angle intercepting 80° has measure 80°.", medium: "Two chords intersect inside and intercept 100° and 70° arcs; the angle is (100+70)/2=85°.", hard: "Two secants from an exterior point intercept far and near arcs of 150° and 70°; the exterior angle is (150−70)/2=40°." },
      use: "Designing round structures, interpreting wheels, and solving diagram-based geometry.",
      mistakes: ["Using the inscribed-angle rule for a central angle.", "Forgetting a tangent is perpendicular to the radius at contact.", "Using a difference instead of a sum for intersecting chords inside a circle."]
    },
    {
      grade: 10, id: "compound-probability", title: "Probability of Multiple Events",
      topicList: ["Compound events", "Independent events", "Sample spaces", "Interpreting multi-step probability"],
      skill: "Represent multi-step outcomes and use independence only when the event structure supports it.",
      terms: [["Compound event", "An event involving two or more steps or conditions."], ["Independent events", "Events where one outcome does not change the probability of the other."], ["Tree diagram", "A branching display of successive outcomes."]],
      rule: "For independent events, multiply probabilities for 'and'. For mutually exclusive alternatives, add probabilities for 'or'. Without replacement, update the total after each draw.",
      examples: { easy: "Two independent fair coin tosses: P(two heads)=1/2×1/2=1/4.", medium: "A bag has 3 red and 2 blue counters. Without replacement, P(two red)=3/5×2/4=3/10.", hard: "For a fair die, P(even or greater than 4)=3/6+2/6−1/6=4/6; subtract the overlap {6} once." },
      use: "Games, quality checks, and situations with repeated selections or combined conditions.",
      mistakes: ["Assuming events are independent when drawing without replacement.", "Adding probabilities for an 'and' event.", "Double-counting outcomes in overlapping 'or' events."]
    },
    {
      grade: 11, id: "central-tendency", title: "Statistics: Mean, Median & Mode",
      topicList: ["Mean", "Median", "Mode", "Interpreting central tendency"],
      skill: "Choose and interpret a measure that represents the center of a dataset appropriately.",
      terms: [["Mean", "The sum of values divided by the number of values."], ["Median", "The middle value after ordering; average the middle pair when count is even."], ["Mode", "The most frequent value or values."]],
      rule: "Order values before finding the median. The mean uses every value and is sensitive to extreme values; the median is often more resistant.",
      examples: { easy: "For 2, 4, 6, the mean is 12/3=4 and the median is 4.", medium: "For 3, 5, 5, 9, the median is (5+5)/2=5 and the mode is 5.", hard: "For incomes 10, 11, 12, 13, 54 (thousands), compare mean 20 with median 12; the outlier pulls the mean upward." },
      use: "Summarizing test results, measurements, or survey responses.",
      mistakes: ["Forgetting to sort before finding the median.", "Assuming every set has exactly one mode.", "Using the mean without considering extreme values."]
    },
    {
      grade: 11, id: "variability-and-distributions", title: "Variability, Variance & Standard Deviation",
      topicList: ["Range and variability", "Variance", "Standard deviation", "Probability distributions and interpretation"],
      skill: "Describe how spread out data are and interpret variability in context.",
      terms: [["Range", "Maximum minus minimum."], ["Variance", "The mean of squared deviations from the mean for a population."], ["Standard deviation", "The square root of variance, expressed in the data's units."], ["Distribution", "A description of the values and their frequencies or probabilities."]],
      rule: "For a population, variance σ² = Σ(x−μ)²/N and standard deviation σ = √σ². State whether you use population or sample formulas.",
      examples: { easy: "For 4, 6, 8, the range is 8−4=4.", medium: "For 2, 4, 6, mean=4; population variance=(4+0+4)/3=8/3 and σ≈1.63.", hard: "Compare spread along with center: datasets can share a mean but have different standard deviations." },
      use: "Comparing consistency in measurements, performance, and probability outcomes.",
      mistakes: ["Forgetting to square deviations before averaging.", "Using N and n−1 without identifying population or sample.", "Treating standard deviation as a percentage."]
    },
    {
      grade: 12, subject: "Chemistry", id: "gas-laws", title: "Gas Laws: Avogadro, Combined & Ideal",
      topicList: ["Avogadro's Law", "Combined Gas Law", "Ideal Gas Law", "Pressure, volume, temperature, and amount", "Kelvin conversion and unit consistency"],
      skill: "Select a gas relationship from the quantities held constant, use Kelvin, and track units.",
      terms: [["Pressure P", "Force per area exerted by gas particles."], ["Volume V", "Space occupied by a gas."], ["Temperature T", "Use absolute temperature in kelvin for gas-law calculations."], ["Amount n", "Amount of gas in moles."], ["Gas constant R", "For P in atm, V in L, n in mol, use R≈0.08206 L·atm·mol⁻¹·K⁻¹."]],
      rule: "Avogadro: V₁/n₁=V₂/n₂ at constant P,T. Combined: P₁V₁/T₁=P₂V₂/T₂ at constant n. Ideal: PV=nRT. Convert °C to K by adding 273.15.",
      examples: { easy: "A gas at 300 K is heated to 600 K at constant pressure and amount; its volume doubles by Charles's relationship (V/T constant).", medium: "If V₁=2.0 L, T₁=300 K, T₂=450 K and pressure is constant, V₂=2.0×450/300=3.0 L.", hard: "For n=1.00 mol, T=300 K, V=24.6 L, P=nRT/V≈(1×0.08206×300)/24.6≈1.00 atm." },
      use: "Inflating balloons, weather and gas storage, and interpreting pressure-volume-temperature changes.",
      mistakes: ["Using Celsius instead of kelvin.", "Mixing units that do not match R.", "Using a law that assumes a quantity is constant when it changes."]
    },
    {
      grade: 12, subject: "Physics", id: "measurement-and-statistics", title: "Measurement, Units & Experimental Statistics",
      topicList: ["Physical quantities and units", "Unit conversions", "Arithmetic mean", "Standard deviation", "Measurement variation and consistency"],
      skill: "Convert quantities with dimensional reasoning and summarize repeated measurements with center and spread.",
      terms: [["Physical quantity", "A measurable property expressed as a number and unit."], ["Conversion factor", "An equivalent ratio used to change units without changing a quantity."], ["Mean", "The arithmetic average of observations."], ["Standard deviation", "A measure of typical spread around the mean."]],
      rule: "Multiply by conversion factors arranged so unwanted units cancel. For repeated measurements, calculate the mean; use a stated population or sample standard-deviation formula and interpret the result in the original unit.",
      examples: { easy: "2.5 m × 100 cm/1 m = 250 cm; meters cancel.", medium: "For 2.0, 2.2, 2.4 cm, mean=(2.0+2.2+2.4)/3=2.2 cm.", hard: "For 2, 4, 6 cm as a population, mean=4 cm, variance=8/3 cm² and σ≈1.63 cm." },
      use: "Laboratory measurements, comparing instrument consistency, and reporting experimental results.",
      mistakes: ["Multiplying by the conversion ratio upside down.", "Reporting a number without its unit.", "Comparing standard deviations from different units without converting."]
    }
  ];

  const levels = {
    easy: { label: "Easy", guide: "Start with a worked example, use clear steps, and check each clue or operation.", hint: "Look for the key term or the first relationship in the example.", reward: 2 },
    medium: { label: "Medium", guide: "Connect two or more details or steps; use the worked example as a strategy, not a script.", hint: "Identify what is known, what is asked, and which rule connects them.", reward: 4 },
    hard: { label: "Hard", guide: "Apply the idea to a less familiar case, justify the choice of evidence or method, and check limitations.", hint: "State the assumption or relationship before calculating or interpreting.", reward: 6 }
  };

  function makeLesson(topic, difficulty) {
    const level = levels[difficulty];
    return {
      grade: topic.grade,
      mode: topic.mode,
      subject: topic.subject || "",
      difficulty: level.label,
      title: topic.title,
      objectives: [
        `Explain the key ideas in ${topic.title.toLowerCase()}.`,
        `Apply the ${level.label.toLowerCase()}-level skill to an example.`,
        "Check whether your conclusion or solution is supported."
      ],
      introduction: topic.lesson?.intro || topic.skill,
      explanation: topic.lesson?.rule || topic.skill,
      keyTerms: topic.lesson?.terms || topic.terms || [],
      rule: topic.lesson?.rule || topic.rule || topic.skill,
      example: topic.lesson?.examples?.[difficulty] || topic.examples?.[difficulty] || "",
      realLife: topic.lesson?.use || topic.use || "",
      commonMistakes: topic.lesson?.mistakes || topic.mistakes || [],
      recap: `${topic.skill || topic.lesson?.intro || topic.title} ${topic.lesson?.rule || topic.rule || ""}`,
      guidance: level.guide,
      hint: level.hint
    };
  }

  function randomizeQuestion(question, index) {
    const choices = question.choices.map((label, choiceIndex) => ({ id: `choice-${choiceIndex}`, label }));
    for (let i = choices.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [choices[i], choices[j]] = [choices[j], choices[i]];
    }
    const correctChoice = choices.find((choice) => choice.label === question.correct);
    if (!correctChoice || new Set(choices.map((choice) => choice.label)).size !== 4) {
      throw new Error(`Invalid answer choices for learning question ${question.id || index}.`);
    }
    return {
      id: question.id || `q${index + 1}`,
      prompt: question.prompt,
      choices,
      correctId: correctChoice.id,
      correctAnswer: question.correct,
      explanation: question.explanation,
      skill: question.skill || ""
    };
  }

  function question(prompt, correct, distractors, explanation, id) {
    const choices = [...new Set([String(correct), ...distractors.map(String)])];
    for (let value = 1; choices.length < 4; value += 1) choices.push(String(`${correct} (${value})`));
    return { id, prompt, correct: String(correct), choices: choices.slice(0, 4), explanation };
  }

  function nQuestion(prompt, correct, explanation, id, step = 1) {
    return question(prompt, correct, [Number(correct) + step, Number(correct) - step, Number(correct) + step * 2], explanation, id);
  }

  function mathQuestions(topic, difficulty) {
    const hard = difficulty === "hard";
    const medium = difficulty === "medium";
    const values = hard ? [17, 9, 6] : medium ? [11, 7, 4] : [8, 5, 3];
    let items;
    switch (topic.id) {
      case "data-and-graphs": {
        const sets = hard
          ? [[18, 24, 21, 27], [12, 16, 20, 24], [15, 18, 21, 24]]
          : medium
            ? [[4, 6, 8, 10], [3, 5, 5, 7], [2, 4, 6, 8]]
            : [[2, 4, 6], [1, 3, 5], [3, 4, 5]];
        items = sets.map((set, i) => {
          if (i === 0) {
            const answer = set[set.length - 1];
            const categories = hard ? "Class A: 18; Class B: 24; Class C: 21; Class D: 27" : medium ? "Red: 4; Blue: 6; Green: 8; Yellow: 10" : "Mango: 2; Banana: 4; Guava: 6";
            const winner = hard ? "Class D" : medium ? "Yellow" : "Guava";
            return question(`A frequency table shows ${categories}. Which category has the greatest frequency?`, winner,
              [hard ? "Class A" : medium ? "Red" : "Mango", hard ? "Class C" : medium ? "Blue" : "Banana", "All categories are equal"],
              `Compare the frequencies in the table. The greatest value is ${answer}, recorded for ${winner}.`, `q${i + 1}`);
          }
          if (i === 1) {
            const sum = set.reduce((a, b) => a + b, 0);
            const answer = Math.round(sum / set.length * 100) / 100;
            return nQuestion(`A table records ${set.join(", ")} for ${set.length} days. What is the mean daily value?`, answer, `Add the ${set.length} values to get ${sum}, then divide by ${set.length}: ${answer}.`, `q${i + 1}`);
          }
          const answer = hard ? "A bar graph with the same scale for both classes" : "A bar graph with labeled categories";
          return question(hard ? "Two classes are compared across the same four activity categories. Which display makes category counts easiest to compare fairly?"
            : "Which graph is suitable for comparing counts in named categories?",
          answer,
          hard ? ["Two pie charts with different scales", "A line graph with no time order", "A list without category labels"]
            : ["A line graph for unordered names", "A picture with no key", "A list without category labels"],
          hard ? "A grouped bar graph with common category labels and the same scale supports direct comparison."
            : "Bar graphs compare frequencies for separate categories; labels make the values interpretable.", `q${i + 1}`);
        });
        break;
      }
      case "integer-operations": {
        const triples = hard ? [[-18, 7, -4], [23, -15, 8], [-12, -9, 6]]
          : medium ? [[-9, 14, -3], [16, -8, -5], [-11, 6, 4]]
            : [[-4, 9, 2], [7, -3, 5], [-6, -2, 3]];
        items = triples.map(([a, b, c], i) => {
          const answer = a + b - c;
          return nQuestion(`Evaluate ${a} + (${b}) − (${c}).`, answer, `Subtracting ${c} means adding its opposite: ${a} + ${b} + (${-c}) = ${answer}.`, `q${i + 1}`);
        });
        break;
      }
      case "simple-equations":
      case "linear-equations": {
        const equations = topic.id === "simple-equations"
          ? (hard ? [[3, 4, 25], [2, -5, 13], [4, 6, 34]] : medium ? [[3, 2, 20], [5, -4, 21], [2, 7, 25]] : [[1, 5, 12], [1, -3, 8], [1, 7, 15]])
          : (hard ? [[3, 5, 2, 17], [4, -3, 2, 9], [5, 7, 3, 19]] : medium ? [[4, 2, 2, 12], [3, 5, 2, 10], [5, 1, 3, 9]] : [[2, 3, 1, 11], [3, 2, 1, 12], [4, 1, 2, 13]]);
        items = equations.map((entry, i) => {
          if (topic.id === "simple-equations") {
            const [a, b, c] = entry;
            const answer = (c - b) / a;
            return question(`Solve ${a === 1 ? "" : `${a}x`} ${b < 0 ? `− ${Math.abs(b)}` : `+ ${b}`} = ${c}.`, [answer, `${answer}`][0],
              [answer + 1, answer - 1, answer + 2], `Undo ${b >= 0 ? "addition" : "subtraction"} first, then divide by ${a}. Substitution gives x=${answer}.`, `q${i + 1}`);
          }
          const [a, b, c, d] = entry;
          const answer = (d - b) / (a - c);
          return question(`Solve ${a}x + ${b} = ${c}x + ${d}.`, answer, [answer + 1, answer - 1, answer + 2], `Collect x terms: ${a - c}x = ${d - b}, so x=${answer}. Check in both sides.`, `q${i + 1}`);
        });
        break;
      }
      case "probability-and-sample-spaces":
      {
        const cases = hard
          ? [{ prompt: "A spinner has 8 equal sectors: 3 red, 2 blue, and 3 green. What is P(not blue)?", answer: "3/4", exp: "Not blue includes 3 red and 3 green sectors: 6/8=3/4." },
            { prompt: "A fair die is rolled. How many outcomes are in the sample space?", answer: 6, exp: "The sample space is {1,2,3,4,5,6}, containing 6 outcomes." },
            { prompt: "A bag contains 4 red and 6 blue counters. What is P(red) as a percentage?", answer: "40%", exp: "P(red)=4/10=0.4=40%." }]
          : medium
            ? [{ prompt: "A fair die is rolled. What is the probability of getting a number greater than 4?", answer: "1/3", exp: "Favorable outcomes are 5 and 6, so P=2/6=1/3." },
              { prompt: "A bag has 3 green and 5 yellow counters. What is P(yellow)?", answer: "5/8", exp: "There are 5 yellow outcomes among 8 equally likely counters." },
              { prompt: "A fair die is rolled. What is P(an even number)?", answer: "1/2", exp: "The even outcomes are 2, 4, and 6: 3/6=1/2." }]
            : [{ prompt: "A fair coin is tossed. What is the sample space?", answer: "{heads, tails}", exp: "A single fair coin toss can result in heads or tails." },
              { prompt: "A fair die is rolled. What is P(rolling a 1)?", answer: "1/6", exp: "There is one favorable outcome among six equally likely outcomes." },
              { prompt: "A bag has 2 red and 2 blue counters. What is P(red)?", answer: "1/2", exp: "Two of the four counters are red, so 2/4=1/2." }];
        items = cases.map((entry, i) => question(entry.prompt, entry.answer, entry.options || [entry.answer + " more likely", "0", "1"], entry.exp, `q${i + 1}`));
        break;
      }
      case "compound-probability": {
        const fractions = hard ? [[3, 5, 2, 4], [4, 7, 3, 6], [5, 8, 4, 7]]
          : medium ? [[2, 5, 2, 4], [3, 6, 2, 5], [3, 7, 2, 4]]
            : [[1, 2, 1, 2], [1, 3, 1, 2], [2, 5, 1, 2]];
        items = fractions.map(([a, b, c, d], i) => {
          const numerator = a * c, denominator = b * d;
          const divisor = gcd(numerator, denominator);
          const answer = `${numerator / divisor}/${denominator / divisor}`;
          return question(`Two independent events have probabilities ${a}/${b} and ${c}/${d}. What is the probability that both occur?`, answer,
            [`${a}/${b}`, `${Math.min(denominator, numerator + 1)}/${denominator}`, `${numerator}/${denominator}`],
            `For independent events, multiply: (${a}/${b})(${c}/${d})=${numerator}/${denominator}=${answer}.`, `q${i + 1}`);
        });
        break;
      }
      case "quadratic-functions": {
        const examples = hard ? [[-1, 6, -5, 4], [2, -3, 1, -2], [1, -4, 3, 5]]
          : medium ? [[1, -4, 3, 2], [1, 2, -3, -1], [2, -4, 1, 3]]
            : [[1, 0, 2, 3], [1, 1, 1, 2], [2, 0, 1, -2]];
        items = examples.map(([a, b, c, x], i) => {
          const answer = a * x * x + b * x + c;
          return nQuestion(`For f(x)=${a}x² ${b < 0 ? `− ${Math.abs(b)}x` : b ? `+ ${b}x` : ""} ${c < 0 ? `− ${Math.abs(c)}` : `+ ${c}`}, find f(${x}).`, answer,
            `Substitute ${x}: ${a}(${x})² ${b < 0 ? `− ${Math.abs(b)}(${x})` : b ? `+ ${b}(${x})` : ""} ${c < 0 ? `− ${Math.abs(c)}` : `+ ${c}`} = ${answer}.`, `q${i + 1}`);
        });
        break;
      }
      case "quadratic-equations": {
        const roots = hard ? [[0, 6], [-2, 5], [-4, 3]] : medium ? [[2, 5], [-3, 4], [-1, 6]] : [[-3, 3], [-2, 2], [-4, 4]];
        items = roots.map(([a, b], i) => {
          const linear = -(a + b);
          const answer = `x = ${a} or x = ${b}`;
          return question(`Solve x² ${linear < 0 ? "−" : "+"} ${Math.abs(linear)}x ${a * b < 0 ? "−" : "+"} ${Math.abs(a * b)} = 0.`, answer,
            [`x = ${-a} or x = ${-b}`, `x = ${a + b}`, `x = ${a * b}`],
            `Factor as (x ${a < 0 ? "+" : "−"} ${Math.abs(a)})(x ${b < 0 ? "+" : "−"} ${Math.abs(b)})=0. The zero-product property gives ${answer}.`, `q${i + 1}`);
        });
        break;
      }
      case "circle-geometry": {
        const arcs = hard ? [[110, 50], [140, 60], [125, 35]] : medium ? [[100, 70], [120, 40], [90, 50]] : [[80, 0], [100, 0], [120, 0]];
        items = arcs.map(([a, b], i) => {
          const answer = hard ? (a - b) / 2 : medium ? (a + b) / 2 : a / 2;
          const prompt = hard
            ? `Two secants meet outside a circle. Their far and near intercepted arcs are ${a}° and ${b}°. Find the exterior angle.`
            : medium
              ? `Two chords intersect inside a circle and intercept arcs of ${a}° and ${b}°. Find the angle measure.`
              : `An inscribed angle intercepts an arc of ${a}°. Find the angle measure.`;
          const explanation = hard
            ? `An exterior secant angle is half the difference of the far and near arcs: (${a}−${b})/2=${answer}°.`
            : medium
              ? `An inside chord angle is half the sum of the intercepted arcs: (${a}+${b})/2=${answer}°.`
              : `An inscribed angle is half its intercepted arc: ${a}/2=${answer}°.`;
          return nQuestion(prompt, answer, explanation, `q${i + 1}`);
        });
        break;
      }
      case "central-tendency": {
        const sets = hard ? [[4, 5, 6, 7, 28], [8, 10, 11, 13, 18], [3, 7, 7, 9, 24]]
          : medium ? [[4, 6, 6, 8], [3, 5, 7, 9], [2, 4, 4, 10]]
            : [[2, 4, 6], [3, 3, 6], [1, 5, 9]];
        items = sets.map((set, i) => {
          const ordered = [...set].sort((a, b) => a - b);
          if (i === 0) {
            const answer = Math.round(set.reduce((sum, value) => sum + value, 0) / set.length * 100) / 100;
            return nQuestion(`Find the mean of ${set.join(", ")}.`, answer,
              `Add the values to get ${set.reduce((sum, value) => sum + value, 0)}, then divide by ${set.length}: ${answer}.`, `q${i + 1}`);
          }
          if (i === 1) {
            const answer = set.length % 2 ? ordered[(set.length - 1) / 2] : (ordered[set.length / 2 - 1] + ordered[set.length / 2]) / 2;
            return nQuestion(`Find the median of ${set.join(", ")}.`, answer,
              `Order the values as ${ordered.join(", ")}. The middle${set.length % 2 ? " value" : " pair's mean"} is ${answer}.`, `q${i + 1}`);
          }
          const frequencies = new Map();
          set.forEach((value) => frequencies.set(value, (frequencies.get(value) || 0) + 1));
          const maxFrequency = Math.max(...frequencies.values());
          const answer = maxFrequency === 1 ? "No mode" : [...frequencies].filter(([, count]) => count === maxFrequency).map(([value]) => value).join(" and ");
          const incorrectValues = maxFrequency === 1
            ? [String(set[0]), String(set[1]), "There is no data"]
            : [...new Set(set.map(String))].filter((value) => value !== answer).concat("No mode", `Frequency ${maxFrequency}`).slice(0, 3);
          return question(`Find the mode of ${set.join(", ")}.`, answer,
            incorrectValues.slice(0, 3),
            maxFrequency === 1 ? "Every value occurs once, so no value occurs more often than the others."
              : `The value(s) occurring most often are ${answer}; each appears ${maxFrequency} times.`, `q${i + 1}`);
        });
        break;
      }
      case "variability-and-distributions": {
        const sets = hard ? [[2, 4, 6], [4, 7, 10], [6, 8, 10]] : medium ? [[1, 3, 5], [2, 4, 6], [3, 5, 7]] : [[2, 4, 6], [1, 2, 3], [4, 5, 6]];
        items = sets.map((set, i) => {
          if (!medium && !hard) {
            const answer = set[set.length - 1] - set[0];
            return nQuestion(`Find the range of ${set.join(", ")}.`, answer, `Range = maximum − minimum = ${set[set.length - 1]} − ${set[0]} = ${answer}.`, `q${i + 1}`);
          }
          const mean = set.reduce((sum, value) => sum + value, 0) / set.length;
          const variance = set.reduce((sum, value) => sum + (value - mean) ** 2, 0) / set.length;
          const answer = Math.round(Math.sqrt(variance) * 100) / 100;
          return question(`Find the population standard deviation of ${set.join(", ")} (round to 2 decimals).`, answer.toFixed(2),
            [variance.toFixed(2), (answer + 1).toFixed(2), (answer / 2).toFixed(2)],
            `Mean=${mean}. Population variance is Σ(x−${mean})²/${set.length}=${variance.toFixed(2)}; its square root is ${answer.toFixed(2)}.`, `q${i + 1}`);
        });
        break;
      }
      case "measurement-and-statistics": {
        const sets = hard ? [[2, 4, 6], [4, 7, 10], [6, 8, 10]] : medium ? [[1.8, 2.0, 2.2], [4.1, 4.3, 4.5], [9.6, 9.8, 10.0]] : [[1, 2, 3], [2, 4, 6], [3, 4, 5]];
        items = sets.map((set, i) => {
          if (i === 0) {
            if (hard) return question("Convert 3.6 km to metres.", 3600, [36, 360, 36000], "1 km=1000 m, so 3.6×1000=3600 m.", `q${i + 1}`);
            if (medium) return question("Convert 2.5 m to centimetres.", 250, [25, 205, 2500], "1 m=100 cm, so 2.5×100=250 cm.", `q${i + 1}`);
            return question("Convert 2.5 m to centimetres.", 250, [25, 205, 2500], "Multiply by 100 cm per metre; metres cancel, leaving 250 cm.", `q${i + 1}`);
          }
          if (i === 1 && !hard) {
            const mean = set.reduce((sum, value) => sum + value, 0) / set.length;
            return nQuestion(`Find the arithmetic mean of measurements ${set.join(", ")} cm.`, Number(mean.toFixed(2)),
              `Add the measurements and divide by 3: (${set.join("+")})/3=${mean.toFixed(2)} cm.`, `q${i + 1}`);
          }
          const mean = set.reduce((sum, value) => sum + value, 0) / set.length;
          const variance = set.reduce((sum, value) => sum + (value - mean) ** 2, 0) / set.length;
          const answer = Math.round(Math.sqrt(variance) * 100) / 100;
          return question(`Find the population standard deviation of measurements ${set.join(", ")} ${hard ? "m" : "cm"} (round to 2 decimals).`, answer.toFixed(2),
            [variance.toFixed(2), (answer + 1).toFixed(2), (answer / 2).toFixed(2)],
            `Mean=${mean.toFixed(2)}. The population variance is ${variance.toFixed(2)}; its square root is ${answer.toFixed(2)} ${hard ? "m" : "cm"}.`, `q${i + 1}`);
        });
        break;
      }
      case "gas-laws": {
        const cases = hard
          ? [{ prompt: "An ideal gas has n=2.00 mol, T=300 K, V=49.2 L. Using R=0.0821 L·atm·mol⁻¹·K⁻¹, find P.", answer: 1.00, exp: "P=nRT/V=(2.00×0.0821×300)/49.2≈1.00 atm." },
            { prompt: "At constant pressure and temperature, 2.0 mol occupies 5.0 L. What volume will 3.2 mol occupy?", answer: 8.0, exp: "Avogadro's law: V₂=V₁n₂/n₁=5.0×3.2/2.0=8.0 L." },
            { prompt: "A gas has P₁=1.2 atm, V₁=2.0 L, T₁=300 K. If P₂=0.8 atm and T₂=400 K, find V₂.", answer: 4.0, exp: "Combined law: V₂=P₁V₁T₂/(P₂T₁)=(1.2×2.0×400)/(0.8×300)=4.0 L." }]
          : medium
            ? [{ prompt: "At constant pressure, a 2.0 L gas sample at 300 K is heated to 450 K. Find the new volume.", answer: 3.0, exp: "V₁/T₁=V₂/T₂, so V₂=2.0×450/300=3.0 L." },
              { prompt: "At constant pressure and temperature, 1.5 mol occupies 6.0 L. What volume does 2.0 mol occupy?", answer: 8.0, exp: "V₂=V₁n₂/n₁=6.0×2.0/1.5=8.0 L." },
              { prompt: "Convert 27°C to kelvin for a gas-law calculation.", answer: 300.15, exp: "T(K)=T(°C)+273.15=27+273.15=300.15 K." }]
            : [{ prompt: "Which temperature must be used in a gas-law calculation?", answer: "Kelvin", options: ["Celsius", "Kelvin", "Fahrenheit"], exp: "Gas-law temperature is absolute temperature, measured in kelvin." },
              { prompt: "Convert 0°C to kelvin.", answer: 273.15, exp: "Add 273.15: 0+273.15=273.15 K." },
              { prompt: "At constant pressure and temperature, if the amount of gas doubles, what happens to its volume?", answer: "It doubles", options: ["It halves", "It doubles", "It stays zero"], exp: "Avogadro's law states V is directly proportional to n when pressure and temperature stay constant." }];
        items = cases.map((entry, i) => question(entry.prompt, entry.answer, entry.options || [entry.answer + 1, entry.answer - 1, entry.answer + 2], entry.exp, `q${i + 1}`));
        break;
      }
      default:
        throw new Error(`No question generator is defined for ${topic.id}.`);
    }
    return items.map((item, index) => randomizeQuestion({ ...item, id: `q${index + 1}` }, index));
  }

  function gcd(a, b) { return b ? gcd(b, a % b) : Math.abs(a); }

  function buildQuestions(topic, difficulty) {
    if (topic.mode === "basa") return topic.passages[difficulty].questions.map((item, index) => randomizeQuestion({ ...item, id: `q${index + 1}` }, index));
    return mathQuestions(topic, difficulty);
  }

  function getTopics(grade, mode, subject = "") {
    return catalog.filter((topic) => topic.grade === grade && topic.mode === mode && (!subject || topic.subject === subject));
  }

  function getSubjects(grade) {
    return [...new Set(math.filter((topic) => topic.grade === grade && topic.subject).map((topic) => topic.subject))];
  }

  const catalog = [
    ...reading.map((topic) => ({ ...topic, mode: "basa" })),
    ...math.map((topic) => ({ ...topic, mode: "bilang" }))
  ];

  window.QUESTAR_LEARNING = Object.freeze({
    catalog,
    grades: [7, 8, 9, 10, 11, 12],
    difficulties: ["easy", "medium", "hard"],
    levelInfo: levels,
    getTopics,
    getSubjects,
    getTopic: (grade, mode, id) => catalog.find((topic) => topic.grade === grade && topic.mode === mode && topic.id === id) || null,
    getReadingPassage: (topic, difficulty) => topic.mode === "basa" ? topic.passages[difficulty].passage : "",
    getLesson: makeLesson,
    buildQuestions
  });
})();
