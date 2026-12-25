// Everything written about the projects. Facts come from Anvesha's resume, her GitHub readmes and quickrevert.tech, last checked on 24 December 2026.
const GH = 'https://github.com/Anvesha137/';
window.CASES = {
  quickrevert: { title: 'QuickRevert', lead: 'Someone comments, a DM appears. It looks simple, and most of the work is in making sure it stays that way when comments pour in and some of them arrive twice.',
    steps: [['A comment lands', 'Meta’s webhook tells the backend in real time.'], ['Seen before?', 'Webhooks can repeat. Each event is handled once, so nobody gets a duplicate DM.'], ['Keyword check', 'The workflow engine maps the trigger word to the right personal reply.'], ['Send, or try again', 'Access tokens are refreshed, and failed sends are retried.'], ['DM delivered', 'Under 5 seconds, where it used to take hours.']],
    more: [['My part', ['Designed the end-to-end backend and the automation workflow engine.', 'Presented the architecture and feature proposals to non-technical stakeholders, which led to feature approvals and product decisions.']],
      ['What the product offers today', ['Automatic replies to comments, DMs and stories', 'Ask to Follow, which checks a commenter follows before the link goes out', 'Lead capture inside the chat', 'MyStore, a link-in-bio shop', 'MySlots for 1:1 bookings, plus an invoice generator']]],
    stack: 'Meta Webhooks API, the official Instagram Graph API with OAuth, and a workflow engine with token refresh, retries and idempotency.', links: [['Visit quickrevert.tech', 'https://quickrevert.tech/']] },
  battery: { title: 'BatteryLife Predictor', lead: 'An electric vehicle battery doesn’t say when it will give up. This system reads its sensors and estimates how much useful life remains.',
    steps: [['Upload readings', 'A CSV of voltage, current, temperature, load and time.'], ['Build features', 'Rates of change and rolling statistics show how the battery is ageing.'], ['Spot the mode', 'Each reading is marked charging, discharging or idle.'], ['Predict', 'XGBoost estimates the remaining useful life.'], ['Show it', 'A FastAPI endpoint serves predictions and a Streamlit dashboard draws them.']],
    more: [['Worth knowing', ['Random Forest, XGBoost and Linear Regression were compared with cross-validation. RMSE fell 18% against the baseline.', 'The published XGBoost model uses 200 trees, a maximum depth of 4 and a learning rate of 0.05.', 'There are two APIs: a simple one, and an extended one with mode detection.']]],
    stack: 'Python, XGBoost, Scikit-learn, Pandas, NumPy, FastAPI, Streamlit, Docker.', links: [['Read the code', GH + 'BatteryLife-Predictor']] },
  knowval: { title: 'KnowVal', lead: 'Planning a course takes longer than it should. KnowVal turns a topic and a level into a structured syllabus.',
    steps: [['Sign in', 'Clerk handles accounts and sessions.'], ['Choose a topic and level', 'Beginner, intermediate or advanced.'], ['Ask Gemini', 'The prompt comes back as modules, objectives and a learning path.'], ['Save it', 'Drizzle ORM stores the course in PostgreSQL.'], ['Take it with you', 'Copy the course out, or move it into a learning platform.']],
    more: [['Worth knowing', ['It reduces course planning time by an estimated 90%.', 'It’s aimed at teachers, content creators and e-learning startups.']]],
    stack: 'Next.js, TypeScript, Tailwind CSS, Gemini API, Clerk, Drizzle ORM, PostgreSQL.', links: [['Visit the live site', 'https://know-val.vercel.app/'], ['Read the code', GH + 'ai-course-generator']] },
  nway: { title: 'Nway ERP forecasting', lead: 'On a building site, late cement stops work and extra cement spoils in the rain. This module forecasts the next 7 days of demand for each material, so the order goes in before the shortage happens.',
    steps: [['Collect', 'Purchase orders, stock levels and supplier lead times.'], ['Build ten features', 'Among them 7-day and 30-day averages, days of stock left and how fast an item moves.'], ['Start simple', 'Linear Regression sets the bar that a better model has to beat.'], ['Tune a tree', 'GridSearchCV tries 27 settings for a Decision Tree, which learns rules a straight line can’t. 5-fold cross-validation checks that it holds up.'], ['Act on it', 'If stock runs out sooner than the supplier can deliver, a draft purchase order appears for approval.']],
    more: [['The dashboard', ['Six linked screens: forecasting, procurement, inventory, projects, transport and HR.', 'n8n and Python automate extraction, preprocessing, model runs and monitoring, with validation checks and structured logging.']],
      ['About the data', ['The public version runs on simulated ERP data: 180 days of orders for 10 materials, about 1,800 rows, with seasons, weekly cycles and noise built in.']]],
    stack: 'Python, Flask, Scikit-learn, Pandas, NumPy, Chart.js, n8n.', links: [['Read the code', GH + 'construction-erp-forecasting']] },
  fashion: { title: 'Fashion Recommendation', lead: 'It’s hard to describe a shirt in words. This app skips the words and compares what the clothes look like.',
    steps: [['Upload a photo', 'Any piece of clothing.'], ['Turn it into numbers', 'ResNet50, trained on ImageNet, gives 2,048 numbers that describe the picture.'], ['Measure closeness', 'A nearest-neighbour search, using cosine similarity or FAISS, compares it with every stored item.'], ['Show five', 'The closest matches appear in under 3 seconds.']],
    more: [['Worth knowing', ['It works with other image collections, so a shop could use its own catalogue.', 'The demo catalogue is a public Kaggle fashion dataset.']]],
    stack: 'Python, TensorFlow and Keras, ResNet50, KNN, Scikit-learn, FAISS, Streamlit.', links: [['Read the code', GH + 'fashion_recommendation']] },
  traffic: { title: 'Traffic AI', lead: 'Traffic surveys often mean someone watching hours of junction video and counting by hand. This pipeline watches instead and fills in the Excel sheet.',
    steps: [['Detect', 'YOLOv8m finds the cars, buses, trucks, two-wheelers and cycles in each frame.'], ['Track', 'ByteTrack keeps the same ID on a vehicle, even behind a tree branch.'], ['Watch the tyres', 'The point where a vehicle touches the road is tracked, so a tall bus isn’t counted early.'], ['Cross the line', 'A geometry test on virtual gates decides which way each vehicle turned.'], ['Fill the sheet', 'Counts go into 15-minute rows of the survey template, keeping its formatting.']],
    more: [['Worth knowing', ['A vehicle’s type is decided by majority vote over its whole path, because single frames flicker between similar types.', 'The web app and the command line share one engine, so they give the same counts.', 'Today it recognises five vehicle groups. It’s designed to extend to 14 Indian survey categories, autorickshaws included, once custom weights are trained.']]],
    stack: 'Python, YOLOv8, ByteTrack, FastAPI, WebSockets, OpenPyXL, Docker.', links: [['Read the code', GH + 'Traffic_vehicleDetection']] },
  clipmerge: { title: 'ClipMerge', lead: 'Joining two audio clips shouldn’t need heavy software or a login.',
    steps: [['Add clips', 'Files stay in your browser.'], ['Trim', 'Set an exact start and end for each one.'], ['Arrange', 'Reorder them, then set volume and fades.'], ['Join', 'Crossfade between clips, or leave a silence.'], ['Export', 'Preview it, then save as MP3 at 192 kbps or as WAV.']],
    more: [['Worth knowing', ['Editing and encoding run on the Web Audio API, so ordinary use needs no server.', 'Each file can be up to 100 MB, and a finished mix up to 30 minutes.', 'An optional Python worker imports audio from YouTube videos you have permission to use.']]],
    stack: 'Next.js, React, TypeScript, Web Audio API, FastAPI, FFmpeg.', links: [['Try it live', 'https://clipmerge.vercel.app/'], ['Read the code', GH + 'clipmerge']] },
  focuspin: { title: 'FocusPin', lead: 'You open 12 tabs, get distracted and forget the one thing you had to finish. FocusPin keeps your next three tasks floating above everything else.',
    steps: [['Pin it', 'A small, see-through note stays on top of other windows.'], ['Add and tick', 'Priorities, due dates, subtasks and repeating tasks when you need them.'], ['Focus on one', 'A countdown for a single task, with pause.'], ['Get nudged', 'If the mouse is still for 30 minutes and work remains, the note flashes and beeps.']],
    more: [['Worth knowing', ['Everything stays on your computer. There are no accounts, ads or tracking.', 'Up to 30 recent changes can be undone.', 'Click-through mode switches itself off after 10 minutes, so you can’t get locked out of your own note.']]],
    stack: 'Python, PySide6, PyInstaller. For Windows.', links: [['Read the code', GH + 'FocusPin-']] },
  proofpage: { title: 'ProofPage', lead: 'A portfolio shouldn’t look the same to everyone. ProofPage asks visitors what brought them, then rearranges itself to answer.',
    steps: [['Ask', '“What brings you here today?”'], ['Choose a path', 'Visitors pick a card, such as “I want to work with you”.'], ['Rearrange', 'Only the sections on that path appear, in the right order.'], ['Switch any time', 'A banner shows the current path and lets visitors change it.']],
    more: [['For the owner', ['Paths are edited as a draggable tree, with a simulator to preview each one.', 'Projects are told in three parts: basics, story and proof.', 'Edits sync to the database and fall back to the browser when offline.']]],
    stack: 'React, Vite, Neon PostgreSQL, Vercel Functions, JWT.', links: [['Try it live', 'https://proof-page-one.vercel.app/'], ['Read the code', GH + 'ProofPage']] },
  soulscript: { title: 'SoulScript', lead: 'Built by a burnt-out human with too many to-do lists and cold coffee at 3 PM. Productivity apps say do more. This one is for being heard.',
    steps: [['Write it messy', '“Why am I like this?” counts as an entry.'], ['It works out what you need', 'Sometimes you’re venting, and sometimes you want advice.'], ['Old wisdom, plain words', 'It draws on texts such as the Bhagavad Gita and the Bible, and explains them like a friend would.'], ['It notices patterns', 'Like being tired every Monday afternoon.']],
    more: [['Ideas for later', ['Voice journaling', 'Gentle alerts about patterns', 'Anonymous wisdom shared by other people', 'An anti-productivity mode that offers a poem']]],
    stack: 'React, TypeScript, Vite, Tailwind CSS.', links: [['Read the code', GH + 'SoulScript']] },
};

// Four side projects, in list order: [case key, short description]
window.MORE = [
  ['clipmerge', 'Joins audio in the browser'], ['focuspin', 'Keeps three tasks in sight'], ['proofpage', 'A portfolio that adapts'],
  ['soulscript', 'A journal that listens'],
];
// Projects on the skills board, in reading order
window.BOARD = [['quickrevert', 'QuickRevert'], ['nway', 'Nway ERP'], ['battery', 'BatteryLife'], ['fashion', 'Fashion'], ['knowval', 'KnowVal'], ['traffic', 'Traffic AI'], ['clipmerge', 'ClipMerge'], ['focuspin', 'FocusPin'], ['proofpage', 'ProofPage'], ['soulscript', 'SoulScript']];
window.SKILLS = {
  'Machine learning': { 'Scikit-learn': 'nway battery fashion', 'Regression models': 'nway battery', 'Feature engineering': 'nway battery', 'Computer vision': 'fashion traffic', 'TensorFlow': 'fashion', 'LLMs': 'knowval' },
  'Backend and automation': { 'Python': 'nway battery fashion traffic clipmerge focuspin', 'FastAPI': 'battery traffic clipmerge', 'n8n': 'nway', 'Webhooks and APIs': 'quickrevert nway', 'PostgreSQL': 'knowval proofpage' },
  'Front end': { 'React and Next.js': 'knowval clipmerge proofpage soulscript', 'TypeScript': 'knowval clipmerge soulscript', 'JavaScript': 'nway proofpage', 'Streamlit': 'battery fashion' },
};
