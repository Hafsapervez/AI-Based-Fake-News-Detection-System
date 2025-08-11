import React from 'react';
import './HoverContent.css';

const HoverContent = ({ activeSection }) => {
  if (!activeSection) return null;

  return (
    <div className="hover-content-area">
      {activeSection === 'about' && (
        <div className="hover-panel">
           <h1>About Falsify Free</h1>
      <p>
        Falsify Free is a cutting-edge web application designed to detect fake news using artificial intelligence. In an age where misinformation spreads rapidly, our mission is to provide users with a trustworthy tool that helps differentiate truth from fiction.
      </p>
      <p>
        Our AI model is trained on a large dataset of real and fake news articles to accurately analyze news content submitted by users. Whether it's political misinformation, health-related rumors, or social media hoaxes, Falsify Free is here to help.
      </p>
    
        </div>
      )}

      {activeSection === 'services' && (
        <div className="hover-panel">
           <h1>Our Services</h1>
      <ul>
        <li>
          <li>
  <strong>Credibility Insights:</strong> Receive an explanation and reliability score based on linguistic features, source trustworthiness, and fact-check databases.
</li>
<li>
  <strong>Voice Feedback:</strong> Get spoken feedback of the AI’s verdict to enhance accessibility for visually impaired users.
</li>
<li>
  <strong>Multilingual Detection:</strong> Detect fake news not only in English but also in other supported languages like Urdu and Hindko.
</li>
<li>
  <strong>Educate & Prevent:</strong> Access tutorials and tips to help users recognize misinformation patterns and become better digital citizens.
</li>
<li>
  <strong>User Contribution:</strong> Allow users to report suspicious news and improve the model’s performance through community feedback.
</li>

        </li>
      </ul>
     
        </div>
      )}
    </div>
  );
};

export default HoverContent;

