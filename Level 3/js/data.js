/* ============================================================
   DataDen console – L3DS · Year 1 · End of Skill (EoS)
   Source sheet : "BOS & EOS YOL 1 (Rework)" > tab L3DS YOL1  (only the 18 EoS rows)
   Every question keeps the sheet wording AND the sheet's three
   options. Instead of an MCQ list, the options live inside a
   database control (dropdown, switch, checkbox row, run button …).
   Correct answers are never shown to the learner.
   ============================================================ */

const INTRO = {
  title: "Welcome back, Data Explorers!",
  text: "You have explored the world of data, learning how to analyse, organise, and visualise information to uncover meaningful patterns. From working with spreadsheets to understanding machine learning and sentiment analysis, you have begun thinking like a true data scientist.\n\nNow it’s time for your final challenge to test how well you can apply these skills.\n\nYou will answer 18 questions. Each question has multiple options, so read them carefully and choose the most accurate answer using the controls in the database console.\n\nStay focused and give it your best.\n\nAll set? Let’s begin!"
};
const OUTRO = {
  title: "Well done, Data Explorers!",
  text: "You have reached the end of your Data Science journey.\n\nWhether you quickly identified patterns or carefully analysed each question, every step has strengthened your ability to think critically with data.\n\nRemember, data becomes powerful when you know how to use it effectively. So keep exploring, keep analysing, and keep turning information into meaningful insights."
};

/* five milestones = the five ILMs (L3DS01 … L3DS05) */
const MILESTONES = [
  { db:"data_divers",      name:"Data Divers",        sub:"Exploring the Depths of Data Science",       badge:"badge1.svg", count:4 },
  { db:"data_waves",       name:"Data Waves",         sub:"Insight Caves: The Analytics Ride",          badge:"badge2.svg", count:3 },
  { db:"data_trilogy",     name:"Data Trilogy",       sub:"Foundations, Analytics, Ethics",             badge:"badge3.svg", count:4 },
  { db:"eureka_in_data",   name:"Eureka in Data",     sub:"Visualise, Discover, Lead",                  badge:"badge4.svg", count:4 },
  { db:"sentiment_scan",   name:"Sentiment Scanners", sub:"Analysing the Social Media Pulse",           badge:"badge5.svg", count:3 }
];

const tbl = (head, rows) => `<table class="dbt"><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const pnl = (title, body) => `<div class="panel"><div class="panel-h">${title}</div><div class="panel-b">${body}</div></div>`;
const kv = (k, v) => `<div class="kv"><span>${k}</span><code>${v}</code></div>`;
const H = s => ({ kind:"html", html:s });

const QUESTIONS = [
/* ============ data_divers ============ */
{ ms:0, table:"ct_stages", tab:"Structure", type:"opts", cta:"Connect Stage",
  text:"During computational thinking, which stage ensures the problem and goal are clearly understood before starting on a solution?",
  task:"A team is about to solve a problem. Connect the stage that must come right after START, before any solution is built.",
  hint:"Click one stage card to connect it to START, then press Connect Stage.",
  scene:H(pnl("project_brief", kv("goal","Reduce lunch-queue waiting time")+kv("status","No solution built yet"))),
  ctl:{ kind:"diagram", label:"Computational thinking : stage 1", items:[["a","Pattern identification"],["b","Problem definition"],["c","Algorithm design"]], best:"b" }},

{ ms:0, table:"pet_survey", tab:"Browse", type:"opts", cta:"Set Type",
  text:"Which type of categorical data represents named groups without any order?",
  task:"The pet column holds names such as Dog, Cat and Fish. None is above another. Set the data type of the column.",
  hint:"Click the Data type box to open the list, click one type so it appears in the box, then press Set Type.",
  scene:H(pnl("SELECT * FROM pet_survey;", tbl(["student","pet"], [["Asha","Dog"],["Ravi","Cat"],["Meena","Fish"],["Kiran","Dog"]]))),
  ctl:{ kind:"dropdown", label:"ALTER COLUMN pet  >  Data type", items:[["a","Nominal data "],["b","Ordinal data"],["c","Numerical data"]], best:"a" }},

{ ms:0, table:"report_cards", tab:"Structure", type:"opts", cta:"Tag Column",
  text:"A teacher converts student marks into grade ranges for performance analysis. Which form of data representation is being used?",
  task:"Marks are turned into grade ranges. Tag the form of data that the new grade column holds.",
  hint:"Click one tag so it turns on, then press Tag Column.",
  scene:H(pnl("marks  >  grade  (conversion)", tbl(["marks","grade range"], [[92,"A  (90-100)"],[78,"B  (70-89)"],[64,"C  (50-69)"],[41,"D  (below 50)"]]))),
  ctl:{ kind:"tags", label:"Tag the new grade column as", items:[["a","Raw numerical values"],["b","Continuous data"],["c","Categorical data"]], best:"c" }},

{ ms:0, table:"project_plan", tab:"Structure", type:"opts", cta:"Split Project",
  text:"A student is assigned a complex project with multiple tasks and deadlines. Which approach best shows decomposition?",
  task:"One big project is waiting. Drag the approach that shows decomposition into the plan box.",
  hint:"Drag one card from the bottom row into the dashed box, then press Split Project.",
  scene:H(pnl("project_plan", kv("project","Science fair model")+kv("tasks","Research, build, label, present")+kv("deadlines","4 different dates"))),
  ctl:{ kind:"dnd", slots:["Drop the approach here"], label:"Plan  >  approach", items:[["a","Organise tasks in a logical sequence"],["b","Divide work into smaller parts"],["c","Gather all materials before starting"]], best:"b" }},

/* ============ data_waves ============ */
{ ms:1, table:"analytics_lifecycle", tab:"Structure", type:"opts", cta:"Open Phase",
  text:"In the data analytics lifecycle, which phase focuses on examining results to make decisions on the collected information?",
  task:"The team already has its results. Open the phase where those results are examined to make decisions.",
  hint:"Click one phase card so it is marked, then press Open Phase.",
  scene:H(pnl("analytics_lifecycle", kv("collected","Yes")+kv("results ready","Yes")+kv("decision made","Not yet"))),
  ctl:{ kind:"radiocards", label:"Lifecycle phases", items:[["a","Interpretation phase"],["b","Analysis phase"],["c","Data collection phase"]], best:"a" }},

{ ms:1, table:"city_traffic", tab:"Chart", type:"opts", cta:"Submit",
  text:"A city sees daily traffic spikes. Which step most effectively identifies the cause?",
  task:"Traffic jumps every evening. Run each step and read the result, then keep the step that finds the cause selected.",
  hint:"Click Run beside a step to see what it shows. The last step you run is your answer. Then press Submit.",
  scene:H(pnl("city_traffic  -- cars per hour", tbl(["time","cars"], [["4 pm",220],["6 pm",610],["8 pm",640],["10 pm",180]]))),
  ctl:{ kind:"run", label:"Next steps", fx:"Step run. Result saved.", items:[["a","Analysing traffic data patterns over time"],["b","Comparing patterns with external events"],["c","Testing traffic changes with simulations"]], best:"b" }},

{ ms:1, table:"sales_decline", tab:"Insert", type:"opts", cta:"Save Plan",
  text:"A company notices a steady decline in sales. Analyse the best next step to address this issue.",
  task:"Sales fall month after month. Switch ON the next step you want to apply.",
  hint:"Click a row to flip its switch ON (green). Leave off the steps you do not want, then press Save Plan.",
  scene:H(pnl("monthly_sales", tbl(["month","sales"], [["Jan",480],["Feb",430],["Mar",385],["Apr",340]]))),
  ctl:{ kind:"switch", label:"Next-step settings", items:[["a","Implement data-driven actions"],["b","Archive reports for future reference"],["c","Reformat the sales data for clarity"]], best:["a"] }},

/* ============ data_trilogy ============ */
{ ms:2, table:"analytics_goal", tab:"Structure", type:"opts", cta:"Set Goal",
  text:"What is the primary goal of data analytics?",
  task:"Choose the goal to store for the analytics team.",
  hint:"Click one option button so it turns on, then press Set Goal.",
  scene:H(pnl("analytics_team", kv("team","Data analytics")+kv("goal","(not set)"))),
  ctl:{ kind:"seg", label:"Primary goal", stack:true, items:[["a","Remove irrelevant information"],["b","Organise and store large datasets"],["c","Analyse and interpret data"]], best:"c" }},

{ ms:2, table:"sales_records", tab:"Browse", type:"opts", cta:"Apply",
  text:"A data analyst wants to focus on relevant sales records for a report. How does applying a filter improve the analysis?",
  task:"Only the North rows matter for the report. Tick how a filter helps.",
  hint:"Click a row to tick it. Tick the effect you choose, then press Apply.",
  scene:H(pnl("SELECT * FROM sales_records;", tbl(["id","region","amount"], [[1,"North",250],[2,"South",120],[3,"North",310],[4,"East",90],[5,"North",180]]))),
  ctl:{ kind:"check", label:"WHERE region = 'North'  (tick the effect)", items:[["a","It fixes all dataset errors"],["b","It deletes unnecessary records"],["c","It highlights key data"]], best:["c"] }},

{ ms:2, table:"customer_report", tab:"Structure", type:"opts", cta:"Submit",
  text:"A team analyses customer behaviour to guide business decisions. What should their report emphasise?",
  task:"Mark each item as Yes or No: should the report emphasise it so the business can act?",
  hint:"Click Yes or No on every row, then press Submit.",
  scene:H(pnl("customer_report  (draft)", kv("purpose","Guide business decisions")+kv("readers","Shop managers"))),
  ctl:{ kind:"rowseg", label:"Should the report emphasise it?", opts:["Yes","No"], yes:"Yes", items:[["a","Statistical summaries"],["b","Actionable insights"],["c","Raw data tables"]], best:"b" }},

{ ms:2, table:"excel_sources", tab:"Browse", type:"opts", cta:"Verify",
  text:"A financial analyst uses multiple Excel data sources. Why must they cross-check the sources before analysis?",
  task:"Two Excel sources show different totals for the same month. Drag the reason for cross-checking into the box.",
  hint:"Drag one reason card from the bottom row into the dashed box, then press Verify.",
  scene:H(pnl("source_A  vs  source_B", tbl(["month","source A","source B"], [["Jan",1200,1200],["Feb",1350,1530],["Mar",980,980]]))),
  ctl:{ kind:"dnd", slots:["Drop the reason here"], label:"Cross-check  >  reason", items:[["a","To remove duplicate entries"],["b","To ensure data formats match"],["c","To avoid using incorrect data"]], best:"c" }},

/* ============ eureka_in_data ============ */
{ ms:3, table:"student_sheet", tab:"Browse", type:"opts", cta:"Choose",
  text:"What is the purpose of the Filter function in Excel?",
  task:"A sheet lists students from three classes. Select what the Filter function does.",
  hint:"Click one circle, then press Choose.",
  scene:H(pnl("Excel : student_sheet", tbl(["name","class"], [["Maya","6A"],["Ravi","6B"],["Tara","6A"],["Dev","6C"]]))),
  ctl:{ kind:"radio", label:"Filter function", items:[["a","Sort data automatically"],["b","Display specific data"],["c","Hide rows temporarily"]], best:"b" }},

{ ms:3, table:"survey_charts", tab:"Chart", type:"opts", cta:"Submit",
  text:"A marketing team visualises survey results. Why choose different graphs for different types of data?",
  task:"The survey has parts, trends and comparisons. Tag the reason for choosing a different graph for each.",
  hint:"Click one tag so it turns on, then press Submit.",
  scene:H(pnl("survey_results", tbl(["data","best graph?"], [["Share of votes","pie ?"],["Change over months","line ?"],["Class comparison","bar ?"]]))),
  ctl:{ kind:"tags", label:"Why different graphs?", items:[["a","Each graph suits a specific type of analysis"],["b","Using multiple graphs shows more effort"],["c","Some graphs make trends easier to spot"]], best:"a" }},

{ ms:3, table:"election_chart", tab:"Chart", type:"opts", cta:"Flag Chart",
  text:"A news channel reports election results using graphs. How can these graphs mislead viewers?",
  task:"A bar chart starts its axis at 40, so a small gap looks huge. Tick how graphs can mislead.",
  hint:"Click a row to tick it. Tick the way you choose, then press Flag Chart.",
  scene:H(pnl("election_chart  -- axis starts at 40", tbl(["party","votes"], [["Blue","52%"],["Green","48%"]]))),
  ctl:{ kind:"check", label:"Misleading how?  (tick to select)", items:[["a","It can use distracting colours to stray away from data"],["b","It can show selected results instead of the full picture"],["c","It can distort scale, or create biased visuals"]], best:["c"] }},

{ ms:3, table:"big_dataset", tab:"Chart", type:"opts", cta:"Run",
  text:"A data scientist examines a large dataset. How does visualisation help them extract insights effectively?",
  task:"A table of 5,000 rows is hard to read. Choose how visualisation helps.",
  hint:"Click one option button so it turns on, then press Run.",
  scene:H(pnl("big_dataset", kv("rows","5,000")+kv("columns","12")+kv("view","table only"))),
  ctl:{ kind:"seg", label:"Visualisation helps by", stack:true, items:[["a","It helps focus on selected data"],["b","It helps reveal trends and outliers"],["c","It helps highlight parts of the dataset"]], best:"b" }},

/* ============ sentiment_scan ============ */
{ ms:4, table:"social_posts", tab:"Browse", type:"opts", cta:"Run Task",
  text:"Which task identifies opinions as positive, negative, or neutral?",
  task:"Posts are waiting to be labelled positive, negative or neutral. Pick the task that does this.",
  hint:"Click one task card so it is marked, then press Run Task.",
  scene:H(pnl("social_posts", tbl(["post","label"], [["Loved the new game!","?"],["It is okay, nothing special.","?"],["Worst update ever.","?"]]))),
  ctl:{ kind:"radiocards", label:"NLP tasks", items:[["a","Sentiment detection"],["b","Keyword extraction"],["c","Topic modelling"]], best:"a" }},

{ ms:4, table:"sales_story", tab:"Chart", type:"opts", cta:"Submit",
  text:"A company reviews sales and customer data. How does data storytelling improve decision-making?",
  task:"Run each answer to see what it adds to the sales story, and keep the one that fits selected.",
  hint:"Click Run beside an answer. The last one you run is your answer. Then press Submit.",
  scene:H(pnl("sales_and_customers", tbl(["month","sales","happy customers"], [["Jan",420,"78%"],["Feb",390,"71%"],["Mar",330,"60%"]]))),
  ctl:{ kind:"run", label:"Data storytelling", fx:"Story updated.", items:[["a","It helps automate decisions without human input"],["b","It helps explain insights, so actions are clear"],["c","It helps replace all charts and visuals with text"]], best:"b" }},

{ ms:4, table:"new_dataset", tab:"Insert", type:"opts", cta:"Validate",
  text:"A data analyst finds a new dataset online. How should they first validate its reliability before use?",
  task:"A dataset was found online. Choose the first validation step.",
  hint:"Click the box to open the list, click one step so it appears in the box, then press Validate.",
  scene:H(pnl("new_dataset.csv", kv("found","Online")+kv("owner","(unknown)")+kv("status","Not validated"))),
  ctl:{ kind:"dropdown", label:"VALIDATE  >  first step", items:[["a","Review the dataset structure and fields"],["b","It is reliable because it is publicly available"],["c","Check who collected the data and how"]], best:"c" }}
];
