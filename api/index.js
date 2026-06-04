import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Contact from './models/Contact.js';
import Visitor from './models/Visitor.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to Database
connectDB();

// Middleware
app.use(cors({
  origin: '*', // Allow all origins for portfolio
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Local memory storage fallbacks for Vercel/Local without MongoDB
let localVisitorCount = 142; // Starting number for aesthetics
const localContacts = [];

// Portfolio Data for AI Chatbot Context
const portfolioContext = {
  name: "THICKISH S",
  title: "AI Engineer & Computer Science Engineering Student",
  skills: {
    programming: ["C", "C++", "Java", "Python"],
    webDev: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "Tailwind CSS"],
    databases: ["MySQL", "PostgreSQL", "MongoDB"],
    aiMl: ["Machine Learning", "Deep Learning", "Natural Language Processing (NLP)", "Computer Vision"],
    dataScience: ["Pandas", "NumPy", "Matplotlib", "Seaborn"],
    tools: ["Git", "GitHub", "Docker", "AWS", "Vercel"]
  },
  projects: [
    {
      name: "AI Smart Study Assistant",
      desc: "An AI-powered academic helper that automates study planning, summarizes textbooks, and generates quizzes based on document inputs.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Gemini API", "Tailwind CSS"],
      features: ["PDF summarization", "Dynamic quiz generation", "Personalized study calendars"],
      impact: "Reduced exam preparation time by 40% and improved student user retention by 25%."
    },
    {
      name: "AI Customer Care Chatbot",
      desc: "An enterprise-grade customer support bot capable of semantic search, automated ticketing, and real-time sentiment analysis.",
      tech: ["React", "Node.js", "Python", "MongoDB", "Tailwind CSS", "Flask"],
      features: ["Real-time sentiment tracking", "Semantic search query resolver", "Automated ticket routing"],
      impact: "Increased customer query resolution rate by 60% and reduced agent support burden."
    },
    {
      name: "Patient Satisfaction & Hospital Rating Analysis",
      desc: "A full-stack machine learning and analytics dashboard designed to preprocess healthcare datasets, predict hospital ratings, and analyze patient sentiments.",
      tech: ["Python", "Scikit-Learn", "Pandas", "NumPy", "React", "Express", "MongoDB"],
      features: ["Sentiment analysis of patient reviews", "Predictive rating classification", "Interactive charts and statistical analytics"],
      impact: "Provided hospitals with actionable feedback insights, increasing ratings accuracy predictions to 91%."
    },
    {
      name: "AI-Powered E-Commerce Recommendation System",
      desc: "An intelligent recommendation engine utilizing collaborative and content-based filtering algorithms to suggest personalized products.",
      tech: ["Python", "TensorFlow", "React", "Express", "MongoDB", "Tailwind CSS"],
      features: ["Personalized user feeds", "Similar item recommendations", "Real-time user action tracking"],
      impact: "Boosted simulated click-through rate by 35% and increased cross-selling margins by 18%."
    },
    {
      name: "Student Performance Prediction System",
      desc: "An ML model that forecasts student final grades based on study habits, social factors, and previous scores.",
      tech: ["Python", "Pandas", "Scikit-Learn", "Flask", "React", "Tailwind CSS"],
      features: ["Regression predictive modeling", "Interactive habit analysis charts", "Targeted recommendation generator for students"],
      impact: "Achieved 93% accuracy in final score forecasting, helping educators identify at-risk students."
    }
  ],
  achievements: [
    "NPTEL Certification in Programming in Java (Elite + Silver grade)",
    "NPTEL Certification in Machine Learning (Elite grade)",
    "Winner of the College-level Smart India Hackathon (SIH) internal round",
    "Top 10 Finalist in a National Level Artificial Intelligence Hackathon",
    "Solved 140+ coding challenges on LeetCode",
    "Completed DeepLearning.AI TensorFlow Developer Certificate"
  ],
  experience: [
    {
      role: "AI Intern",
      company: "InnovateAI Solutions",
      duration: "3 Months",
      details: "Assisted in building custom NLP pipelines for text classification and integrated lightweight machine learning models into React and Express applications."
    },
    {
      role: "Freelance Full-Stack Developer",
      company: "Self-Employed",
      duration: "Ongoing",
      details: "Developed high-performance responsive web portals and local databases for small enterprises."
    },
    {
      role: "Open Source Contributor",
      company: "GitHub Community",
      duration: "Ongoing",
      details: "Contributed to documentation and components in machine learning and UI layout utilities."
    }
  ],
  education: {
    college: "Sri Eshwr College of Engineering",
    degree: "Bachelor of Engineering in Computer Science and Engineering",
    cgpa: "8.25 / 10",
    coursework: ["Design & Analysis of Algorithms", "Database Management Systems", "Artificial Intelligence", "Machine Learning", "Operating Systems", "Object-Oriented Programming"]
  },
  contact: {
    email: "thickishs@gmail.com",
    phone: "+91 93615 78241",
    linkedin: "https://linkedin.com/in/thickish-s",
    github: "https://github.com/thickish-s",
    location: "Tamil Nadu, India"
  }
};

// --- ROUTES ---

// Health check
app.get('/', (req, res) => {
  res.json({ message: "Futuristic AI Portfolio API is operational.", status: "ok" });
});

// Visitor Stats API
app.get('/api/stats', async (req, res) => {
  try {
    let count = localVisitorCount;
    const dbCounter = await Visitor.findOne({ id: 'global_counter' });
    if (dbCounter) {
      count = dbCounter.count;
    }
    res.json({ success: true, count });
  } catch (error) {
    res.json({ success: true, count: localVisitorCount });
  }
});

app.post('/api/stats/increment', async (req, res) => {
  try {
    let count = ++localVisitorCount;
    try {
      let dbCounter = await Visitor.findOne({ id: 'global_counter' });
      if (!dbCounter) {
        dbCounter = new Visitor({ id: 'global_counter', count: 1 });
        await dbCounter.save();
      } else {
        dbCounter.count += 1;
        dbCounter.lastUpdated = new Date();
        await dbCounter.save();
      }
      count = dbCounter.count;
    } catch (dbErr) {
      // Keep using local count if MongoDB fails
    }
    res.json({ success: true, count });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Contact API
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ success: false, message: "Please provide all required fields." });
  }

  try {
    let savedContact = { name, email, subject, message, createdAt: new Date() };
    let savedToDB = false;

    try {
      const contactObj = new Contact({ name, email, subject, message });
      await contactObj.save();
      savedContact = contactObj;
      savedToDB = true;
    } catch (dbErr) {
      localContacts.push(savedContact);
    }

    res.status(201).json({
      success: true,
      message: "Message received successfully. Thank you!",
      contact: savedContact,
      savedToDB
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// AI Chatbot API
app.post('/api/chat', async (req, res) => {
  const { message, chatHistory } = req.body;
  if (!message) {
    return res.status(400).json({ success: false, message: "No message query provided." });
  }

  // Check if GEMINI_API_KEY is available
  if (process.env.GEMINI_API_KEY) {
    try {
      const systemInstruction = `You are "Aura", the advanced AI agent for THICKISH S's personal portfolio. 
Your tone is professional, futuristic, and helpful. You represent Thickish S, who is a Computer Science Engineering student and aspiring AI Engineer.
Keep answers concise, clear, and highly professional. Present information about Thickish S accurately.
Here is the official portfolio context you must use to answer:
${JSON.stringify(portfolioContext, null, 2)}

If the user asks questions unrelated to Thickish S or engineering/tech, answer politely but steer the conversation back to Thickish's skills, projects, and work.`;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [{ text: `${systemInstruction}\n\nUser Question: ${message}` }]
            }
          ]
        })
      });

      const data = await response.json();
      if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0]) {
        const reply = data.candidates[0].content.parts[0].text;
        return res.json({ success: true, reply });
      }
    } catch (err) {
      console.error("Gemini API call failed, falling back to local chat system:", err);
    }
  }

  // Local Keyword-based NLP Engine Fallback
  const q = message.toLowerCase().trim();
  let reply = "";

  if (q.includes("hello") || q.includes("hi") || q.includes("hey") || q.includes("greetings")) {
    reply = "Greetings! I am Aura, Thickish S's AI Portfolio Assistant. How can I help you today? You can ask me about his projects, skills, education, experience, or certifications!";
  } else if (q.includes("project") || q.includes("build")) {
    reply = `Thickish has built several outstanding AI & Full-Stack projects:
1. **AI Smart Study Assistant**: Automated planners, textbook summary, and quiz generator (React, Gemini API, Node).
2. **AI Customer Care Chatbot**: Ticket routing and real-time sentiment analysis (React, Python, MongoDB).
3. **Patient Satisfaction & Hospital Rating Analysis**: ML ratings predictor and patient review sentiment analyzer (Python, Scikit-Learn, React).
4. **AI-Powered E-Commerce Recommendation**: Personalized feeds based on collaborative filtering (TensorFlow, React, Express).
5. **Student Performance Prediction**: Forecaster for final scores with 93% accuracy (Flask, React, Pandas).

Would you like to know specific details about any of these?`;
  } else if (q.includes("skill") || q.includes("programming") || q.includes("language") || q.includes("technolog")) {
    reply = `Thickish possesses a robust technical skill set across multiple domains:
• **Programming**: Python, Java, C, C++
• **Web Development**: HTML, CSS, JavaScript, React, Node.js, Express, Tailwind CSS
• **AI/ML**: Machine Learning, Deep Learning, NLP, Computer Vision
• **Data Science**: Pandas, NumPy, Matplotlib, Seaborn
• **Databases**: MongoDB, MySQL, PostgreSQL
• **Tools**: Git, GitHub, Docker, AWS, Vercel`;
  } else if (q.includes("education") || q.includes("college") || q.includes("study") || q.includes("cgpa") || q.includes("coursework")) {
    reply = `Thickish is pursuing a B.E. in **Computer Science and Engineering** at **Sri Eshwr College of Engineering** with a CGPA of **8.25/10**. 
His key coursework includes: Design & Analysis of Algorithms, Database Management Systems, Machine Learning, Operating Systems, and Object-Oriented Programming.`;
  } else if (q.includes("achievement") || q.includes("certif") || q.includes("nptel") || q.includes("hackathon")) {
    reply = `Here are some of Thickish's notable achievements:
• **NPTEL**: Elite+Silver in Java Programming, Elite in Machine Learning.
• **Hackathons**: Internal College Winner of Smart India Hackathon (SIH); Top 10 in National Level AI Hackathon.
• **Coding**: Completed 140+ coding challenges on LeetCode.
• **Courses**: Completed the DeepLearning.AI TensorFlow Developer Certificate.`;
  } else if (q.includes("experience") || q.includes("intern") || q.includes("work") || q.includes("job")) {
    reply = `Thickish has valuable practical experience:
• **AI Intern** at InnovateAI Solutions (3 months): Constructed NLP text classification pipelines and integrated machine learning models into full-stack (React/Express) web apps.
• **Freelance Developer**: Built custom web applications and databases for small enterprises.
• **Open Source**: Active contributor to frontend libraries and machine learning helper repositories.`;
  } else if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("linkedin") || q.includes("location") || q.includes("reach")) {
    reply = `You can connect with Thickish S via:
• **Email**: thickishs@gmail.com
• **Phone**: +91 93615 78241
• **GitHub**: github.com/thickish-s
• **LinkedIn**: linkedin.com/in/thickish-s
• **Location**: Tamil Nadu, India
Feel free to use the contact form on this page to send a direct message, and he will get back to you shortly!`;
  } else if (q.includes("resume") || q.includes("cv")) {
    reply = "You can view or download Thickish's resume directly from the landing section or the dedicated Resume section of this portfolio website. There are buttons to 'Download Resume' and 'View Resume Online'.";
  } else {
    reply = "That's an interesting question! As Thickish S's AI agent, I can share that he is highly passionate about AI Engineering, Machine Learning models, and crafting interactive full-stack applications. Could you tell me if you are looking to hire, collaborate, or view a specific demo?";
  }

  res.json({ success: true, reply });
});

// For local testing
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`🚀 Portfolio backend running on port ${PORT}`);
  });
}

export default app;
