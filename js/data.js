/* ============================================================
   DataDen console – L2DS · Year 1 · End of Skill (EoS)
   Source sheet : L2DS YOL1  (only the 18 EoS rows)
   Every question keeps the sheet wording AND the sheet's three
   options. Instead of an MCQ list, the options live inside a
   database control (dropdown, switch, checkbox row, run button …).
   Correct answers are never shown to the learner.
   ============================================================ */

const INTRO = {
  title: "Welcome back, Data Explorers!",
  text: "You have explored how data is collected, cleaned, organised, and presented to make it useful. From working with datasets to understanding patterns and visualisations, you have built strong foundations in data exploration.\n\nNow it’s time for your final challenge to test how well you can apply these skills.\n\nYou will answer 18 questions. Each question has multiple options, so read them carefully and choose the most accurate answer using the controls in the database console.\n\nLet’s begin!"
};
const OUTRO = {
  title: "Well done, Data Explorers!",
  text: "You have reached the end of your data exploration journey.\n\nWhether you quickly identified patterns or carefully analysed each question, every step has helped you build confidence in working with data.\n\nRemember, meaningful insights come from well-organised and clearly understood data. So keep exploring, keep analysing, and keep turning data into valuable insights."
};

/* five milestones = the five ILMs (L2DS01 … L2DS05) */
const MILESTONES = [
  { db:"data_odyssey",   name:"Data Odyssey",        sub:"Journey Map of Data",                           badge:"badge1.svg", count:4 },
  { db:"data_harvest",   name:"Data Harvest",        sub:"Gathering and Unveiling Information Treasures", badge:"badge2.svg", count:3 },
  { db:"clean_sweep",    name:"Clean Sweep",         sub:"Cleaning and Storing Data",                     badge:"badge3.svg", count:4 },
  { db:"bytes_beyond",   name:"Bytes and Beyond",    sub:"Store and Organise",                            badge:"badge4.svg", count:4 },
  { db:"insight_puzzle", name:"Data Insight Puzzle", sub:"Visualise and Decode",                          badge:"badge5.svg", count:3 }
];

const tbl = (head, rows) => `<table class="dbt"><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const pnl = (title, body) => `<div class="panel"><div class="panel-h">${title}</div><div class="panel-b">${body}</div></div>`;

const QUESTIONS = [
/* ============ data_odyssey ============ */
{ ms:0, table:"canteen_decisions", tab:"Insert", type:"opts", cta:"Submit",
  text:"Why is data important in decision-making?",
  task:"The canteen is choosing what to stock using the order table. In the Insert form, choose the reason for the decision.",
  hint:"Click the Reason box to open the list, click one reason so it appears in the box, then press Submit.",
  scene:{ kind:"html", html:pnl("SELECT * FROM canteen_orders;  -- last week", tbl(["snack","orders"], [["Samosa",48],["Pizza slice",120],["Fruit cup",32],["Sandwich",60]])) },
  ctl:{ kind:"dropdown", label:"INSERT INTO decisions  (reason)", items:[["a","It can create bias in decision outcomes."],["b","It helps make informed choices."],["c","It supports all routine decisions."]], best:"b" }},

{ ms:0, table:"data_journey", tab:"Structure", type:"opts", cta:"Run Pipeline",
  text:"Which step comes first in the data journey?",
  task:"Build the pipeline: drag the three step cards into stages 1, 2 and 3 in the order they should run.",
  hint:"Drag each card from the bottom row into a dashed stage box, starting with stage 1. Drag a card out to swap it. When all three stages are filled, press Run Pipeline.",
  scene:{ kind:"none" },
  ctl:{ kind:"dnd", start:true, slots:["Stage 1","Stage 2","Stage 3"], label:"Pipeline : data_journey", items:[["clean","Cleaning the data"],["graph","Creating graphs"],["collect","Collecting the data"]], best:"collect" }},

{ ms:0, table:"survey_raw", tab:"Browse", type:"opts", cta:"Execute",
  text:"A data analyst removes duplicate and irrelevant entries from a dataset before analysis. Which process is being applied?",
  task:"Delete the duplicate and irrelevant rows, then log which process you applied.",
  hint:"Click Delete on repeated rows and rows that are not student scores. Then click the process name under Log this operation and press Execute.",
  scene:{ kind:"clean", head:["#","student","class","score"], bad:[3,5,7,8],
    rows:[[1,"Asha","6A","45"],[2,"Ravi","6B","52"],[3,"Ravi","6B","52"],[4,"Meena","6A","61"],[5,"TEST ENTRY","-","000"],[6,"Kiran","6B","48"],[7,"Asha","6A","45"],[8,"Lunch menu","-","-"]] },
  ctl:{ kind:"seg", label:"Log this operation as", items:[["dc","Data cleaning"],["dt","Data transformation"],["dv","Data validation"]], best:"dc" }},

{ ms:0, table:"survey_responses", tab:"SQL", type:"opts", cta:"Run Import",
  text:"Survey responses after a campaign increase rapidly. What would help the team handle and analyse this large volume of data efficiently?",
  task:"500,000 new responses are waiting. Drag the loading tool you will use into the import wizard.",
  hint:"Drag one tool card from the bottom row into the dashed Loading tool box, then press Run Import.",
  scene:{ kind:"html", html:pnl("Import wizard  >  step 2 of 3", `<div class="kv"><span>File</span><code>survey_responses.csv</code></div><div class="kv"><span>Rows waiting</span><b class="big" style="font-size:30px">500,000</b></div>`) },
  ctl:{ kind:"dnd", slots:["Drop the loading tool here"], label:"Loading tool", items:[["a","Creating excel charts to display survey trends as they gather"],["b","Using data tools that handle large datasets efficiently"],["c","Using a 'check response' tool for correct values"]], best:"b" }},

/* ============ data_harvest ============ */
{ ms:1, table:"collection_settings", tab:"Insert", type:"opts", cta:"Save Settings",
  text:"What is the proper way to collect personal data from individuals?",
  task:"A sign-up form stores names and ages. Switch ON the setting you want to apply.",
  hint:"Click a row to flip its switch ON (green) or OFF. Leave off the settings you do not want, then press Save Settings.",
  scene:{ kind:"html", html:pnl("sign_up_form  (preview)", `<div class="kv"><span>student_name</span><code>Ananya</code></div><div class="kv"><span>age</span><code>11</code></div>`) },
  ctl:{ kind:"switch", label:"Collection settings", items:[["mail","Send a mail after collection"],["consent","Obtain consent from users"],["tc","Include data collection in T&amp;C"]], best:["consent"] }},

{ ms:1, table:"visitor_policy", tab:"Structure", type:"opts", cta:"Apply Policy",
  text:"What is a key challenge for companies when balancing data collection and user privacy?",
  task:"Tick the policy row(s) to apply to the website and watch the two meters.",
  hint:"Click a row to tick it. The Insights and Privacy meters change. Tick the policy you choose, then press Apply Policy.",
  scene:{ kind:"html", html:pnl("website_visitors  (sample)", tbl(["visitor","page","phone"], [["V-101","Games","98*** **123"],["V-102","Music","90*** **456"],["V-103","Games","87*** **789"]])) },
  ctl:{ kind:"check", label:"Data policy  (tick to apply)", meter:{ a:[5,100], b:[75,15], c:[90,92] }, items:[["a","Limiting the data entirely to avoid privacy issues"],["b","Collecting more data than needed for analysis"],["c","Gaining insights while protecting sensitive data"]], best:["c"] }},

{ ms:1, table:"study_habits", tab:"Chart", type:"effect", cta:"Submit",
  text:"A researcher surveys 30 students on study habits but collects responses from 300. What is the main effect of the larger dataset?",
  task:"Drag the slider from 30 to 300 responses, watch the readouts, then click the readout that shows the effect.",
  hint:"Move the slider to 300, watch the three readouts, click one readout card, then press Submit.",
  cfg:{ min:30, max:300, step:10, best:"acc",
    cards:[["acc","More accurate results"],["same","All responses identical"],["easy","Easier to interpret"]] }},

/* ============ clean_sweep ============ */
{ ms:2, table:"students", tab:"Structure", type:"opts", cta:"Create Table",
  text:"What is the purpose of a data table?",
  task:"The table below holds student facts in rows and columns. Drag the purpose of a data table into the Create table form.",
  hint:"Drag one option card from the bottom row into the dashed Table purpose box, then press Create Table.",
  scene:{ kind:"html", html:pnl("students", tbl(["name","age","grade"], [["Maya",12,"Grade 6"],["Ravi",13,"Grade 7"]])) },
  ctl:{ kind:"dnd", slots:["Drop the table purpose here"], label:"CREATE TABLE  >  Table purpose", items:[["a","Remove extra information"],["b","Store data systematically"],["c","Arrange numbers randomly"]], best:"b" }},

{ ms:2, table:"customer_sales", tab:"Browse", type:"opts", cta:"Check",
  text:"A data analyst finds the same customer records listed multiple times in a sales dataset. What does this indicate?",
  task:"Select the rows that appear more than once, then tag your finding.",
  hint:"Click each repeated row so it turns orange. Then click one finding tag and press Check.",
  scene:{ kind:"rows", head:["customer","city","amount"],
    rows:[["Priya Nair","Chennai","Rs 250","a"],["Arun Das","Pune","Rs 120","b"],["Priya Nair","Chennai","Rs 250","a"],["Sana Khan","Delhi","Rs 300","c"],["Arun Das","Pune","Rs 120","b"],["Leo Joseph","Goa","Rs 180","d"],["Meera Rao","Kochi","Rs 90","e"],["Sana Khan","Delhi","Rs 300","c"]] },
  ctl:{ kind:"tags", label:"Tag the finding", items:[["a","Incorrect entries are added to the dataset"],["b","Details of the entries are mixed up in the set"],["c","Duplicate entries exist in the dataset"]], best:"c" }},

{ ms:2, table:"project_workbook", tab:"Structure", type:"opts", cta:"Run",
  text:"A data analyst organises multiple Excel datasets into clearly labelled sheets by project and date. How does this help during analysis?",
  task:"The workbook has sheets labelled by project and month. Run the saved query that describes how this helps.",
  hint:"Click the Run button beside one saved query. The selected row turns green. Then press Run.",
  scene:{ kind:"html", html:`<div class="sheets">${[["Borealis_Jan","Borealis","Jan",[410,385]],["Apollo_Feb","Apollo","Feb",[520,498]],["Apollo_Jan","Apollo","Jan",[450,470]]].map(s => `<div class="sheet"><div class="tabname"><span>SHEET</span><b>${s[0]}</b></div>${tbl(["project","month","sales"], s[3].map(v => [s[1], s[2], v]))}</div>`).join("")}</div>` },
  ctl:{ kind:"run", label:"Saved queries", fx:"Query OK. Result saved.", items:[["a","Reduces need for data integration"],["b","Enables faster data retrieval"],["c","Improves the data consistency"]], best:"b" }},

{ ms:2, table:"class_scores", tab:"Browse", type:"opts", cta:"Submit",
  text:"An analyst ignores missing values in key columns. What is the most likely impact on results?",
  task:"Some maths scores are NULL. Try the Ignore missing values switch and watch the average, then mark each impact as Likely or Unlikely.",
  hint:"Flip the switch to see the average change. Then click Likely or Unlikely on every row of the impact list and press Submit.",
  scene:{ kind:"nulls", rows:[["Asha",78],["Ravi",null],["Meena",85],["Kiran",null],["Tara",90],["Dev",null]] },
  ctl:{ kind:"rowseg", label:"Impact of ignoring missing values", opts:["Likely","Unlikely"], yes:"Likely", items:[["a","It decreases storage usage"],["b","It slows down data processing"],["c","It leads Inaccurate insights"]], best:"c" }},

/* ============ bytes_beyond ============ */
{ ms:3, table:"project_files", tab:"Structure", type:"opts", cta:"Check",
  text:"A student stores project files in separate subfolders for each subject. How does this help?",
  task:"The project folder is organised into subject subfolders. Tick the benefit of this organisation.",
  hint:"Click a row to tick it. Tick the benefit you choose, then press Check.",
  scene:{ kind:"html", html:pnl("project_files/", `<div class="tree"><div>+ Maths/<span>Maths_notes, Maths_quiz</span></div><div>+ Science/<span>Science_lab, Science_report</span></div><div>+ English/<span>English_essay, English_poem</span></div></div>`) },
  ctl:{ kind:"check", label:"Benefit  (tick to select)", items:[["a","It helps keep files together"],["b","It helps locate files quickly"],["c","It helps reduce storage space"]], best:["b"] }},

{ ms:3, table:"test_scores", tab:"Browse", type:"opts", cta:"Submit",
  text:"A student arranges a list of test scores from lowest to highest. How does this help them analyse the results?",
  task:"Sort the score column from lowest to highest, then select how this helps.",
  hint:"Click the score column heading until the arrow points up (lowest first). Then click one option circle and press Submit.",
  scene:{ kind:"sort", unit:"score", rows:[["Tara",72],["Dev",45],["Isha",88],["Om",61],["Zoya",53],["Raj",95],["Mia",67]], dir:"asc" },
  ctl:{ kind:"radio", label:"How does this help?", items:[["a","It helps identify the students who worked harder"],["b","It helps to add additional marks to the list of scores"],["c","It helps identify the performance trends across the list"]], best:"c" }},

{ ms:3, table:"sales_history", tab:"Chart", type:"opts", cta:"Submit",
  text:"A company analyses past sales patterns to estimate next quarter’s revenue. Which approach best supports this goal?",
  task:"Run each approach and watch the forecast bar for next quarter. Keep the approach you choose selected.",
  hint:"Click Run beside an approach. The dotted forecast bar moves. The last approach you run is your answer. Then press Submit.",
  scene:{ kind:"plot", values:[40,46,52,58,64,70], labels:["Q1","Q2","Q3","Q4","Q5","Q6"], max:100 },
  ctl:{ kind:"run", label:"Forecast approaches", items:[["a","Use the highest past sales month as the estimate",70,"Forecast bar set to 70"],["b","Analyse past sales patterns to forecast revenue",76,"Forecast bar set to 76"],["c","Use only the last two months’ average sales",67,"Forecast bar set to 67"]], best:"b" }},

{ ms:3, table:"class_marks", tab:"SQL", type:"opts", cta:"Run Query",
  text:"A teacher arranges student marks in descending order before reviewing results. What is the main benefit of this approach?",
  task:"Write the teacher’s query so marks are in descending order, then choose the main benefit.",
  hint:"In the query builder click marks and DESC and watch the result table. Then open the Main benefit box, click one benefit and press Run Query.",
  scene:{ kind:"query", rows:[["Neha",74],["Arjun",91],["Sam",58],["Lina",83],["Kabir",66],["Ria",97],["Joe",79]], col:"marks", dir:"DESC" },
  ctl:{ kind:"dropdown", label:"Main benefit", items:[["a","They can easily standardise grading rules"],["b","They can spot the top scores quickly"],["c","They can reduce the score variation"]], best:"b" }},

/* ============ insight_puzzle ============ */
{ ms:4, table:"mean_calculator", tab:"SQL", type:"opts", cta:"Run Formula",
  text:"Which mathematical step is required to calculate the mean of a dataset?",
  task:"Run each formula on the values and see its result. Keep the formula that calculates the mean selected.",
  hint:"Click Run beside a formula to see its result. The last formula you run is your answer. Then press Run Formula.",
  scene:{ kind:"html", html:pnl("SELECT * FROM mean_calculator;", tbl(["v1","v2","v3","v4","v5"], [[3,8,6,10,13]])) },
  ctl:{ kind:"run", label:"Formulas", items:[["a","Add all values and divide by the total count of values",0,"Result = 8"],["b","Subtract the smallest value from the largest value",0,"Result = 10"],["c","Multiply all values in the dataset",0,"Result = 18720"]], best:"a" }},

{ ms:4, table:"test_chart", tab:"Chart", type:"opts", cta:"Submit",
  text:"A student creates a bar graph to compare test scores. How does this help them understand the results?",
  task:"Draw the test scores as a bar graph, then select how it helps.",
  hint:"Click the Bar chart button to draw the chart. Then click one option button under How does it help and press Submit.",
  scene:{ kind:"chart", data:[["Asha",72],["Ravi",45],["Meena",88],["Kiran",60],["Tara",80]], want:"bar" },
  ctl:{ kind:"seg", label:"How does it help?", items:[["a","It shows differences clearly"],["b","It hides variations between scores"],["c","It converts scores into percentages"]], best:"a", stack:true }},

{ ms:4, table:"customer_survey", tab:"Browse", type:"opts", cta:"Run",
  text:"A company collects customer data to improve services. How can it protect user privacy?",
  task:"Black out the text that identifies the person, then tick the privacy action.",
  hint:"Click the dotted pieces of text that identify the person to black them out. Then click a row in the Privacy action list to tick it and press Run.",
  scene:{ kind:"redact", parts:["Customer ",["Meena R.",1]," lives at ",["12 Lake Road",1],", and her phone number is ",["98400 12345",1],". She is in age group ",["10-12",0],", likes the ",["Maps",0]," app and rated it ",["4 out of 5",0],"."] },
  ctl:{ kind:"check", label:"Privacy action  (tick to select)", items:[["a","Collect more personal data for better insights"],["b","Remove personal identifiers before analysis"],["c","Allow unrestricted access to all employees"]], best:["b"] }}
];
