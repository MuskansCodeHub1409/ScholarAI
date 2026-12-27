import { useState, useEffect, useRef } from 'react';
import EligibilityChecker from './EligibilityChecker';
import Chatbot from './Chatbot.jsx';
import DocumentReadiness from './DocumentReadiness.jsx';
import DeadlineTracker from './DeadlineTracker';
import './App.css';
import hero from './assets/hero-illustration.webp';
import laptop from './assets/readiness-laptop.webp';
import logo from './assets/logo.svg';
import { Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import Login from './Login.jsx';
import Signup from './Signup.jsx';
import { useAuth } from './AuthContext.jsx';
import Dashboard from './Dashboard.jsx';
import StudentProfile from './StudentProfile.jsx';
import Scholarships from './Scholarships.jsx';
const features = [
 ['search','Smart Scholarships Matching','Find the best scholarships for your profile.','Explore Scholarships'],
 ['calendar','Smart Deadline Tracker','Never miss important deadlines.','Deadline Tracker'],
 ['document','AI Document Readiness Tracker','Check your documents and get a readiness score.','Scholarship Readiness'],
 ['chat','Multilingual AI Chatbot','Ask questions in Hindi or English.','AI Chatbot'],
 ['shield','Eligibility Checker','Know your eligibility instantly.','Eligibility Checker']
];
const documents = ['Academic marksheet','Identity document','Income certificate','Admission proof','Application form'];
function Icon({name}) {
 const paths = {search:<><circle cx="10" cy="10" r="7"/><path d="m15 15 7 7"/></>,calendar:<><rect x="3" y="5" width="18" height="17" rx="2"/><path d="M7 2v6M17 2v6M3 11h18M7 15h2m3 0h2m3 0h1M7 19h2m3 0h2"/></>,document:<><path d="M5 2h9l5 5v15H5zM14 2v6h5M8 12h8M8 16h8"/></>,chat:<><path d="M3 3h14v12H8l-5 4zM18 8h4v13l-5-4h-5"/><path d="M6 9h1m3 0h1m3 0h1"/></>,shield:<><path d="m12 2 9 4v6c0 5-5 9-9 11-4-2-9-6-9-11V6z"/><path d="m7 12 3 3 7-7"/></>};
 return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
function Brand(){return <a className="brand" href="#home"><img src={logo} alt=""/>ScholarAI</a>}
function App(){
    const navigate = useNavigate();
const auth = useAuth();
 const [menu,setMenu]=useState(false),[panel,setPanel]=useState(''),[checks,setChecks]=useState([false,false,false,false,false]),[level,setLevel]=useState('School'),[language,setLanguage]=useState('English'),[question,setQuestion]=useState(''),[reply,setReply]=useState(''),[notice,setNotice]=useState('');
 const dialog=useRef(null);
 function open(name) {
  setMenu(false);

  const routes = {
    'Login': '/login',
'Sign Up': '/signup',
'Signup': '/signup',
    'Eligibility Checker': '/eligibility-checker',
    'Explore Scholarships': '/scholarships',
    'Smart Scholarships Matching': '/scholarships',
    'Deadline Tracker': '/deadline-tracker',
    'Smart Deadline Tracker': '/deadline-tracker',
    'Scholarship Readiness': '/document-readiness',
    'AI Document Readiness Tracker': '/document-readiness',
    'AI Chatbot': '/chatbot',
    'Multilingual AI Chatbot': '/chatbot'
  };

  if (routes[name]) {
    navigate(routes[name]);
    return;
  }

  setNotice('');
  setReply('');
  setPanel(name);
}
 useEffect(()=>{if(panel && !dialog.current.open) dialog.current.showModal();},[panel]);
 function close(){dialog.current.close();setPanel('');}
 const score=checks.filter(Boolean).length*20;
 const start=()=>open('Scholarship Readiness');
 return <div className="site" id="home">
 <header className="nav shell"><Brand/><button className="menu-toggle" aria-expanded={menu} aria-label="Toggle navigation" onClick={()=>setMenu(!menu)}>☰</button><nav className={menu?'nav-links open':'nav-links'} aria-label="Main navigation"><a className="active" href="#home" onClick={()=>setMenu(false)}>Home</a><button onClick={()=>open('About Us')}>About Us</button><a href="#features" onClick={()=>setMenu(false)}>Features</a><div className="mobile-auth"><button onClick={()=>open('Login')}>Login</button><button onClick={()=>open('Sign Up')}>Sign Up</button></div></nav><div className="auth"><button onClick={()=>open('Login')}>Login</button><button onClick={()=>open('Sign Up')}>Sign Up</button></div></header>
 <main className="shell">
 <section className="hero"><div className="hero-copy"><span className="eyebrow">✦ AI Scholarship Navigator</span><h1>Your Future Deserves<br/>a <span>Scholarship.</span></h1><p>Find your perfect scholarships, check eligibility<br className="desktop-break"/> and get application-ready with AI.</p><div className="actions"><button className="primary" onClick={()=>open('Explore Scholarships')}>Explore Scholarships <b>→</b></button><button className="outline" onClick={()=>open('About Us')}>Learn More</button></div></div><div className="hero-art"><img src={hero} alt="Purple graduation cap, books and rolled certificate with glowing orbital rings"/><div className="float match"><i>✓</i><div>Scholarship<br/>Match<br/><strong>✓ 95%</strong></div></div><div className="float deadline"><Icon name="calendar"/><div>Deadline<br/>in<br/>12 Days</div></div><div className="float checklist" aria-hidden="true">{[1,2,3].map(n=><div key={n}><b>✓</b><span/></div>)}</div><span className="spark s1">✦</span><span className="spark s2">✧</span><small className="sample">Illustrative preview</small></div></section>
 <section id="features" className="features" aria-label="ScholarAI features">{features.map(([icon,title,desc,target])=><button className="feature glass" key={icon} onClick={()=>open(target)}><Icon name={icon}/><h2>{title}</h2><p>{desc}</p><span className="arrow" aria-hidden="true">→</span></button>)}</section>
 <section className="readiness glass"><div className="laptop"><img src={laptop} alt="Purple laptop displaying a graduation cap beside a checklist"/></div><div className="read-copy"><h2>Check Your <span>Scholarship</span> Readiness</h2><p>Get a personalized score, complete your checklist<br className="desktop-break"/> and follow the next steps towards your scholarship.</p><button className="primary" onClick={start}>Get Started <b>→</b></button></div><div className="stats"><div className="score"><div className="ring"><strong>92%</strong></div><small>Readiness Score</small></div><div className="stat-list">{['Eligibility: Confirmed','Documents: 4 / 5','Next Deadline: 12 Days'].map(t=><div key={t}><b>✓</b>{t}</div>)}<small>Demo data</small></div></div></section>
 <section className="cta glass"><span className="cta-spark">✦</span><div><h2>Ready to Turn Your Goals into a Scholarship?</h2><p>Let ScholarAI be your guide.</p></div><button className="primary" onClick={start}>Get Started <b>→</b></button></section>
 </main><footer><div className="shell footer-inner"><Brand/><nav aria-label="Footer navigation"><button onClick={()=>open('About Us')}>About Us</button><a href="#features">Features</a><button onClick={()=>open('Contact')}>Contact</button></nav><small>© 2026 ScholarAI. All rights reserved.</small></div></footer>
 <dialog ref={dialog} onClose={()=>setPanel('')} onClick={e=>{if(e.target===dialog.current)close();}} aria-labelledby="panel-title"><div className="modal-body"><button className="close" aria-label="Close dialog" onClick={close}>×</button><span className="eyebrow">ScholarAI · Prototype</span><h2 id="panel-title">{panel}</h2>
 {panel==='About Us'&&<p>ScholarAI is a hackathon concept designed to help students discover scholarships, understand eligibility, track deadlines and prepare application documents in one place. AI and live scholarship integrations are planned, not connected.</p>}
 {panel==='Contact'&&<p>Contact the ScholarAI hackathon team through the event organizers. A public support address has not been configured yet.</p>}
 {['Login','Sign Up'].includes(panel)&&<form onSubmit={e=>{e.preventDefault();setNotice('Demo completed. No account was created or authenticated.');}}><p>Use the sample account below. Do not enter real credentials.</p><label>Demo account<input value="student@example.test" readOnly/></label><label>Demo access code<input value="demo-only" readOnly/></label><button className="primary">{panel==='Login'?'Preview login':'Preview registration'}</button></form>}
 {panel==='Explore Scholarships'&&<><p>Fictional scholarship examples for demonstration only.</p><label>Education level<select value={level} onChange={e=>setLevel(e.target.value)}>{['School','Undergraduate','Postgraduate'].map(x=><option key={x}>{x}</option>)}</select></label><div className="result"><strong>{level} Learning Grant</strong><p>Sample opportunity · No real application available.</p></div><div className="result"><strong>{level} Merit Award</strong><p>Sample opportunity · Criteria not verified.</p></div><button className="primary" onClick={()=>open('Eligibility Checker')}>Preview eligibility</button></>}
 {panel==='Deadline Tracker'&&<><p>Example deadlines, not live scholarship dates.</p><div className="result">Learning Grant — 12 days (sample)</div><div className="result">Merit Award — 20 days (sample)</div><button className="primary" onClick={()=>setNotice('Reminder preview enabled for this dialog only. No notification scheduled.')}>Preview reminder</button></>}
 {panel==='Scholarship Readiness'&&<><p>Tick sample checklist items. Do not upload actual documents. This score measures checklist completion only.</p><div className="demo-score">{score}% complete</div><progress max="100" value={score}/>{documents.map((d,i)=><label className="check-label" key={d}><input type="checkbox" checked={checks[i]} onChange={e=>setChecks(old=>old.map((v,j)=>j===i?e.target.checked:v))}/>{d}</label>)}<button className="outline" onClick={()=>setChecks([false,false,false,false,false])}>Reset checklist</button></>}
 {panel==='Eligibility Checker'&&<><p>This is a sample workflow, not a real eligibility assessment.</p><label>Sample education level<select value={level} onChange={e=>setLevel(e.target.value)}>{['School','Undergraduate','Postgraduate'].map(x=><option key={x}>{x}</option>)}</select></label><button className="primary" onClick={()=>setNotice('Example criteria: enrollment, academic records and scheme-specific requirements. Verify these with the official provider.')}>Preview criteria</button></>}
 {panel==='AI Chatbot'&&<><p>Rule-based demo, not a connected AI service. Choose a sample question.</p><label>Language<select value={language} onChange={e=>{setLanguage(e.target.value);setReply('');}}><option>English</option><option>Hindi</option></select></label><label>Question<select value={question} onChange={e=>{setQuestion(e.target.value);setReply('');}}><option value="">Choose a question</option><option value="docs">Required documents?</option><option value="apply">How to apply?</option></select></label><button className="primary" disabled={!question} onClick={()=>setReply(language==='Hindi'?(question==='docs'?'आवश्यक दस्तावेज़ योजना पर निर्भर करते हैं। आधिकारिक सूची देखें।':'आधिकारिक छात्रवृत्ति पोर्टल पर आवेदन प्रक्रिया देखें।'):(question==='docs'?'Required documents vary by scheme. Check the official checklist.':'Visit the official scholarship portal and follow its application instructions.'))}>Ask</button>{reply&&<p className="result" role="status">{reply}</p>}</>}
 {notice&&<p className="result" role="status">{notice}</p>}</div></dialog>
 </div>;
}
export default function AppRoutes() {
    const { currentUser } = useAuth();
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/student-profile" element={currentUser ? <StudentProfile /> : <Navigate to="/login" replace />} />
      <Route path="/scholarships" element={currentUser ? <Scholarships /> : <Navigate to="/login" replace />} />
      <Route path="/deadline-tracker" element={currentUser ? <DeadlineTracker /> : <Navigate to="/login" replace />} />
<Route path="/document-readiness" element={currentUser ? <DocumentReadiness /> : <Navigate to="/login" />} />
<Route path="/chatbot" element={currentUser ? <Chatbot /> : <Navigate to="/login" />} />
<Route
  path="/eligibility-checker"
  element={currentUser ? <EligibilityChecker /> : <Navigate to="/login" />}
/>
</Routes>
  );
}