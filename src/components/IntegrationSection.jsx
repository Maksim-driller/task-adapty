import './IntegrationSection.css';
import { useState } from 'react';

const IntegrationSection = () => {
  const [activeTab, setActiveTab] = useState('swift');

  const codeExamples = {
    swift: `// Your app's code
import Adapty

do {
  try await Adapty.activate("PUBLIC_SDK_KEY")

  // Make a purchase, Adapty handles the rest
  let purchaseResult = try await Adapty.makePurchase(product)
  // successful purchase
} catch {
  // handle the error
}`,
    kotlin: `// Your app's code
import com.adapty.Adapty

Adapty.activate("PUBLIC_SDK_KEY")

// Make a purchase
Adapty.makePurchase(product) { result ->
  when (result) {
    is Success -> // handle success
    is Error -> // handle error
  }
}`,
    react: `// Your app's code
import Adapty from 'react-native-adapty';

await Adapty.activate('PUBLIC_SDK_KEY');

// Make a purchase
const result = await Adapty.makePurchase(product);`,
    flutter: `// Your app's code
import 'package:adapty_flutter/adapty_flutter.dart';

await Adapty().activate('PUBLIC_SDK_KEY');

// Make a purchase
final result = await Adapty().makePurchase(product);`,
    unity: `// Your app's code
using AdaptySDK;

Adapty.Activate("PUBLIC_SDK_KEY");

// Make a purchase
Adapty.MakePurchase(product, (result) => {
  // handle result
});`
  };

  return (
    <section className="integration-section">
      <div className="integration-container">
        <div className="integration-left">
          <h2 className="integration-title">
            {'Интегрируйте покупки в приложении с помощью нескольких строк кода'}
          </h2>
          <p className="integration-description">
            {'Интегрируйте IAP за несколько часов без серверного кодирования с помощью простого и удобного SDK. А дальше, Adapty будет управлять работой и состоянием каждой вашей подписки – от активации, до возврата.'}
          </p>
          <a href="#" className="integration-link">{'Быстрая интеграция →'}</a>

          <div className="testimonial">
            <div className="testimonial-logo">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="10"/>
              </svg>
              <span style={{color: '#FF6B9D'}}>Smitten</span>
            </div>
            <p className="testimonial-text">
              {'«С SDK Adapty, добавить покупки в приложение оказалось проще простого. С помощью всего нескольких строк кода я смог без проблем добавить подписки как для iOS, так и для Android.»'}
            </p>
            <div className="testimonial-author">
              <div className="author-avatar"></div>
              <div className="author-info">
                <div className="author-name">{'Магнус Олафссон'}</div>
                <div className="author-role">{'Главный технический директор в Smitten'}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="integration-right">
          <div className="code-tabs">
            <button
              className={`code-tab ${activeTab === 'swift' ? 'active' : ''}`}
              onClick={() => setActiveTab('swift')}
            >
              Swift
            </button>
            <button
              className={`code-tab ${activeTab === 'kotlin' ? 'active' : ''}`}
              onClick={() => setActiveTab('kotlin')}
            >
              Kotlin
            </button>
            <button
              className={`code-tab ${activeTab === 'react' ? 'active' : ''}`}
              onClick={() => setActiveTab('react')}
            >
              React Native
            </button>
            <button
              className={`code-tab ${activeTab === 'flutter' ? 'active' : ''}`}
              onClick={() => setActiveTab('flutter')}
            >
              Flutter
            </button>
            <button
              className={`code-tab ${activeTab === 'unity' ? 'active' : ''}`}
              onClick={() => setActiveTab('unity')}
            >
              Unity
            </button>
          </div>

          <div className="code-block">
            <pre className="code-content">
              <code>{codeExamples[activeTab]}</code>
            </pre>
          </div>

          <div className="github-badge">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            <span>100% Open Source</span>
            <a href="#" className="github-link">Go to GitHub →</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntegrationSection;
