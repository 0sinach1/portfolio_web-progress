// All site copy lives here. Edit this file to change what the site says.

export const person = {
  name: 'Ifeanyi Elvis Osinachi',
  short: 'Ifeanyi',
  email: 'osimachifeanyi@gmail.com',
}

// WhatsApp publishes your number to anyone who visits. Delete that entry to keep it private.
export const socials = [
  { id: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/2349151234006' },
  { id: 'x', label: 'X', href: 'https://x.com/IfeanyiOs1' },
  { id: 'email', label: 'Email', href: `mailto:${person.email}` },
  { id: 'github', label: 'GitHub', href: 'https://github.com/0sinach1' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/osinachi-ifeanyi' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@DataDrivenDev-d5u' },
]

export const home = {
  title: 'I build software for the conditions people actually have.',
  intro:
    'I’m Ifeanyi, a computer science student at Landmark University. I work on web apps, data analysis and machine learning, with an eye on Nigerian problems, where data costs money and the connection can drop.',
  note: 'originally from Enugu',
}

export const featured = [
  {
    tone: 'green',
    name: 'OjaBrain',
    kind: 'Offline-first business app for informal traders',
    body: 'An AI-powered business manager designed for traders who can’t count on a connection. I built a ten-screen HTML prototype with a market ledger look and submitted it to the OPay Innovation Challenge 2026 under FlowAI, my former venture.',
    art: 'ledger',
  },
  {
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

// lens: 'software' | 'data'. `href` is a live demo, `repo` is the source code. Both are optional.
export const projects = [
  { lens: 'software', name: 'Landmark University Welfare Portal', status: 'Live', stack: 'Next.js, FastAPI, Supabase',
    body: 'A welfare portal for my university, deployed and running. It’s the production work I’m proudest of.',
    href: 'https://luwelfareportal.vercel.app' },
  { lens: 'software', name: 'Rhetorik', status: 'Live', stack: 'Static web app',
    body: 'Runs a debate session: timer, speaker queue, scoring, a second screen over HDMI and PDF export. I built it to fill a gap in debate club tooling.',
    href: 'https://rhetorik.netlify.app' },
  { lens: 'data', name: 'Fraud detection model', status: 'Notebook', stack: 'Python, XGBoost, SMOTE, scikit-learn',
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
    'I taught myself to code before university. I’m now in my third year of computer science at Landmark University, Omu-Aran, and expect to graduate in 2028.',
    'When I notice a missing tool, I tend to build one with a clear point of view. My machine learning base is classical (XGBoost, scikit-learn), and I’m working towards LLM and AI engineering.',
  ],
  timeline: [
    { when: 'Now', what: 'DevOps Development Head, Landmark University Student Council', more: 'I was DevOps Development Lead in 2025.' },
    { when: '2026', what: 'Industrial training, Nigerian Technical Aid Corps', more: 'Programs Department, Abuja.' },
    { when: '2025–26', what: 'Founded FlowAI', more: 'An AI automation venture for Nigerian small businesses, now closed.' },
  ],
  away: [
    'I play the trumpet.',
    'I DJ Afro House and cut beat-synced video.',
    'I run and train calisthenics.',
    'I crochet and knit.',
    'Cars, anime, games, badminton and a camera take the rest.',
  ],
}

// Carried over from your previous site.
export const skills = [
  { group: 'Data analysis', items: ['Python (Pandas, NumPy)', 'Data cleaning and wrangling', 'Statistical analysis', 'Excel (advanced)', 'SQL databases'] },
  { group: 'Visualisation', items: ['Matplotlib and Seaborn', 'Plotly and interactive charts', 'Data storytelling', 'Dashboard design', 'Visual communication'] },
  { group: 'Machine learning', items: ['Scikit-learn', 'Classification and regression', 'Feature engineering', 'Model evaluation', 'Predictive analytics'] },
  { group: 'Development', items: ['Python programming', 'Jupyter notebooks', 'Git and version control', 'Automation and scripting', 'Cloud platforms'] },
]

export const contact = {
  title: 'Write to me',
  intro: 'I’m open to data analysis projects and machine learning collaborations. Tell me what you’re trying to fix, or what role you’re filling.',
}
