
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Chatbot.css';

export default function Chatbot() {
  const navigate = useNavigate();
  const [language, setLanguage] = useState('English');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Hello! I am your ScholarAI Assistant. How can I help you with scholarships today?'
    }
  ]);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const questions = language === 'Hindi'
    ? [
        'स्कॉलरशिप कैसे खोजें?',
        'योग्यता कैसे चेक करें?',
        'कौन से दस्तावेज चाहिए?',
        'आवेदन की अंतिम तारीख क्या है?',
        'आवेदन कैसे करें?'
      ]
    : [
        'How to find scholarships?',
        'How to check eligibility?',
        'What documents are required?',
        'How to check deadlines?',
        'How to apply?'
      ];

  function getReply(question) {
    const q = question.toLowerCase();
    const hindi = language === 'Hindi' || /[\u0900-\u097F]/.test(q);

    if (/document|certificate|marksheet|दस्तावेज|प्रमाणपत्र|documents/.test(q)) {
      return hindi
        ? 'आमतौर पर मार्कशीट, पहचान पत्र, आय प्रमाणपत्र और एडमिशन प्रूफ की जरूरत होती है। सही सूची के लिए स्कॉलरशिप की आधिकारिक वेबसाइट देखें। Document Readiness Checker का उपयोग करें।'
        : 'Common documents include marksheets, identity proof, income certificate and admission proof. Check the official scholarship requirements and use our Document Readiness Checker.';
    }

    if (/deadline|last date|अंतिम|तारीख/.test(q)) {
      return hindi
        ? 'Smart Deadline Tracker में अंतिम तारीख देख सकते हैं। अभी उसमें डेमो डेटा है, इसलिए वास्तविक तारीख आधिकारिक वेबसाइट से जांचें।'
        : 'Use the Smart Deadline Tracker. It currently contains demo data, so verify actual deadlines on the official scholarship website.';
    }

    if (/eligib|योग्यता|पात्रता|eligible/.test(q)) {
      return hindi
        ? 'स्कॉलरशिप की पात्रता शिक्षा स्तर, अंक, पारिवारिक आय और अन्य नियमों पर निर्भर करती है। अपनी प्रोफाइल पूरी करें और आधिकारिक पात्रता नियम देखें।'
        : 'Eligibility depends on education level, academic marks, family income and other scholarship-specific criteria. Complete your profile and verify the official requirements.';
    }

    if (/apply|application|आवेदन/.test(q)) {
      return hindi
        ? 'पहले स्कॉलरशिप चुनें, पात्रता जांचें, जरूरी दस्तावेज तैयार करें और आधिकारिक वेबसाइट पर आवेदन करें।'
        : 'Choose a scholarship, verify eligibility, prepare the required documents and apply through its official website.';
    }

    if (/scholarship|स्कॉलरशिप|छात्रवृत्ति/.test(q)) {
      return hindi
        ? 'Smart Scholarship Matching सेक्शन में जाकर अपने शिक्षा स्तर के अनुसार स्कॉलरशिप खोजें। अभी उपलब्ध सूची डेमो डेटा पर आधारित है।'
        : 'Open Smart Scholarship Matching to explore scholarships based on your education level. The current list uses demo data.';
    }

    if (/hello|^hi$|hey|नमस्ते/.test(q)) {
      return hindi
        ? 'नमस्ते! मैं आपका ScholarAI Assistant हूं। मैं स्कॉलरशिप से जुड़े सवालों में आपकी मदद कर सकता हूं।'
        : 'Hello! Welcome to ScholarAI. Ask me about scholarships, eligibility, documents or deadlines.';
    }

    return hindi
      ? 'माफ कीजिए, मुझे इस सवाल का जवाब नहीं पता। कृपया स्कॉलरशिप, पात्रता, दस्तावेज या अंतिम तारीख से जुड़ा सवाल पूछें।'
      : 'I do not have an answer to that question yet. Please ask about scholarships, eligibility, documents or deadlines.';
  }

  function sendMessage(question) {
    const text = question.trim();
    if (!text) return;

    setMessages(prev => [
      ...prev,
      { role: 'user', text },
      { role: 'bot', text: getReply(text) }
    ]);

    setInput('');
  }

  function changeLanguage(value) {
    setLanguage(value);
    setMessages([
      {
        role: 'bot',
        text: value === 'Hindi'
          ? 'नमस्ते! मैं आपका ScholarAI Assistant हूं। मैं आपकी क्या मदद कर सकता हूं?'
          : 'Hello! I am your ScholarAI Assistant. How can I help you?'
      }
    ]);
  }

  return (
    <div className="cb-page">
      <div className="cb-container">

        <button
          className="cb-back"
          onClick={() => navigate('/dashboard')}
        >
          ← Back to Dashboard
        </button>

        <h1>Multilingual AI Chatbot</h1>
        <p>Your personal scholarship assistance tool.</p>

        <div className="cb-notice">
          Demo mode: Rule-based assistant.
          No live AI service is connected.
        </div>

        <div className="cb-language">
          <label>Select Language:</label>

          <select
            value={language}
            onChange={e => changeLanguage(e.target.value)}
          >
            <option value="English">English</option>
            <option value="Hindi">हिंदी</option>
          </select>
        </div>

        <div className="cb-chat">

          <div className="cb-header">
            🤖 ScholarAI Assistant
            <span>Demo Assistant</span>
          </div>

          <div className="cb-messages" role="log" aria-live="polite">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`cb-message ${message.role}`}
              >
                <strong>
                  {message.role === 'bot' ? '🤖 ScholarAI' : 'You'}
                </strong>
                <p>{message.text}</p>
              </div>
            ))}

            <div ref={bottomRef} />
          </div>

          <div className="cb-questions">
            {questions.map(question => (
              <button
                key={question}
                onClick={() => sendMessage(question)}
              >
                {question}
              </button>
            ))}
          </div>

          <form
            className="cb-input"
            onSubmit={e => {
              e.preventDefault();
              sendMessage(input);
            }}
          >
            <input
              aria-label="Scholarship question"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={
                language === 'Hindi'
                  ? 'अपना सवाल लिखें...'
                  : 'Type your question...'
              }
            />

            <button type="submit">Send ➤</button>
          </form>

        </div>

        <button
          className="cb-reset"
          onClick={() => changeLanguage(language)}
        >
          Clear Chat
        </button>

      </div>
    </div>
  );
}
