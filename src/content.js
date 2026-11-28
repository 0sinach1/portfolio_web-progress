// All site copy lives here. Edit this file to change what the site says.

export const person = {
  name: 'Ifeanyi Elvis Osinachi',
  short: 'Ifeanyi',
  email: 'osimachifeanyi@gmail.com',
}

// WhatsApp publishes your number to anyone who visits. Delete that entry to keep it private.
export const socials = [
  { id: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/2349151234006' },
  { id: 'x', label: 'X', href: 'https://x.com/elvisflowai' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/cantbe_elvis/' },
  { id: 'email', label: 'Email', href: `mailto:${person.email}` },
  { id: 'github', label: 'GitHub', href: 'https://github.com/0sinach1' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/osinachi-ifeanyi' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@DataDrivenDev-d5u' },
]

export const home = {
  title: 'I build software for the conditions people actually have.',
  intro:
    'I’m Ifeanyi, a computer science student at Landmark University. I work on web apps, data analysis and machine learning, with an eye on Nigerian problems, where data costs money and the connection can drop.',
  portraitCaption: 'hi, that’s me',
}

// Used by the button on the Photos page.
export const instagramUrl = 'https://www.instagram.com/cantbe_elvis/'

// Each featured entry gets its own page at /projects/<slug>. Add `story: ['paragraph', …]` to lengthen it.
// A screenshot in src/media/projects/<slug>/ replaces the drawn illustration everywhere.
export const featured = [
  {
    slug: 'ojabrain',
    tone: 'green',
    name: 'OjaBrain',
    kind: 'Offline-first business app for informal traders',
    body: 'An AI-powered business manager designed for traders who can’t count on a connection. I built a ten-screen HTML prototype with a market ledger look and submitted it to the OPay Innovation Challenge 2026 under FlowAI, my former venture.',
    art: 'ledger',
  },
  {
    slug: 'fraud-detection',
    tone: 'plum',
    name: 'Fraud detection model',
    kind: 'XGBoost with SMOTE for imbalanced data',
    body: 'A classifier for the awkward case where the thing you’re looking for hardly ever happens. SMOTE addresses the class imbalance and XGBoost does the scoring.',
    art: 'sieve',
  },
]

// Check each figure against your own repo before publishing.
export const figures = [
  { value: '773:1', label: 'legitimate to fraudulent transactions in the fraud model’s training split' },
  { value: '32', label: 'routes in the DieselConnect FastAPI backend' },
  { value: '10', label: 'navigable screens in the OjaBrain prototype' },
]

// lens: 'software' | 'data' | 'idea' (not built yet; shown only under “On my mind”). `href` is a live demo, `repo` is the source code. Both are optional.
export const projects = [
  { lens: 'software', name: 'Landmark University Welfare Portal', status: 'Live', stack: 'Next.js, FastAPI, Supabase',
    body: 'A welfare portal for my university, deployed and running. It’s the production work I’m proudest of.',
    href: 'https://luwelfareportal.vercel.app' },
  { lens: 'software', name: 'Rhetorik', status: 'Live', stack: 'a static web build',
    body: 'Runs a debate session: timer, speaker queue, scoring, a second screen over HDMI and PDF export. I built it to fill a gap in debate club tooling.',
    href: 'https://rhetorik.netlify.app' },
  { lens: 'data', slug: 'fraud-detection', name: 'Fraud detection model', status: 'Notebook', stack: 'Python, XGBoost, SMOTE, scikit-learn',
    body: 'Classifies mobile money transactions where fraud is rare.',
    repo: 'https://github.com/0sinach1/fraud-detection-project' },
  { lens: 'data', name: 'Lagos Traffic Predictor', status: 'Deployed', stack: 'Python, Streamlit, scikit-learn, XGBoost',
    body: 'Predicts traffic levels on Lagos routes. It is trained on simulated data, not live road measurements.',
    href: 'https://lagos-traffic-elvis.streamlit.app', repo: 'https://github.com/0sinach1/lagos-traffic-predictor' },
  { lens: 'data', name: 'Nigerian house price model', status: 'Notebook', stack: 'Python, scikit-learn, XGBoost, Jupyter',
    body: 'Regression experiments that estimate property prices from features of each home.',
    repo: 'https://github.com/0sinach1/house-price-model' },
  { lens: 'data', name: 'Data and AI notebooks', status: 'Collection', stack: 'Python, Jupyter',
    body: 'Retail sales work: demand analysis, anomaly detection and sales forecasting.',
    repo: 'https://github.com/0sinach1/data-and-ai-portfolio' },
  { lens: 'software', name: 'RailPulse', status: 'In progress', stack: 'Leaflet.js, GTFS',
    body: 'An interactive map and data platform for Nigeria’s rail network, starting with the Abuja Metro and the Kaduna corridor. Crowdsourced tracking and delay prediction are on the roadmap.' },
  { lens: 'data', name: 'Drone predictive maintenance', status: 'In progress', stack: 'PX4 SITL, Gazebo, PyTorch, scikit-learn',
    body: 'My capstone, run entirely in simulation. Its original piece is a module that injects synthetic wear into drone telemetry, so models have degradation to learn from.' },
  { lens: 'software', name: 'SILAS', status: 'Personal build', stack: 'Whisper, Ollama',
    body: 'A voice assistant that works offline.' },
  { lens: 'software', name: 'E-Ticket', status: 'Built', stack: 'Django REST, React, TypeScript, Flutterwave, Monnify',
    body: 'Ticketing for multiple schools, with payments.' },
  { lens: 'software', name: 'DieselConnect', status: 'Backend work', stack: 'FastAPI',
    body: 'A 32-route backend that includes CSM scoring.' },
  { lens: 'software', name: 'Laptop sleep timer', status: 'Script', stack: 'Python on Windows',
    body: 'A countdown that puts my laptop to sleep after a time I choose.',
    repo: 'https://github.com/0sinach1/laptop-sleep-timer' },
  { lens: 'software', name: 'Eden by Jossie', status: 'Prototype', stack: 'GSAP, Three.js, Framer Motion',
    body: 'A motion-heavy prototype for a fashion site.' },

  { lens: 'idea', name: 'Project Iron Arena', status: 'Concept', stack: 'Unreal Engine',
    body: 'A 3D robot boxing game where you direct an autonomous fighter. Boxing is the entertainment; working with an intelligent machine is what should set it apart. It doesn’t do this yet.',
    concept: {
      tagline: 'Beyond the machine. Beyond the controller.',
      idea: 'In most fighting games, you are the fighter’s hands. Here, I want you to be its strategist: you read the fight and give direction, and the robot works out how to act within what its body can do. I call that foundation Iron Command.',
      roles: [
        { who: 'You', what: 'Intention, judgment and strategy' },
        { who: 'Its intelligence', what: 'Interpretation, decisions and adaptation' },
        { who: 'The fighter', what: 'Movement, response and performance' },
      ],
      question: 'How much control should a person give an intelligent machine?',
      goals: [
        'The robot reads a command in context instead of obeying blindly.',
        'It tells you about important decisions, knows when it needs direction, and lets you override it.',
        'A heavy fighter and an agile one differ because of how they’re built, not their paint.',
      ],
      principles: [
        { name: 'Mechanical authenticity', what: 'Every robot should feel physically built.' },
        { name: 'Meaningful intelligence', what: 'The AI has to change how a match plays.' },
        { name: 'Human–machine collaboration', what: 'You matter without controlling every action.' },
        { name: 'Distinct mechanical identity', what: 'Each fighter looks and behaves like itself.' },
        { name: 'Entertainment first', what: 'The technology has to make the game more fun.' },
      ],
    } },

  { lens: 'idea', name: 'Saint Ines', status: 'Pre-production', stack: 'Unity 6, Blender',
    body: 'A psychological horror game. The game bible is written.' },
  { lens: 'idea', name: 'Proof of Work', status: 'Pre-production', stack: 'to be confirmed',
    body: 'A jump-scare horror game set around crypto mining. The game bible is written.' },
  { lens: 'idea', name: 'Endless runner', status: 'Idea', stack: 'to be confirmed',
    body: 'A running game in the spirit of Subway Surfers.' },
  { lens: 'idea', name: 'GamerKeys', status: 'Early concept', stack: 'to be confirmed',
    body: 'A competitive keyboard trainer.' },
  // More ideas you can switch on by removing the slashes:
  // { lens: 'idea', name: 'VeriHome', status: 'Concept', stack: 'to be confirmed', body: 'A verified rental marketplace for Lagos with a capped agency fee and fraud checks.' },
  // { lens: 'idea', name: 'Payments webhook lab', status: 'Idea', stack: 'FastAPI', body: 'A sandbox that shows how payments survive duplicate and out-of-order webhooks.' },
  // { lens: 'idea', name: 'Data Cost Meter', status: 'Idea', stack: 'to be confirmed', body: 'Shows what a web page costs to load in mobile data.' },
]

export const audiences = [
  { who: 'Small businesses', what: 'You need a website or a simple tool that still behaves on an ordinary phone and a weak network.' },
  { who: 'Student bodies and clubs', what: 'You’re running something on forms, chats and spreadsheets and it has started to creak.' },
  { who: 'Engineering and data teams', what: 'You want an intern who has deployed things and can talk honestly about how they work.' },
]

// DRAFT OFFER: confirm every line (and your availability) before publishing. No prices are listed on purpose.
export const offers = {
  columns: ['Business website', 'Web app or tool', 'Internship'],
  rows: [
    ['Best for', 'Being found and contacted', 'Replacing a manual process', 'Teams hiring students'],
    ['You get', 'A responsive site, deployed', 'A scoped first version, deployed', 'A student developer on your team'],
    ['We start with', 'Your pages and photos', 'A walk through the current process', 'A conversation about the role'],
    ['Terms', 'Quoted per project', 'Quoted per project', 'Dates by agreement, from 2027'],
  ],
}

export const about = {
  title: 'About me',
  paragraphs: [
    'Hey, I’m Ifeanyi. I started teaching myself to code before university. These days I’m a third-year computer science student at Landmark University in Omu-Aran, and I expect to graduate in 2028.',
    'When I spot a missing tool, I tend to build my own, with a few opinions baked in. The problems I like are close to home: data costs money, the network drops, and sometimes a phone is the only computer you’ve got. I’ve had phone-only stretches myself, so I take that seriously.',
    'Fintech and AI automation have had my attention for a long time. I even ran a small venture around automation, FlowAI, before closing it. My machine learning roots are classical (XGBoost and scikit-learn), and I’m working my way towards LLM and AI engineering.',
    'I like to build in public, and I have a YouTube channel called Data Driven Dev. Away from code there’s usually a trumpet, a mix, a run or a camera involved.',
  ],
  now: [
    'Going deeper into Python back-end engineering.',
    'Working on my drone predictive maintenance capstone.',
    'Heading DevOps development for my university’s Student Council.',
    'Assistant coaching on Landmark University’s track development project, mostly with beginner sprinters.',
  ],
  timeline: [
    { when: 'Now', what: 'DevOps Development Head, Landmark University Student Council', more: 'I was DevOps Development Lead in 2025.' },
    { when: 'Now', what: 'Assistant coach, LMU Track Development Project', more: 'A programme for sprinters at Landmark University.' },
    { when: '2026', what: 'Industrial training, Nigerian Technical Aid Corps', more: 'Programs Department, Abuja.' },
    { when: '2025–26', what: 'Founded FlowAI', more: 'An AI automation venture for Nigerian small businesses, now closed.' },
  ],
}

// Terra facts checked against TechCabal’s funding report on 27 Nov 2026: https://techcabal.com/?p=194765
export const headed = {
  title: 'Where I’m headed',
  paragraphs: [
    'I want to move into aerospace and defence tech, and the place I have my eye on is Terra Industries. It’s a Nigerian company building drones, sentry towers and ground robots to help protect critical infrastructure, with a factory in Abuja.',
    'I’d love to do my industrial training there in 2027. My way in is the work itself: my capstone studies drone telemetry and predictive maintenance, asking what flight data can say about a part that is wearing out.',
  ],
  steps: [
    { title: 'Now', body: 'Flying in simulation with PX4 and Gazebo, and building the module that injects wear into the telemetry.' },
    { title: 'Next', body: 'A capstone I can demo, with results I can explain and limits I’m honest about.' },
    { title: 'Then', body: 'Industrial training in aerospace or defence tech, ideally at Terra.' },
  ],
  disclaimer: 'This is a personal goal. I’m not affiliated with Terra Industries.',
}

export const interests = [
  { name: 'Aerospace and drones', why: 'Telemetry, flight simulation and keeping aircraft healthy.' },
  { name: 'Defence tech', why: 'Hardware and software that help protect critical infrastructure.' },
  { name: 'Data and machine learning', why: 'From messy tables to models I can question.' },
  { name: 'Back-end and DevOps', why: 'APIs, deployments and the parts that need to stay up.' },
  { name: 'Fintech and AI automation', why: 'Payments, small businesses and dull work that software can take over.' },
  { name: 'Transport and maps', why: 'RailPulse is where I explore this one.' },
  { name: 'Games and 3D', why: 'Robot boxing and horror game ideas, game engines and Blender.' },
  { name: 'Video and storytelling', why: 'Cinematic shots and edits that land on the beat.' },
]

// Click or tap a row to open it. Put pictures in src/media/away/<id>/ and they appear by themselves.
export const away = [
  { id: 'trumpet', title: 'Trumpet', body: 'I play the trumpet.' },
  { id: 'dj', title: 'DJing', body: 'I DJ Afro House and cut beat-synced video.' },
  { id: 'running', title: 'Running and calisthenics', body: 'I run and train calisthenics.' },
  { id: 'badminton', title: 'Badminton', body: 'I play badminton.' },
  { id: 'camera', title: 'Camera', body: 'Photography and cinematic video.' },
  { id: 'games', title: 'Games', body: 'I enjoy playing games, and I have ideas for making some.' },
  { id: 'cars', title: 'Cars', body: 'I’m into cars.' },
]

// Carried over from your previous site.
export const skills = [
  { group: 'Software engineering', items: ['Python with FastAPI', 'Django and Django REST', 'REST APIs', 'Supabase', 'Payment integrations (Flutterwave, Monnify)'] },
  { group: 'Front end and motion', items: ['HTML, CSS and JavaScript', 'React and TypeScript', 'Next.js and Vite', 'GSAP and Framer Motion', 'Three.js', 'Interactive prototypes'] },
  { group: 'AI and automation', items: ['Offline voice AI with Whisper and Ollama', 'Apps built on the Claude API', 'Agent workflows with MCP', 'Workflow automation with n8n', 'Google Apps Script'] },
  { group: 'Drones and simulation (capstone, in progress)', items: ['PX4 software-in-the-loop', 'Gazebo', 'pyMAVLink', 'MAVSDK-Python', 'Synthetic wear injection for telemetry'] },
  { group: 'Data analysis', items: ['Python (Pandas, NumPy)', 'Data cleaning and wrangling', 'Statistical analysis', 'Excel (advanced)', 'SQL databases'] },
  { group: 'Visualisation', items: ['Matplotlib and Seaborn', 'Plotly and interactive charts', 'Data storytelling', 'Dashboard design', 'Visual communication'] },
  { group: 'Machine learning', items: ['Scikit-learn, XGBoost and PyTorch', 'Classification and regression', 'Feature engineering', 'Model evaluation', 'Predictive analytics'] },
  { group: 'Tools and workflow', items: ['Jupyter notebooks', 'Git and version control', 'Automation and scripting', 'Cloud platforms', 'Streamlit, Vercel and Netlify'] },
]

// Side roads. The note is shown beside them so nobody mistakes them for core strengths.
export const detours = {
  note: 'These are side roads I take because they interest me. My level differs from one to the next, so please don’t read them as professional qualifications.',
  groups: [
    { group: '3D, games and maps', items: [
      { name: 'Blender', level: 'Learning modelling and rigging' },
      { name: 'Unity 6', level: 'Horror games in pre-production' },
      { name: 'Unreal Engine', level: 'For my robot boxing concept' },
      { name: 'Game bibles', level: 'Written for Saint Ines and Proof of Work' },
      { name: 'Maps and transit data', level: 'Leaflet and GTFS, through RailPulse' },
    ] },
    { group: 'Picture, sound and design', items: [
      { name: 'Photography and video', level: 'Cinematic shooting' },
      { name: 'Video editing', level: 'DaVinci Resolve' },
      { name: 'Beat-synced edits', level: 'Cutting video to the music' },
      { name: 'DJing', level: 'Afro House' },
      { name: 'Trumpet', level: 'I play it' },
      { name: 'Film planning', level: 'Production blueprints for a short film' },
      { name: 'Graphic design', level: 'Event banners and programme layouts, with AI tools' },
      { name: 'UI and UX', level: 'Design briefs and clickable prototypes' },
    ] },
    { group: 'People, content and sport', items: [
      { name: 'Athletics coaching', level: 'Assistant coach, mostly beginner sprinters' },
      { name: 'Sports organising', level: 'Ran Student Council tryouts across five sports' },
      { name: 'Training plans', level: 'A 12-week calisthenics plan and a React tracker' },
      { name: 'YouTube', level: 'Data Driven Dev' },
      { name: 'Content planning', level: 'An eight-week LinkedIn calendar' },
      { name: 'Community setup', level: 'WhatsApp communities for sports' },
    ] },
  ],
}

// From your LinkedIn certifications. Remove any you can’t show.
export const courses = [
  { name: 'Python (Basic)', by: 'HackerRank' },
  { name: 'Introduction to Python', by: 'DataCamp' },
  { name: 'Introduction to SQL', by: 'DataCamp' },
  { name: 'Machine Learning Crash Course: linear and logistic regression modules', by: 'Google' },
  { name: 'Understanding Prompt Engineering', by: 'DataCamp' },
  { name: 'AI for Beginners', by: 'HP LIFE' },
]

export const contact = {
  title: 'Write to me',
  intro: 'I’m open to data analysis projects and machine learning collaborations. Tell me what you’re trying to fix, or what role you’re filling.',
  // `id` must match an entry in `socials`.
  rows: [
    { id: 'email', name: 'Email', handle: person.email, note: 'best for detail' },
    { id: 'github', name: 'GitHub', handle: 'github.com/0sinach1', note: 'read the code' },
    { id: 'linkedin', name: 'LinkedIn', handle: 'linkedin.com/in/osinachi-ifeanyi', note: 'the work side' },
    { id: 'youtube', name: 'YouTube', handle: 'Data Driven Dev', note: 'watch along' },
    { id: 'x', name: 'X', handle: '@elvisflowai', note: 'quick thoughts' },
    { id: 'instagram', name: 'Instagram', handle: '@cantbe_elvis', note: 'sports and chaos' },
    { id: 'whatsapp', name: 'WhatsApp', handle: 'Send me a message', note: 'say hi' },
  ],
}
