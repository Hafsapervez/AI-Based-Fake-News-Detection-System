 import React, { useState, useEffect } from 'react';
 import axios from 'axios';
 import { Routes, Route } from 'react-router-dom';
 import {
   BarChart, Bar, XAxis, YAxis, Tooltip,
   ResponsiveContainer, Legend
 } from 'recharts';
 import './App.css';
 import NewsAlerts from './components/NewsAlerts';
 import Navbar from './components/Navbar/Navbar';
 import HoverContent from './components/HoverContent';
 import hiRobot from './robots/robot_hi.png';
 import thinkingRobot from './robots/robot_thinking.png';
 import nodRobot from './robots/robot_result.png';
 import Feedback from './components/Feedback';
 import { } from './api';



 function App() {
   const [isLoggedIn, setIsLoggedIn] = useState(false);
   const [activeSection, setActiveSection] = useState('');
   const [username, setUsername] = useState('');
   const [password, setPassword] = useState('');
   const [newsText, setNewsText] = useState('');
   const [result, setResult] = useState('');
   const [loading, setLoading] = useState(false);
   const [isListening, setIsListening] = useState(false);
  

   useEffect(() => {
     const storedLogin = localStorage.getItem('isLoggedIn');
     if (storedLogin === 'true') {
       setIsLoggedIn(true);
     }
   }, []);

   const handleLogin = () => {
     if (username && password) {
       setIsLoggedIn(true);
       localStorage.setItem('isLoggedIn', 'true');
     } else {
       alert('Please enter credentials.');
     }
   };

   const handleLogout = () => {
     setIsLoggedIn(false);
     setUsername('');
     setPassword('');
     localStorage.removeItem('isLoggedIn');
   };
  const handleSubmit = async () => {
  if (!newsText.trim()) {
    alert('Please enter news text');
    return;
  }

  setLoading(true);
  setResult('');
  try {
    const response = await axios.post(
      'https://fff3862fef01.ngrok-free.app/factcheck',
      { claim: newsText },
      { headers: { 'Content-Type': 'application/json' } }
    );

   const data = response.data;
   
   const formattedResult = `
      <b>1. Verdict:</b> ${data.verdict}
      <b>2. Summary:</b> ${data.summary}
      <b>3. Confidence:</b> ${data.confidence}
     <b>4. Sources:</b> ${data.sources} 

    `;
    setResult(formattedResult);
  } catch (error) {
    console.error('API call failed:', error);
    setResult('❌ Unable to check the news. Please try again later.');
  } finally {
    setLoading(false);
  }
};
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;
if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.lang = 'en-US';
}
const handleVoiceInput = () => {
  if (!recognition) {
    alert("Speech recognition is not supported in your browser.");
    return;
  }
  
  if (isListening) {
    recognition.stop();
    setIsListening(false);
    return;
  }

  recognition.start();
  setIsListening(true);

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    setNewsText((prevText) => `${prevText} ${transcript}`);
  };

  recognition.onerror = (event) => {
    console.error('Speech recognition error:', event.error);
    if (event.error !== 'no-speech') {
      alert('Speech recognition failed. Please try again.');
    }
    setIsListening(false);
  };

  recognition.onend = () => {
    setIsListening(false);
  };
};


 //  const speakResult = (text) => {
  //   const utterance = new SpeechSynthesisUtterance(text);
  //   speechSynthesis.speak(utterance);
 //  };

   const fakeNewsData = [
     { category: 'Politics', count: 18 },
     { category: 'Health', count: 12 },
     { category: 'Tech', count: 9 },
     { category: 'Sports', count: 7 },
     { category: 'Education', count: 5 },
   ];

   const disasterData = [
     { disaster: 'Earthquake', count: 10 },
     { disaster: 'Flood', count: 7 },
     { disaster: 'Terrorism', count: 6 },
     { disaster: 'Storms', count: 5 },
     { disaster: 'Toxic Gases', count: 4 },
   ];

   // 🔒 Login Screen
   if (!isLoggedIn) {
     return (
       <div className="login-container">
         <h2>"Decode Reality"</h2>
         <input
           type="text"
           placeholder="Username"
           value={username}
           onChange={(e) => setUsername(e.target.value)}
         />
         <input
           type="password"
           placeholder="Password"
           value={password}
           onChange={(e) => setPassword(e.target.value)}
         />
         <button onClick={handleLogin}>Access</button>
       </div>
     );
   }

   // ✅ Main App Content
   return (
     <div className="App">
       <Navbar onLogout={handleLogout} setActiveSection={setActiveSection} />
       <HoverContent activeSection={activeSection} />

       <Routes>
         <Route path="/HoverContent" element={<HoverContent />} />
         <Route path="/HoverContent" element={<HoverContent />} />
       </Routes>
       

       {/* 🤖 Robot Display */}
       <div className="robot-section">
         <div className="robot-image-container">
          {result && (
  <div
    className="thought-bubble"
    dangerouslySetInnerHTML={{ __html: loading ? 'Analyzing...' : result }}
  ></div>
)}
           <img
             src={loading ? thinkingRobot : result ? nodRobot : hiRobot}
             alt="Robot"
            className={`robot-image ${loading ? 'thinking' : result ? 'nod' : 'hi'}`}
           />
          
         </div>
       </div>

       {/* 📝 Input Area */}
      <div className="input-wrapper">
  <div className="input-container">
    <textarea
      className="news-input"
      placeholder="Enter news text to verify if it's fake... or use the mic"
      value={newsText}
      onChange={(e) => setNewsText(e.target.value)}
    ></textarea>
    
   <button
      className="mic-button"
      onClick={handleVoiceInput}
      title="Search by voice"
    >
      ၊၊||၊၊
    </button>
   
   
  </div>


  <button className="check-button" onClick={handleSubmit} disabled={loading}>
    {loading ? 'Checking...' : 'Check News'}
  </button>
</div>

      
      
{result && (
  <>
  
    <Feedback result={result} />
  </>
)}



       {/* 📊 Graphs */}
       <div className="graphs-container">
         <div className="graph-section">
           <h3 className="graph-title">Fake News by Category</h3>
           <ResponsiveContainer width="100%" height={250}>
             <BarChart data={fakeNewsData}>
               <XAxis dataKey="category" stroke="#ccc" />
               <YAxis stroke="#ccc" />
               <Tooltip />
               <Legend />
               <Bar dataKey="count" fill="#7e5878" barSize={25} />
             </BarChart>
           </ResponsiveContainer>
         </div>

         <div className="graph-section">
           <h3 className="graph-title">Natural Disaster Mentions</h3>
           <ResponsiveContainer width="100%" height={250}>
             <BarChart data={disasterData}>
               <XAxis dataKey="disaster" stroke="#ccc" />
               <YAxis stroke="#ccc" />
               <Tooltip />
               <Legend />
               <Bar dataKey="count" fill="#7e5878" barSize={25} />
             </BarChart>
           </ResponsiveContainer>
         </div>
         <NewsAlerts />
       </div>

       {/* 📢 Footer */}
       <footer className="footer">
         <div className="footer-content">
           <div className="footer-section">
             <h4>Trusted News Sources</h4>
             <div className="news-sources">
               <a href="https://www.bbc.com" target="_blank" rel="noopener noreferrer">BBC</a>
               <a href="https://edition.cnn.com" target="_blank" rel="noopener noreferrer">CNN</a>
               <a href="https://www.nytimes.com" target="_blank" rel="noopener noreferrer">New York Times</a>
               <a href="https://www.reuters.com" target="_blank" rel="noopener noreferrer">Reuters</a>
             </div>
           </div>

           <div className="footer-section">
             <h4>Contact Us</h4>
             <p>Email: support@fakenewsdetect.com</p>
             <p>Phone: +123 456 7890</p>
           </div>

           <div className="footer-section">
             <h4>Follow Us</h4>
             <div className="social-icons">
               <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter"></i></a>
               <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook"></i></a>
               <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin"></i></a>
             </div>
           </div>

           <div className="footer-guidance">
             <p>
   <strong className="strong">Guidance on Fake News Detection:</strong> </p>
   <p> Fake news detection systems use Artificial Intelligence (AI) and Machine Learning (ML) algorithms to analyze text for patterns, language inconsistencies, sentiment, and factual accuracy. These systems are trained on large datasets of verified true and false news articles to help them make informed predictions. While they offer quick and automated analysis, it is important to understand that no system is 100% accurate. Users are encouraged to critically evaluate the results, verify information with multiple reputable sources, and be cautious when sharing unverified content. Responsible usage of such tools helps in building a more informed and resilient digital society.
 </p>

           </div>
         </div>

         <div className="footer-bottom">
           <p>&copy; {new Date().getFullYear()} Fake News Detection. All rights reserved.</p>
         </div>
       </footer>
     </div>
   );
 }

 export default App;
