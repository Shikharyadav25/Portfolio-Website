// The first four projects appear in the horizontal gallery.
const projects = [
  {
    name: 'BeyondNet',
    field: 'Mobile systems',
    summary: 'Offline payment requests over Bluetooth.',
    cover: 'beyond.webp',
    description: 'What happens when a phone has a Bluetooth signal but no internet? BeyondNet passes an encrypted payment request between nearby Android phones until one can reach a demo bank. A signed receipt travels back through the network. The prototype uses simulated funds.',
    stack: ['Flutter', 'Bluetooth', 'Java', 'PostgreSQL'],
    repo: 'BeyondNet',
    links: [['Releases', 'https://github.com/Shikharyadav25/BeyondNet/releases']]
  },
  {
    name: 'BrailleBook',
    field: 'Accessibility',
    summary: 'English and Hindi documents in Braille and speech.',
    cover: 'braille.webp',
    description: 'Paste a sentence or upload a PDF, then read the Braille output or listen to the text aloud. The converter supports Grade 1 English Braille and Bharati Braille for Hindi, including numbers and punctuation.',
    stack: ['Python', 'Flask', 'Unicode', 'Bharati Braille', 'Text to speech'],
    repo: '-BrailleBook'
  },
  {
    name: 'Antraiksh AI',
    field: 'Computer vision',
    summary: 'Galaxy classification from telescope images.',
    cover: 'galaxy.webp',
    description: 'Upload an image of a galaxy to see how strongly a ResNet-18 model scores three shapes — spiral, elliptical, and irregular. The app also checks the image background and lets you export the prediction as JSON. It runs locally on a CPU.',
    stack: ['Python', 'PyTorch', 'ResNet-18', 'Streamlit'],
    repo: 'Antraiksh-Ai'
  },
  {
    name: 'MatchSocket',
    field: 'Real-time systems',
    summary: 'Live scores and ball-by-ball commentary.',
    cover: 'match.webp',
    description: 'A sports API that lets fans follow only the matches they pick. Each WebSocket client subscribes to individual games, and Redis distributes score updates and commentary across server instances.',
    stack: ['Node.js', 'WebSockets', 'Redis', 'PostgreSQL', 'Drizzle ORM'],
    repo: 'Match-Socket'
  },
  {
    name: 'Civic Connect',
    field: 'Civic tech',
    summary: 'Report a local problem and follow it on a map.',
    cover: 'civic.webp',
    description: 'Residents pin infrastructure problems to a map and track each report as its status changes. Google sign-in ties reports to a profile so people can return to the issues they raised.',
    stack: ['React', 'Firebase', 'Google Auth', 'Tailwind CSS'],
    links: [['Live demo', 'https://civiccconnect.vercel.app/']]
  },
  {
    name: 'Stock Bull',
    cover: 'stock.svg',
    field: 'Machine learning',
    summary: 'A stock forecasting experiment with news and price data.',
    description: 'The dashboard combines historical NSE prices with sentiment extracted from news headlines using FinBERT. It displays predictions from an ensemble of tree models alongside confidence scores, price charts, and technical indicators.',
    stack: ['Python', 'XGBoost', 'LightGBM', 'FinBERT', 'Streamlit'],
    repo: 'Stock-Bull'
  },
  {
    name: 'DICOM Triage',
    field: 'Medical imaging',
    summary: 'A study viewer with image classification and heatmaps.',
    cover: 'xray.webp',
    description: 'This prototype queues chest X-ray studies for asynchronous analysis and displays the results in a web viewer. A Grad-CAM overlay highlights regions that influenced the model’s scores, and a separate dashboard organizes the review queue.',
    stack: ['Spring Boot', 'Next.js', 'DenseNet121', 'AWS SQS'],
    repo: 'DICOM-Imaging-for-Disease-Triage'
  },
  {
    name: 'Leet Track',
    cover: 'leet.svg',
    field: 'Developer tools',
    summary: 'A study planner for coding interviews.',
    description: 'A place to organize data structures and algorithms practice, track solved problems by topic, and decide what to revisit next. The revision view and progress dashboard keep practice history together.',
    stack: ['TypeScript', 'React', 'Node.js', 'Firebase'],
    repo: 'Leet-Track'
  },
  {
    name: 'littleshell',
    cover: 'shell.svg',
    field: 'Systems programming',
    summary: 'A Unix shell written in C.',
    description: 'I built a small shell to understand how a line of text becomes a running process. It reads commands, parses arguments, and launches programs with fork and exec.',
    stack: ['C', 'Unix', 'Make'],
    repo: 'shell'
  }
];

const hackathons = [
  {
    event: 'ISRO · Bharatiya Antariksh Hackathon',
    name: 'MIRR',
    summary: 'A digital twin of India’s climate.',
    cover: 'mirr.webp',
    description: 'We combined INSAT satellite data with ground observations from the India Meteorological Department. The map lets you explore how conditions changed over time and compare forecast scenarios across regions.',
    stack: ['Python', 'PyTorch', 'Streamlit', 'Geospatial data'],
    repo: 'MIRR',
    links: [['Walkthrough', 'https://drive.google.com/file/d/1yHdSgdgNW5dvYL6ls5tCmkujt1F5GsA3/view']]
  },
  {
    event: 'IIT Delhi · Devcation Hack-n-Solve',
    name: 'CureMe AI',
    summary: 'A multilingual health companion.',
    cover: 'cure.webp',
    description: 'We built a prototype that lets people log symptoms by voice, check meal photos against saved allergies, and find nearby clinics. The chat interface supports six languages.',
    stack: ['Next.js', 'React', 'Voice input', 'Image analysis'],
    links: [['Live demo', 'https://cureme-eight.vercel.app/'], ['Event', 'https://unstop.com/hackathons/devcation-hack-n-solve-iit-delhi-1659241']]
  },
  {
    event: 'EY · Techathon 6.0',
    name: 'Project Orion',
    summary: 'Two ways to explore a loan application.',
    cover: 'orion.webp',
    description: 'We designed a prototype with a choice between a guided form and an AI conversation. Behind the chat, a coordinating agent hands off the application to agents for sales, verification, and underwriting.',
    stack: ['React', 'Agentic AI', 'Tailwind CSS'],
    links: [['Live demo', 'https://porion.netlify.app/'], ['Event', 'https://unstop.com/competitions/crp-ey-techathon-60-ey-1552002']]
  }
];
