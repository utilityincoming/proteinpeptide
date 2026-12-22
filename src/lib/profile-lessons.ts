import type { Compound } from "./compound";

type Lesson = {
  edited: string;
  title: string;
  introduction: string;
  references: [label: string, url: string][];
  study: string;
  setup: string;
  findings: [label: string, finding: string][];
  takeaway: string;
  challenge: string;
  choices: [answer: string, feedback: string][];
  explain: string;
};

export const profileLessons: Partial<Record<string, Lesson>> = {
  triptorelin: {
    edited: "2026-12-22",
    title: "What counted as the return of a period?",
    introduction: "Chemotherapy can interrupt menstrual periods. Researchers studied whether adding triptorelin during chemotherapy for breast cancer changed the chances of periods returning.",
    references: [["PubChem · Triptorelin", "https://pubchem.ncbi.nlm.nih.gov/compound/25074470"]],
    study: "pmid-26720025",
    setup: "The study included 281 women who had not reached menopause. The team counted a period as having returned if someone had at least one menstrual cycle after treatment. Here are the estimated percentages who reached that point within five years.",
    findings: [
      ["Chemotherapy with triptorelin", "An estimated 72.6% had at least one cycle."],
      ["Chemotherapy alone", "An estimated 64.0% had at least one cycle."],
    ],
    takeaway: "The estimate was higher with triptorelin. How clear the difference looked depended on whether the researchers accounted for age. One cycle was enough to count, so neither percentage tells us how many people went on to have regular periods.",
    challenge: "A library counts a member as active if they borrow at least one book during the year. It reports that 80% of members were active. What can you conclude?",
    choices: [
      ["80% borrowed a book every month", "A member who borrowed just one book in April still qualified. You would need monthly records to check that claim."],
      ["80% borrowed at least one book that year", "Yes. The definition gives a minimum. It leaves open how often each member returned."],
    ],
    explain: "A headline says that 72.6% had regular periods for five years. Rewrite it using what the researchers actually counted.",
  },
  "insulin-degludec": {
    edited: "2026-12-22",
    title: "Can a trial meet its goal without finding a winner?",
    introduction: "Insulin degludec and insulin glargine are long-acting forms of insulin. In the DEVOTE trial, researchers asked whether the risk of a serious heart or blood vessel event with degludec stayed within a limit they set in advance.",
    references: [["PubChem · Insulin degludec", "https://pubchem.ncbi.nlm.nih.gov/compound/118984462"]],
    study: "pmid-28605603",
    setup: "Researchers randomly assigned 7,637 people with type 2 diabetes to two groups. They counted the first heart attack or stroke a person survived, or death from heart or blood vessel disease.",
    findings: [
      ["Insulin degludec", "325 of 3,818 people had one of these events (8.5%)."],
      ["Insulin glargine", "356 of 3,819 people had one of these events (9.3%)."],
    ],
    takeaway: "The team allowed for uncertainty and found that degludec met the limit set before the trial. Researchers call this test noninferiority. The results were also consistent with equal risk. The smaller percentage alone can’t establish that degludec prevented more events.",
    challenge: "A school will accept a new bus route if it takes at most five minutes longer than the old one. The trip takes two minutes longer. Which claim fits?",
    choices: [
      ["The route met the time limit", "Yes. The extra two minutes fit within the five-minute allowance. Being faster would be a separate goal."],
      ["The new route was faster", "The new trip took two minutes longer. Passing the school’s test still allows a slightly longer trip."],
    ],
    explain: "How would you answer someone who points to 8.5% and says the trial proved degludec was better? Explain the question the trial set out to answer.",
  },
  "bpc-157": {
    edited: "2026-12-22",
    title: "What can a phone survey tell us about knee pain?",
    introduction: "BPC-157 is a research peptide. A team reviewed medical records and called people to ask whether their knee pain had improved. Before looking at the answers, ask who took part and what the team could check by phone.",
    references: [["PubChem · BPC-157", "https://pubchem.ncbi.nlm.nih.gov/compound/9941957"]],
    study: "pmid-34324435",
    setup: "The team reviewed 17 records and reached 16 people. Four had received a combination of two peptides. The researchers reported their answers separately.",
    findings: [
      ["The group who received BPC-157 alone", "11 of 12 people reported that their knee pain improved."],
      ["The missing comparison", "The team had no group of similar people who received no BPC-157. We don’t know how many would have felt better over the same time without it."],
    ],
    takeaway: "People can describe their pain directly. Their answers alone can’t tell us what caused the change or whether damaged tissue healed. The survey also gives us little information about people outside this small group.",
    challenge: "Eleven of twelve students who joined a homework club say math feels easier. What would help you test whether the club caused that change?",
    choices: [
      ["Ask the same students to rate the club out of ten", "That would tell you how much they liked it. They might also have found math easier as the school year went on."],
      ["Randomly offer places now or later and survey both groups", "Yes. Ask everyone the same question at the start and again before the second group joins. Compare how much each group changed."],
    ],
    explain: "A friend says the survey proves BPC-157 repairs tendons. Name the outcome the team measured and one comparison the study lacked.",
  },
  "insulin-aspart": {
    edited: "2026-12-22",
    title: "Why does the trial report a gap of 0.29 when you get 0.3?",
    introduction: "Insulin aspart helps control blood sugar. The SUSTAIN 11 trial compared it with semaglutide using HbA1c, a blood test that reflects average blood sugar over about three months.",
    references: [["PubChem · Insulin aspart", "https://pubchem.ncbi.nlm.nih.gov/compound/16132418"],
      ["NIDDK · The A1C test", "https://www.niddk.nih.gov/health-information/diagnostic-tests/a1c-test"]],
    study: "pmid-35546450",
    setup: "In the trial, 1,748 adults with type 2 diabetes continued insulin glargine and metformin. They added one of two medicines. After 52 weeks, researchers reported the average drop in HbA1c for each group to one decimal place.",
    findings: [
      ["Added insulin aspart", "The average drop was 1.2 percentage points."],
      ["Added semaglutide", "The average drop was 1.5 percentage points."],
    ],
    takeaway: "Subtracting the displayed numbers gives 0.3 percentage points. The paper reports an estimated gap of 0.29 points. That rounds to 0.3. You can’t recover the extra decimal from the rounded group results alone.",
    challenge: "Two runners finish in 12.24 and 12.53 seconds. The scoreboard shows 12.2 and 12.5. Which gap would you report to the nearest hundredth?",
    choices: [
      ["0.29 seconds", "Right. Subtract the original times first. The scoreboard dropped some information when it rounded the times."],
      ["0.30 seconds", "That matches the difference on the scoreboard. Use both digits after the decimal in the original times to get 0.29 seconds."],
    ],
    explain: "Why can the trial’s two reported drops and its estimate of the gap all be correct? Use the race times to explain.",
  },
  pasireotide: {
    edited: "2026-12-22",
    title: "How many people met both hormone targets?",
    introduction: "Pasireotide is a peptide shaped like a ring. Researchers compared it with octreotide in 358 people with acromegaly, a condition in which the body makes too much growth hormone.",
    references: [["DailyMed · Signifor LAR", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a0aad470-3f38-af97-e053-2995a90a383a"],
      ["NIDDK · Acromegaly", "https://www.niddk.nih.gov/health-information/endocrine-diseases/acromegaly"]],
    study: "pmid-24423324",
    setup: "At 12 months, the team checked two blood tests. Growth hormone had to be below a set level, and a second hormone called IGF-1 had to be in the normal range. Look at the pasireotide group first.",
    findings: [
      ["Checking each target separately", "48.3% met the growth hormone target. 38.6% had IGF-1 in the normal range."],
      ["Checking both together", "31.3% met both targets in the pasireotide group. In the octreotide group, 19.2% met both."],
    ],
    takeaway: "Imagine two overlapping circles, one for each target. People in the overlap belong to both circles. Adding the two separate percentages would count those people twice. The overlap can be no larger than the smaller circle.",
    challenge: "Of 30 students, 18 play music and 12 play a sport. Could 15 students do both?",
    choices: [
      ["Yes, because 18 plus 12 is 30", "Students who do both appear in both totals. Every student in the overlap has to be one of the 12 athletes."],
      ["No, at most 12 can do both", "Exactly. Even if every athlete also plays music, the overlap can reach only 12."],
    ],
    explain: "Sketch the two hormone circles. Where would you put someone who met the growth hormone target but had IGF-1 outside the normal range?",
  },
  hgh: {
    edited: "2026-12-22",
    title: "Can bones change after you stop growing taller?",
    introduction: "Human growth hormone (HGH) affects more than height. A measuring tape can tell you how tall someone is. A bone scan can measure the amount of mineral in their bones.",
    references: [["UniProt · Human growth hormone", "https://www.uniprot.org/uniprotkb/P01241/entry"]],
    study: "pmid-12679453",
    setup: "Researchers followed 24 teenagers with severe growth hormone deficiency who had finished growing taller. Chance determined who continued growth hormone treatment and who stopped. The team measured the change in bone mineral content over a year.",
    findings: [
      ["Teenagers who continued", "The middle change, called the median, was a 6.0% increase in bone mineral content."],
      ["Teenagers who stopped", "The median change was a 2.4% increase. That gives us a comparison for what happened over the same year without continued treatment."],
    ],
    takeaway: "Bone mineral content could still increase after height stopped changing. Did continuing treatment cause a bigger increase? The gap between these small groups was too uncertain to give a clear answer.",
    challenge: "A school adds a weekly reading session. Reading scores rise by six points over the year. Why check a similar class that kept its old schedule?",
    choices: [
      ["To see how much scores changed without the extra session", "Yes. If both classes gained six points, the gain alone would give little evidence for an extra benefit from the session."],
      ["To prove that every reader improved", "A class average can rise while some students lose points. You need each student’s scores to check that."],
    ],
    explain: "A friend credits the full 6.0% increase to continued treatment. How does the result in the other group change that story?",
  },
  insulin: {
    edited: "2026-12-22",
    title: "Why would researchers ask the same people to try both options?",
    introduction: "Human insulin has two chains of amino acids. Insulin lispro swaps the order of two building blocks in one chain. Researchers wanted to compare how often people experienced low blood sugar with each form of insulin.",
    references: [["UniProt · Human insulin", "https://www.uniprot.org/uniprotkb/P01308/entry"],
      ["DailyMed · Insulin lispro", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c8ecbd7a-0e22-4fc7-a503-faa58c1b6f3f"]],
    study: "pmid-9000704",
    setup: "A six-month study enrolled 1,008 people with diabetes. Each person tried regular human insulin during one period and insulin lispro during another. Researchers call this a crossover trial.",
    findings: [
      ["Regular human insulin", "Participants averaged 7.2 episodes of low blood sugar per person per 30 days."],
      ["Insulin lispro", "The same participants averaged 6.4 episodes per person per 30 days."],
    ],
    takeaway: "Comparing each person with themselves helps account for differences between people. Timing still matters. If everyone tried the same option second, a change over time could look like an effect of that option.",
    challenge: "Your class tests two keyboards. Everyone types faster on the second try. How could you separate the effect of practice from the effect of the keyboard?",
    choices: [
      ["Have everyone try keyboard A first again", "That still gives keyboard B the benefit of practice every time. The keyboard and the order change together."],
      ["Randomly assign half to start with each keyboard", "Yes. Each keyboard gets a turn going first and second. Now you can check whether one keyboard wins in both orders."],
    ],
    explain: "Why is it useful to have the same people try both options? Name one thing that could still change between the two periods.",
  },
  egf: {
    edited: "2026-12-22",
    title: "What did the wound spray add to routine care?",
    introduction: "Epidermal growth factor (EGF) is a protein that helps some cells grow. To test whether a spray containing EGF helped foot wounds heal, researchers had to decide what care the comparison group would receive.",
    references: [["UniProt · Epidermal growth factor", "https://www.uniprot.org/uniprotkb/P01133/entry"]],
    study: "pmid-29902542",
    setup: "At six medical centers, researchers randomly assigned 167 adults with diabetic foot ulcers to two groups. Everyone received routine wound care. The team tracked complete healing for up to 12 weeks.",
    findings: [
      ["Routine care plus EGF spray", "Among the 82 adults in this group, 73.2% had a wound that healed completely."],
      ["Routine care plus saltwater spray", "Among the 85 adults in this group, 50.6% had a wound that healed completely. The saltwater spray served as the placebo."],
    ],
    takeaway: "Keeping routine care and the spray step in both groups helped isolate what adding EGF changed. The study leaves open how well EGF spray would work on its own or on other kinds of wounds.",
    challenge: "You want to test whether music helps plants grow. The plants near the speaker also get more sunlight. What should you change?",
    choices: [
      ["Give both groups the same amount of light", "Yes. Keep light, water and plant type similar so the groups differ mainly in whether they hear music."],
      ["Play louder music for the sunnier group", "The sunnier plants still get both more light and more music. If they grow faster, either difference could explain it."],
    ],
    explain: "Why did the researchers give the comparison group a spray too? Describe the exact question that design helped them answer.",
  },
  epo: {
    edited: "2026-12-22",
    title: "Is a higher target always better?",
    introduction: "Erythropoietin (EPO) signals the body to make red blood cells. Those cells contain hemoglobin, a protein that carries oxygen. Epoetin alfa is a lab-made form of EPO.",
    references: [["UniProt · Erythropoietin", "https://www.uniprot.org/uniprotkb/P01588/entry"],
      ["FDA · Epogen label", "https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/103234s5378lbl.pdf"]],
    study: "pmid-17108343",
    setup: "The CHOIR trial enrolled 1,432 people with kidney disease and anemia. Both groups received epoetin alfa. The researchers set different goals for hemoglobin levels and tracked deaths, heart attacks, strokes and certain hospital stays for heart failure.",
    findings: [
      ["Higher target", "The goal was 13.5 grams of hemoglobin per deciliter of blood. Researchers counted 125 events among 715 people."],
      ["Lower target", "The goal was 11.3 grams per deciliter. Researchers counted 97 events among 717 people."],
    ],
    takeaway: "The group aiming for the higher level had more serious events. A target is a goal. It doesn’t tell you the exact level each person reached. The study compared two goals for the same medicine.",
    challenge: "Two teams aim for 100 or 60 practice shots each day. The team aiming for 100 wins more games. Did every player on that team take 100 shots daily?",
    choices: [
      ["Yes, because that was the team target", "Someone could miss practice or take extra shots. A target gives you the plan, but you still need a record of what happened."],
      ["We need the players’ practice logs", "Right. The logs could show how close each player came to the goal. The game results alone can’t tell you that."],
    ],
    explain: "A headline says CHOIR compared epoetin alfa with no treatment. Explain what both groups had in common and what differed.",
  },
  "interferon-alfa": {
    edited: "2026-12-22",
    title: "Why read the follow-up to a study?",
    introduction: "Interferon alfa-2b is a form of an immune system signaling protein. Researchers studied it after surgery for melanoma, a skin cancer. They wanted to know how long people lived without the cancer coming back and how long they lived overall.",
    references: [["UniProt · Interferon alpha-2", "https://www.uniprot.org/uniprotkb/P01563/entry"],
      ["Long-term follow-up · Figures 1A and 3A", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7428054/"]],
    study: "pmid-8558223",
    setup: "In the E1684 trial, people at high risk of melanoma returning after surgery joined one of two groups by chance. One group received interferon alfa-2b. The other had checkups without that treatment.",
    findings: [
      ["First report", "The interferon group went longer without a return of cancer or death. The researchers also found evidence that people in this group lived longer overall."],
      ["Longer follow-up", "The difference in time without a return of cancer or death held up. The researchers could no longer say with confidence that the interferon group lived longer overall."],
    ],
    takeaway: "A study report captures what researchers know at a particular time. As they follow people longer, more events can change the comparison. Check which finding held up before repeating an early headline.",
    challenge: "A class using flash cards scores higher on a quiz the next day. A month later, both classes score about the same. Which headline fits both quizzes?",
    choices: [
      ["The flash card class led early, then scores were similar", "Yes. The headline gives a time for each result and leaves open what might happen later."],
      ["Flash cards give students a lasting lead", "The next-day quiz supports an early lead. Check the month-later quiz before describing that lead as lasting."],
    ],
    explain: "Write a one-sentence update for someone who read only the first report. Which finding would you keep, and which would you qualify?",
  },
  filgrastim: {
    edited: "2026-12-22",
    title: "Why does one trial report three different head counts?",
    introduction: "Filgrastim helps the body make white blood cells called neutrophils. They help fight infections. Chemotherapy can leave people with too few neutrophils, a condition called neutropenia.",
    references: [["UniProt · G-CSF", "https://www.uniprot.org/uniprotkb/P09919/entry"],
      ["National Cancer Institute · Filgrastim", "https://www.cancer.gov/about-cancer/treatment/drugs/filgrastim"]],
    study: "pmid-1711156",
    setup: "Researchers randomly assigned 211 people receiving chemotherapy for small-cell lung cancer to filgrastim or a placebo. The study asked how often people developed a fever while their neutrophil count was low.",
    findings: [
      ["Checking safety", "The researchers could assess safety for 207 people. That’s four fewer than the original 211."],
      ["Checking the effect", "They could assess how well the treatment worked for 199 people. At least one episode of fever with neutropenia occurred in 40% of the filgrastim group and 77% of the placebo group."],
    ],
    takeaway: "Each percentage needs a denominator, the number of people it describes. The 40% applies to the filgrastim group in the analysis. Multiplying 40% by all 211 people would include the placebo group and people outside that analysis.",
    challenge: "Of 120 students invited to a survey, 90 reply. Two thirds of the replies favor a later start. How many students said yes?",
    choices: [
      ["80 students", "That’s two thirds of everyone invited. We don’t know what the 30 students who skipped the survey think."],
      ["60 students", "Yes. Divide the 90 replies into three groups of 30. Two groups make 60 students."],
    ],
    explain: "A classmate wants to calculate the exact number of people with fever and neutropenia from 40% and 199. What group size is missing? Why might rounding matter too?",
  },
  tirzepatide: {
    edited: "2026-12-22",
    title: "What’s the difference between a percent and a percentage point?",
    introduction: "Tirzepatide activates two types of receivers on cells, called GIP and GLP-1 receptors. A blood test called HbA1c reflects average blood sugar over about three months. The result is a percentage.",
    references: [["DailyMed · Mounjaro", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0818426a-53eb-4db7-9609-bbae1e7a3964"],
      ["NIDDK · The A1C test", "https://www.niddk.nih.gov/health-information/diagnostic-tests/a1c-test"]],
    study: "pmid-34170647",
    setup: "In SURPASS-2, researchers randomly assigned 1,879 adults with type 2 diabetes to four groups. They compared how much each group’s average HbA1c changed over 40 weeks.",
    findings: [
      ["Three tirzepatide groups", "The estimated average drops were 2.01, 2.24 and 2.30 percentage points."],
      ["One semaglutide group", "The estimated average drop was 1.86 percentage points."],
    ],
    takeaway: "Imagine a test result falling from 8% to 6%. Subtract to find the gap of 2 percentage points. Divide that gap by the starting value to find the relative decrease. Two divided by eight is one quarter, or 25%.",
    challenge: "Last year, 40% of students rode the bus. This year, 50% do. How would you describe the increase?",
    choices: [
      ["10 percentage points, or 25% relative to last year", "Yes. The gap is 50 − 40 = 10 points. Divide 10 by the original 40 to get 0.25, or 25%."],
      ["10% relative to last year", "A 10% increase on 40% adds only 4 percentage points. That would bring the share to 44%."],
    ],
    explain: "A classmate says a drop of two percentage points is always a 25% decrease. Use a different starting value to show why it matters.",
  },
  darbepoetin: {
    edited: "2026-12-22",
    title: "Can one treatment help in one way and harm in another?",
    introduction: "Darbepoetin alfa is a protein that helps the body make red blood cells. These cells carry oxygen. People with chronic kidney disease can develop anemia, a shortage of healthy red blood cells.",
    references: [["DailyMed · Aranesp", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0fd36cb9-c4f6-4167-93c9-8530865db3f9"]],
    study: "pmid-19880844",
    setup: "The TREAT trial followed 4,038 people with diabetes, kidney disease and anemia. Researchers assigned 2,012 to darbepoetin alfa and 2,026 to a placebo. People in the placebo group could still receive darbepoetin if their anemia became severe.",
    findings: [
      ["Fewer people received donor red blood cells", "In the darbepoetin group, 297 people received a red blood cell transfusion, compared with 496 in the placebo group."],
      ["More people had a stroke", "In the darbepoetin group, 101 people had a stroke, compared with 53 in the placebo group."],
    ],
    takeaway: "The two groups were nearly the same size. Even so, subtracting extra strokes from avoided transfusions would treat those events as equally serious. The trial also found no clear difference on either of its two main measures of heart and kidney outcomes, which both included death.",
    challenge: "A school changes its bus route. Fewer students arrive late, but more spend over an hour on the bus. What should the student paper report?",
    choices: [
      ["The new route is better for everyone", "Some students may now spend much longer traveling. An on-time arrival count leaves out that cost."],
      ["Both the change in lateness and the longer rides", "Yes. Readers can weigh the two effects. Ask which students experienced each change to learn more."],
    ],
    explain: "A headline says the trial was a success because fewer people had transfusions. What else would you want readers to know?",
  },
  hexarelin: {
    edited: "2026-12-22",
    title: "Does a rise in growth hormone mean deeper sleep?",
    introduction: "Hexarelin is a research peptide that can trigger growth hormone release. A blood sample can show how much of the hormone is present. To learn about sleep, researchers also recorded electrical activity in the brain.",
    references: [["PubChem · Hexarelin", "https://pubchem.ncbi.nlm.nih.gov/compound/6918297"]],
    study: "pmid-15177700",
    setup: "A study of seven healthy young volunteers compared hexarelin with a placebo, a substance without the active peptide. Researchers tracked hormones and brain waves during the night.",
    findings: [
      ["Blood samples", "Growth hormone levels were higher across the night with hexarelin."],
      ["Brain recordings", "Volunteers spent less time in a deep stage of sleep called stage 4 during the first half of the night."],
    ],
    takeaway: "Sometimes researchers use one measurement as a clue about another. Here, the hormone and sleep measurements went in different directions. The study was small, and these overnight results can’t tell us what happens over months.",
    challenge: "A reading app reports that students spent longer on each chapter. What would help you check whether they understood more?",
    choices: [
      ["Count how often they opened the app", "Opening the app tells you about activity. Someone could open a chapter many times because it was confusing."],
      ["Ask them to explain the main idea in a new example", "Yes. Compare their explanations before and after. Applying an idea gives you direct evidence of understanding."],
    ],
    explain: "A friend sees only the growth hormone result. Explain why you would also ask to see the brain recordings.",
  },
  ipamorelin: {
    edited: "2026-12-22",
    title: "Is a 7.3-hour gap enough to draw a conclusion?",
    introduction: "Ipamorelin is a research peptide. Scientists studied whether it could help people eat solid food again after surgery to remove part of the bowel.",
    references: [["PubChem · Ipamorelin", "https://pubchem.ncbi.nlm.nih.gov/compound/9831659"]],
    study: "pmid-25331030",
    setup: "The trial enrolled 117 people. Researchers timed how long it took from the first study treatment until each person could tolerate a standard solid meal. They compared the median times, the middle values when times are put in order.",
    findings: [
      ["Ipamorelin group", "The median time was 25.3 hours."],
      ["Placebo group", "The median time was 32.6 hours. This group received a look-alike treatment without ipamorelin."],
    ],
    takeaway: "The gap was 7.3 hours. The researchers found that the evidence was too uncertain to conclude that ipamorelin shortened the wait for a solid meal. This small trial included people with a wide range of medical conditions. It also leaves open whether a real difference exists.",
    challenge: "Two groups run a race. Their median times differ by one second. What would help you judge how much confidence to put in that gap?",
    choices: [
      ["The number of runners and how spread out their times were", "Yes. A one-second gap is easier to interpret when you can see whether times clustered closely or varied widely and how many people raced."],
      ["The median times written with more decimal places", "Extra digits can describe the same gap more precisely. They tell you nothing about variation among runners."],
    ],
    explain: "How can a study report a 7.3-hour difference and still leave the question open? Explain why the two middle values alone are only a start.",
  },
  lanreotide: {
    edited: "2026-12-22",
    title: "What does it mean to live without a tumor getting worse?",
    introduction: "Lanreotide is a ring-shaped peptide that mimics a hormone called somatostatin. In the CLARINET trial, researchers studied 204 people with advanced tumors called neuroendocrine tumors in the digestive system or pancreas.",
    references: [["DailyMed · Somatuline Depot", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6e4a41fd-a753-4362-87ee-8cc56ed3660d"]],
    study: "pmid-25014687",
    setup: "Researchers measured how long each person stayed alive without the disease getting worse. They called this progression-free survival. They estimated the share of each group that met both conditions at 24 months.",
    findings: [
      ["Lanreotide group", "An estimated 65.1% were alive without the disease getting worse."],
      ["Placebo group", "The estimate was 33.0% among people who received a look-alike treatment without lanreotide."],
    ],
    takeaway: "A person whose tumor stayed the same size could count toward that percentage. The trial found longer progression-free survival with lanreotide. It found no clear difference in overall survival, which tracks how long people live regardless of what the tumor does.",
    challenge: "A school checks 80 library books after a year. Of those, 60 have no new damage. Can the librarian say 60 books are in perfect condition?",
    choices: [
      ["Yes, if they have no new damage", "A book could have had a torn cover at the start and still have it a year later."],
      ["No, some could already have been damaged", "Exactly. A book can stay in the same condition all year and still need repairs."],
    ],
    explain: "Someone reads 65.1% as the percentage of people whose tumors disappeared. Give an example of someone who could count in that group while still having a tumor.",
  },
  "insulin-lispro": {
    edited: "2026-12-22",
    title: "How can someone have 6.4 episodes of low blood sugar?",
    introduction: "Insulin lispro is a rapid-acting form of insulin sold under names such as Humalog. It helps muscle and fat cells take up sugar from the blood. It also signals the liver to make less sugar.",
    references: [["DailyMed · Humalog, sections 11 and 12", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c8ecbd7a-0e22-4fc7-a503-faa58c1b6f3f"]],
    study: "pmid-9000704",
    setup: "In a six-month study, 1,008 people with diabetes tried both insulin lispro and regular human insulin at different times. This is called a crossover trial. Each person could serve as their own comparison.",
    findings: [
      ["With insulin lispro", "People averaged 6.4 episodes of low blood sugar per person every 30 days."],
      ["With regular human insulin", "People averaged 7.2 episodes per person over the same length of time."],
    ],
    takeaway: "An episode is a single event. One person can have several. Imagine five people who have 32 episodes in all over 30 days. Dividing 32 by 5 gives 6.4, even though each person’s count is a whole number.",
    challenge: "A coach counts 12 goals by six players. Can you tell how many players scored?",
    choices: [
      ["All six players must have scored", "One player could have scored all 12 goals. The team total would still be 12."],
      ["We need the individual scores", "Yes. The average is two goals per player. You need each player’s count to see how many scored at least once."],
    ],
    explain: "A friend reads 6.4 and thinks it means 6.4% of people had low blood sugar. Explain what the study counted.",
  },
  dulaglutide: {
    edited: "2026-12-22",
    title: "What gets hidden when a study combines three outcomes?",
    introduction: "Dulaglutide, sold as Trulicity, is a protein with two identical chains. Part of each chain mimics a hormone called GLP-1. It switches on the same signal receiver on cells, which is why scientists call it a GLP-1 receptor agonist.",
    references: [["DailyMed · Trulicity, sections 11 and 12", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=463050bd-2b1c-40f5-b3c3-0a04bb433309"]],
    study: "pmid-31189511",
    setup: "The REWIND trial followed 9,901 adults aged 50 or older with type 2 diabetes and heart or blood vessel risk factors or a past event. Researchers counted anyone who survived a heart attack, survived a stroke or died from heart or blood vessel disease. Only the first event counted for each person.",
    findings: [
      ["Dulaglutide group", "594 of 4,949 people had at least one of those events (12.0%)."],
      ["Placebo group", "663 of 4,952 people had at least one event (13.4%). A placebo looks like the study medicine but lacks its active ingredient."],
    ],
    takeaway: "Researchers call this combined measure a composite outcome. The percentage was lower in the dulaglutide group. To find out how much strokes alone contributed to the difference, you need the separate stroke results.",
    challenge: "A school tracks students who miss class or arrive late. The combined count falls from 40 to 30. What can the principal say?",
    choices: [
      ["Fewer students missed class or arrived late overall", "Yes. The combined count fell by ten. You still need the separate counts to see what changed."],
      ["Both absences and late arrivals fell", "Suppose ten fewer students arrived late and absences stayed the same. The total could fall even if only one category changed."],
    ],
    explain: "A headline says the trial found 12% of the dulaglutide group had a stroke. Rewrite it so a reader knows exactly what the 12% counts.",
  },
  "igf-1": {
    edited: "2026-12-22",
    title: "Does growing faster in year one predict final height?",
    introduction: "IGF-1 stands for insulin-like growth factor 1. It’s a protein made of 70 amino acids. Researchers studying growth often measure height velocity, which means how fast someone grows.",
    references: [["UniProt · Human IGF-1", "https://www.uniprot.org/uniprotkb/P05019/entry"]],
    study: "pmid-17192294",
    setup: "Researchers studied 76 children whose bodies responded poorly to growth hormone. These children had very low levels of IGF-1. The team tracked how quickly the children grew before and during treatment with a lab-made form of human IGF-1.",
    findings: [
      ["Before treatment", "The children grew at an average rate of 2.8 centimeters per year."],
      ["During the first year", "The average rate rose to 8.0 centimeters per year. It was lower in later years than in year one."],
    ],
    takeaway: "The average rate increased by 5.2 centimeters per year. Multiplying 8 by five would assume the first-year pace lasted five years. The follow-up showed that the pace changed. These children also had a rare condition, so the study can’t predict how tall a typical teenager will grow.",
    challenge: "A runner covers 400 meters in the first minute and then slows down. Can you use that first minute to work out the exact distance after five minutes?",
    choices: [
      ["Yes, the runner covered 2,000 meters", "That calculation assumes the runner kept the same pace. Which words in the question tells you the pace changed?"],
      ["No, we need the distances for the remaining minutes", "Right. Add the distance from each minute to get the total. A single minute tells you the pace for only that part of the run."],
    ],
    explain: "Explain the difference between measuring someone’s height today and measuring their growth rate. Which one needs measurements on two dates?",
  },
  "igf-1-lr3": {
    edited: "2026-12-22",
    title: "Does a larger share mean a larger animal?",
    introduction: "IGF-1 LR3, also called Long R3 IGF-I, is a modified form of IGF-1 used in research. The chain in the Protein Data Bank entry 3LRI contains 83 amino acids.",
    references: [["Protein Data Bank · 3LRI", "https://www.rcsb.org/structure/3LRI"]],
    study: "pmid-7561636",
    setup: "In a seven-day experiment with female guinea pigs, researchers asked two questions. Did the animals gain more weight overall? And how heavy were their kidneys compared with the size of their bodies?",
    findings: [
      ["Kidney weight per kilogram", "The guinea pigs that received Long R3 IGF-I had more grams of kidney tissue per kilogram of body weight than the control animals."],
      ["Whole-body weight gain", "The researchers found no clear evidence that the animals gained more weight overall."],
    ],
    takeaway: "A ratio compares two quantities. Here the researchers divided kidney weight by body weight. A larger ratio alone can’t tell you how much the whole animal grew. This experiment also can’t tell us how IGF-1 LR3 affects growth in people.",
    challenge: "A 100-page yearbook has 20 sports pages. Next year, a 90-page book has 27 sports pages. Which statement fits both numbers?",
    choices: [
      ["Sports took a bigger share of a shorter book", "Yes. The sports share rose from 20% to 30% while the book shrank by ten pages."],
      ["The whole book grew because sports took more space", "Count the pages in each book. The sports section grew by seven pages, but the book went from 100 pages to 90."],
    ],
    explain: "Someone says the guinea pigs grew bigger. Explain which measurement would support that claim and what the study actually found.",
  },
  dsip: {
    edited: "2026-12-22",
    title: "Does falling asleep faster mean you slept better?",
    introduction: "DSIP stands for delta sleep-inducing peptide. It’s a chain of nine amino acids. Its name suggests an effect, but how would you test it?",
    references: [["PubChem · DSIP sequence", "https://pubchem.ncbi.nlm.nih.gov/compound/68816"]],
    study: "pmid-1299794",
    setup: "Researchers studied 16 people who had trouble sleeping for a long time. Half received DSIP. The other half received a placebo, a look-alike treatment without DSIP. The researchers collected two kinds of evidence.",
    findings: [
      ["What the equipment recorded", "The DSIP group fell asleep sooner and spent a larger share of their time in bed asleep."],
      ["What people reported", "When asked how well they slept, participants reported no change in sleep quality."],
    ],
    takeaway: "Both findings can be true. A clock can tell you how long you were awake. Only you can say how the night felt. The researchers described the effects as weak and said changes in the placebo group could explain some of them.",
    challenge: "A school starts later. Sleep trackers record 25 extra minutes of sleep. Which headline can you defend?",
    choices: [
      ["Students feel more alert in class", "What did the trackers measure? To check alertness, ask students how alert they feel in class."],
      ["Trackers recorded longer sleep", "Yes. That matches the measurement. The trackers leave the question about alertness open."],
    ],
    explain: "A friend says DSIP improves sleep. Ask which part of sleep they mean, then explain what each source of evidence showed.",
  },
  liraglutide: {
    edited: "2026-12-22",
    title: "How big was the difference in the LEADER trial?",
    introduction: "Liraglutide is a peptide that mimics a hormone called GLP-1. Its chain has a fatty acid attached through a short link at position 26. Victoza is one brand that contains liraglutide.",
    references: [["DailyMed · Victoza, section 11", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1d18f106-0584-4fee-97ab-32771a64b809#section-10"]],
    study: "pmid-27295427",
    setup: "LEADER followed 9,340 people with type 2 diabetes at high risk of heart and blood vessel disease. Everyone received usual care. Researchers used chance to assign people to two groups. One also received liraglutide. The other received a placebo, a treatment without the active drug. The team counted the first of these events for each person — a heart attack or stroke they survived, or death from heart or blood vessel disease.",
    findings: [
      ["Placebo group", "694 of 4,672 people had one of these events. That’s 14.9%, or about 149 per 1,000."],
      ["Liraglutide group", "608 of 4,668 people had one of these events. That’s 13.0%, or about 130 per 1,000."],
    ],
    takeaway: "A percent tells you how many out of 100. Multiply by ten to compare groups of 1,000. The gap is 149 − 130, or about 19 fewer people per 1,000 over the study. The study followed people for a median of 3.8 years. These group results can’t predict what will happen to one person.",
    challenge: "At one school, 12 of 200 students cycle to class. At another, 8 of 100 cycle. Which school has the larger share of cyclists?",
    choices: [
      ["The school with 8 cyclists", "Yes. Divide 12 and 200 by two. Now you can compare 6 per 100 with 8 per 100."],
      ["The school with 12 cyclists", "That school has more cyclists and twice as many students. Halve both numbers to see why 12 out of 200 is only 6 out of 100."],
    ],
    explain: "Explain why the researchers needed to know how many people were in each group before they could compare the event counts.",
  },
  "insulin-glargine": {
    edited: "2026-12-22",
    title: "Can the same average hide different patterns?",
    introduction: "Insulin glargine is a long-acting form of insulin. Lantus is one brand name. Its label describes a gradual release with no sharp peak in blood insulin levels compared with another insulin called NPH. Blood sugar can still rise and fall.",
    references: [["DailyMed · Lantus, section 12.3", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3a97c40f-0c83-42d7-a8ee-484b208db4e3#section-11.3"],
      ["NIDDK · The A1C test", "https://www.niddk.nih.gov/health-information/diagnostic-tests/a1c-test"]],
    study: "pmid-16230722",
    setup: "A 26-week study compared insulin glargine with exenatide in people with type 2 diabetes. HbA1c is a blood test that reflects average blood sugar over the past three months. The average HbA1c drop was 1.11 percentage points in both groups.",
    findings: [
      ["After fasting", "Insulin glargine lowered fasting blood sugar more. Researchers measured it after a stretch without food."],
      ["After eating", "Exenatide reduced the rise in blood sugar after meals more."],
    ],
    takeaway: "An average combines many highs and lows into one number. To find out when the groups differed, the researchers needed measurements tied to meals.",
    challenge: "Sam scores 60 and 100 on two quizzes. Jo scores 80 both times. What can you tell from their shared average of 80 alone?",
    choices: [
      ["Both scored 80 on the first quiz", "Look at Sam’s first score. A high score can balance a low one, so the average can hide what happened on each quiz."],
      ["Their totals match over two quizzes", "Yes. Each total is 80 × 2 = 160. You need the separate scores to see whose results changed."],
    ],
    explain: "A friend thinks the two medicines had identical effects because HbA1c fell by the same amount. Which two measurements would you show them?",
  },
};

// Lesson edits affect publication metadata independently of clinical review.
export function profileModified(compound: Compound) {
  const edited = profileLessons[compound.slug]?.edited;
  return edited && edited > compound.lastReviewed ? edited : compound.lastReviewed;
}
