/* All words and questions live here.
 * Source: "BOS & EOS YOL 1 (Rework)" > tab "L2DS YOL1", EoS rows only (18 questions, 5 ILMs).
 * Every question keeps the idea and the correct answer of its source row. Only the way the child
 * answers it changes, and all 18 questions use a different type, so no two interactions repeat.
 *   mcq       pick one            mrq       pick all that apply
 *   dnd       drag into the box   match     drag each card to its partner
 *   sequence  drag into order     cat       drag each card into the right box
 * hint / why / the friends' lines were written for this activity; they are not in the sheet. */
(function () {
  var GUIDE = {
    mcq:      { tag: 'Choose', show: 'Tap ONE answer.', say: 'Tap one answer.' },
    mrq:      { tag: 'Pick two', show: 'Tap TWO answers.', say: 'Tap two answers.' },
    dnd:      { tag: 'Drag', show: 'Drag your answer into the box. You can also tap it.', say: 'Drag your answer into the box.' },
    match:    { tag: 'Match', show: 'Drag each card to its partner. You can also tap a card, then tap a spot.', say: 'Drag each card to its partner.' },
    sequence: { tag: 'Order', show: 'Drag the cards into the right order. You can also tap them in order.', say: 'Drag the cards into the right order.' },
    cat:      { tag: 'Sort', show: 'Drag each card into the right box. You can also tap a card, then tap a box.', say: 'Drag each card into the right box.' },
    bin:      { tag: 'Collect', show: 'Drag the right cards into the box. You can also tap a card.', say: 'Drag the right cards into the box.' },
    dropdown: { tag: 'Menu', show: 'Open each menu and choose the best answer.', say: 'Open each menu and choose the best answer.' },
    carousel: { tag: 'Browse', show: 'Use the arrows to look at each choice, then press Choose this one.', say: 'Use the arrows to look at each choice, then choose one.' },
    venn:     { tag: 'Picture', show: 'Tap a part of the picture to read it, then tap the one that fits.', say: 'Tap the part of the picture that fits.' },
    toggle:   { tag: 'True or false', show: 'Choose True or False for every line.', say: 'Choose true or false for every line.' },
    tiles:    { tag: 'Pick a card', show: 'Tap the big card that fits best.', say: 'Tap the big card that fits best.' },
    rows:     { tag: 'Tap rows', show: 'Tap every row that fits. Tap again to undo.', say: 'Tap every row that fits.' },
    swipe:    { tag: 'Swipe', show: 'Swipe the card left or right, or press a button.', say: 'Swipe each card left or right.' },
    slider:   { tag: 'Slide', show: 'Slide the dial to a stop, or tap a label.', say: 'Slide the dial to the best stop.' },
    sortspot: { tag: 'Sort and spot', show: 'Press Sort, then tap the mark that comes first.', say: 'Press sort, then tap the mark that comes first.' },
    stepper:  { tag: 'Dial it', show: 'Press plus or minus to set each number.', say: 'Press plus or minus to set each number.' },
    panels:   { tag: 'Compare', show: 'Look at both pictures and tap the better one.', say: 'Look at both pictures and tap the better one.' }
  };

  var C = window.CONTENT = {
    id: 'L2DS_Y1_EOS',
    title: 'Data Discovery Lab',
    xpFirst: 10,
    xpSecond: 5,
    guide: GUIDE,

    /* EoS intro script (signed off), split over two speech bubbles */
    opening: [
      'Hi, I’m Tessa! There are 18 questions. Read each one carefully and pick the most accurate answer. Let’s begin!'
    ],
    finale: [
      'Well done, Data Explorers! You have finished the challenge. Keep exploring and keep turning data into valuable insights.'
    ],

    milestones: [
      { ilm: 'L2DS01', name: 'Data Journey', zone: 'Pipeline Plaza', badge: 'Journey Badge',
        friend: { name: 'Pip', kind: 'delivery robot', img: 'c1' },
        intro: 'Hi, I’m Pip! Let’s follow data on its journey.',
        fact: '',
        outro: 'Milestone complete! Here is your Journey badge.',
        q: [
          { type: 'mcq', ask: 'Why is data important in decision-making?',
            options: ['It can create bias in decision outcomes.', 'It helps make informed choices.', 'It supports all routine decisions.'], a: 1,
            hint: 'Think of checking the weather before you pack. What do facts let you do?',
            why: 'Data gives you facts to compare, so you choose with knowledge and not with guesses.' },
          { type: 'dnd', ask: 'Which step comes first in the data journey?',
            pre: 'The first step in the data journey is', post: '.',
            items: ['Cleaning the data', 'Creating graphs', 'Collecting the data'], a: 2,
            hint: 'Two of these steps need something to work on. Which step gives them that?',
            why: 'You can only clean data or draw graphs after you have collected it.' },
          { type: 'mrq', ask: 'An analyst removes duplicate and irrelevant entries before analysis. Which TWO statements are true?',
            options: ['This process is called data cleaning.', 'It leaves only the data you can use.', 'This process is called data transformation.', 'It makes the dataset bigger.'], a: [0, 1],
            hint: 'Think about tidying a desk. What do you throw away, and what do you keep?',
            why: 'Removing repeated and unneeded entries is data cleaning. It leaves only the data you can use.' },
          { type: 'dropdown', ask: 'Survey responses are increasing fast. Choose the best way to handle each situation.',
            rows: ['A few survey answers on one page', 'Thousands of survey responses pouring in', 'The same response appearing many times'],
            options: ['Remove the duplicates', 'Count them by hand', 'Use data tools that handle large datasets'], a: [1, 2, 0],
            hint: 'Match by size: a few answers, a huge number of answers, and answers that repeat.',
            why: 'A huge number of responses needs tools made for large datasets. Repeats are removed by cleaning.' }
        ] },

      { ilm: 'L2DS02', name: 'Data Harvest', zone: 'Greenhouse', badge: 'Harvest Badge',
        friend: { name: 'Sprout', kind: 'garden robot', img: 'c2' },
        intro: 'Hi, I’m Sprout! Let’s gather data the right way.',
        fact: '',
        outro: 'Milestone complete! Here is your Harvest badge.',
        q: [
          { type: 'carousel', ask: 'What is the proper way to collect personal data from individuals?',
            options: ['Send a mail after collection', 'Obtain consent from users', 'Include data collection in T&C'], a: 1,
            hint: 'What should you do before you borrow something that belongs to a friend?',
            why: 'Consent means people know what you collect and agree to it before you begin.' },
          { type: 'venn', ask: 'What is a key challenge for companies when balancing data collection and user privacy? Tap the part of the picture that is the challenge.',
            venn: ['Learn from the data', 'Keep data private'],
            options: ['Collecting more data than needed for analysis', 'Gaining insights while protecting sensitive data', 'Limiting the data entirely to avoid privacy issues'], a: 1,
            hint: '“Balancing” means looking after two things together. Where do the two circles meet?',
            why: 'Companies want to learn from data and also keep private details safe. Doing both is the challenge.' },
          { type: 'toggle', ask: 'A researcher surveys 30 students on study habits but collects responses from 300. Is each effect of the larger dataset true or false?',
            statements: ['More accurate results', 'A few unusual answers matter less', 'All responses become identical', 'The survey needs fewer students'], a: [1, 1, 0, 0],
            hint: 'One odd answer: does it matter more in a group of 30 or 300?',
            why: 'With more responses, a few unusual answers change the result less, so it is more accurate.' }
        ] },

      { ilm: 'L2DS03', name: 'Clean Sweep', zone: 'Clean Room', badge: 'Clean Sweep Badge',
        friend: { name: 'Sweepy', kind: 'cleaning robot', img: 'c3' },
        intro: 'Hi, I’m Sweepy! Let’s sweep the data clean.',
        fact: '',
        outro: 'Milestone complete! Here is your Clean Sweep badge.',
        q: [
          { type: 'tiles', ask: 'What is the purpose of a data table?',
            options: ['Remove extra information', 'Store data systematically', 'Arrange numbers randomly'], icons: ['✂️', '🗂️', '🎲'], a: 1,
            hint: 'Picture your timetable. What do its rows and columns do for the information?',
            why: 'Rows and columns give every value its own place, so the data is stored in an orderly way.' },
          { type: 'rows', ask: 'A data analyst finds the same customer records listed many times in a sales dataset. Tap every row that is a duplicate entry.',
            head: ['Customer', 'City', 'Amount'],
            rows: [['Rita', 'Pune', '₹450'], ['Omar', 'Delhi', '₹120'], ['Rita', 'Pune', '₹450'], ['Lena', 'Surat', '₹300'], ['Rita', 'Pune', '₹450']], a: [0, 2, 4],
            hint: 'Look for rows that say exactly the same thing. Which ones repeat?',
            why: 'When the same record appears more than once, each copy is a duplicate entry.' },
          { type: 'swipe', ask: 'An analyst organises Excel datasets into clearly labelled sheets by project and date. Swipe each result: does it help or not?',
            zones: ['Helps', 'Does not help'],
            items: ['Data is retrieved faster', 'Each dataset is easy to find', 'Data is no longer needed at all', 'Data becomes harder to locate'], a: [0, 0, 1, 1],
            hint: 'Think of a library where every shelf has a label. What gets easier?',
            why: 'Clear labels show you where to look, so the data you need can be found faster.' },
          { type: 'bin', ask: 'An analyst ignores missing values in key columns. Drag the TWO things that can happen into the box.',
            zone: 'Can happen',
            items: ['It leads to inaccurate insights.', 'Conclusions may be wrong or misleading.', 'Storage usage decreases.', 'Data processing becomes slower.'], a: [0, 1],
            hint: 'Imagine working out a class average when some marks were never written down.',
            why: 'Gaps in important columns hide part of the picture, so the conclusions can be wrong.' }
        ] },

      { ilm: 'L2DS04', name: 'Store and Organise', zone: 'Archive Vault', badge: 'Organiser Badge',
        friend: { name: 'Cubby', kind: 'filing robot', img: 'c4' },
        intro: 'Hi, I’m Cubby! Let’s store and organise data.',
        fact: '',
        outro: 'Milestone complete! Here is your Organiser badge.',
        q: [
          { type: 'match', ask: 'A student keeps project files in a separate subfolder for each subject. Match each file to the folder where it belongs.',
            left: ['Fractions worksheet', 'Plant growth report', 'Map of India'],
            items: ['Maths folder', 'Science folder', 'Social Studies folder'],
            hint: 'Read each file name and think which subject it belongs to.',
            why: 'Each subject has its own subfolder, so related files are together and can be located quickly.' },
          { type: 'sequence', ask: 'A student arranges test scores from lowest to highest. Put these scores in that order.',
            items: ['45', '62', '78', '91'], slots: ['Lowest', '', '', 'Highest'],
            hint: 'Start with the smallest number and move up.',
            why: 'In sorted order you can see how the scores rise, where they group together and where the gaps are. That shows the performance trend.' },
          { type: 'slider', ask: 'A company analyses past sales patterns to estimate next quarter’s revenue. Slide the dial to choose which past sales to use.',
            say: 'Which past sales to use',
            data: [48, 62, 55, 70, 66, 88, 72, 60, 74, 80, 68, 78],
            stops: ['Only the highest month', 'Only the last two months', 'All the past months, to see the pattern'],
            lit: [[5], [10, 11], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]], a: 2,
            hint: 'Is one month enough to predict well, or do you need the bigger picture?',
            why: 'Patterns over a longer time give a better forecast than one very good month or only two months.' },
          { type: 'sortspot', ask: 'A teacher arranges student marks in descending order before reviewing results. Press Sort, then tap the mark the teacher spots first.',
            values: [72, 95, 58, 88, 64],
            hint: 'Descending means from biggest to smallest. What would be at the top of the list?',
            why: 'In descending order the highest marks come first, so the top scores are easy to spot.' }
        ] },

      { ilm: 'L2DS05', name: 'Decode the Data', zone: 'Chart Observatory', badge: 'Decoder Badge',
        friend: { name: 'Vizzy', kind: 'chart robot', img: 'c5' },
        intro: 'Hi, I’m Vizzy! Let’s decode the last data clues.',
        fact: '',
        outro: 'Milestone complete! Here is your Decoder badge.',
        q: [
          { type: 'stepper', ask: 'Work out the mean of this dataset in three steps: add the values, count them, then divide.',
            data: 'Dataset: 2, 4, 6',
            steps: [{ t: 'Step 1: Add all the values', d: 'Total =', a: 12, max: 30 }, { t: 'Step 2: Count how many values there are', d: 'Count =', a: 3, max: 30 }, { t: 'Step 3: Divide the total by the count', d: 'Mean =', a: 4, max: 30 }],
            hint: 'Mean means average: you need a total and a count to divide.',
            why: 'For 2, 4 and 6 the total is 12 and the count is 3, so the mean is 12 ÷ 3 = 4.' },
          { type: 'panels', ask: 'A student wants to compare test scores. Tap the view that shows the differences clearly.',
            options: ['A list of numbers', 'A bar graph'], a: 1,
            data: [{ n: 'Asha', v: 40 }, { n: 'Ben', v: 70 }, { n: 'Chen', v: 90 }, { n: 'Dev', v: 55 }],
            hint: 'Picture a tall bar next to a short bar. What do you notice straight away?',
            why: 'The heights of the bars let you compare scores at a glance.' },
          /* The sheet's key cell says "Follow ethical guidelines", which is not one of its three options.
             Both of the two privacy-protecting choices are kept as correct here. */
          { type: 'cat', ask: 'A company collects customer data to improve its services. Sort each action: does it protect user privacy?',
            zones: ['Protects privacy', 'Puts privacy at risk'],
            items: ['Remove personal identifiers before analysis', 'Follow ethical guidelines', 'Collect more personal data for better insights', 'Allow unrestricted access to all employees'], a: [0, 0, 1, 1],
            hint: 'Names and phone numbers show who a person is. Which actions keep that safe?',
            why: 'Removing identifiers and following ethical rules lets the company learn from data without exposing people.' }
        ] }
    ]
  };

  /* every sentence that has a recorded voice (used by the clip maker) */
  var clips = {}, n = 0;
  C.opening.forEach(function (t, i) { clips['open' + (i + 1)] = t; });
  C.finale.forEach(function (t, i) { clips['fin' + (i + 1)] = t; });
  C.milestones.forEach(function (m, mi) {
    clips['intro' + (mi + 1)] = m.intro + (m.fact ? ' Did you know? ' + m.fact : '');
    clips['outro' + (mi + 1)] = m.outro;
    m.q.forEach(function (q) { n++; clips['q' + n] = q.ask + ' ' + GUIDE[q.type].say; });
  });
  C.clips = clips;
})();
