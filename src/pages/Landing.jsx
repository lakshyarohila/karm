import { useState, useEffect } from 'react';
import BackgroundMusic from '../components/BackgroundMusic';
import { Link } from 'react-router-dom';
// Mock Typewriter component for demonstration
const Typewriter = ({ options }) => {
  const [currentStringIndex, setCurrentStringIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const { strings, delay = 100, deleteSpeed = 70 } = options;
    const currentString = strings[currentStringIndex];
    
    const timeout = setTimeout(() => {
      if (isDeleting) {
        setCurrentText(currentString.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentStringIndex((currentStringIndex + 1) % strings.length);
        }
      } else {
        setCurrentText(currentString.substring(0, currentText.length + 1));
        if (currentText === currentString) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      }
    }, isDeleting ? deleteSpeed : delay);

    return () => clearTimeout(timeout);
  }, [currentText, currentStringIndex, isDeleting, options]);

  return <span>{currentText}<span className="animate-pulse">|</span></span>;
};

// Mock BackgroundMusic component


export default function Landing() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 500);
    return () => clearTimeout(timer);
  }, []);


  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-12 relative overflow-hidden ">
      
      {/* Blood Dropping Animation */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-blood-drop opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          >
            <div className="w-2 h-6 bg-gradient-to-b from-red-600 to-red-800 rounded-full shadow-lg"></div>
          </div>
        ))}
      </div>

      {/* Dark Overlay for Better Text Visibility */}
      <div className="absolute inset-0 bg-black/10 z-0"></div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-6xl">
        
        {/* Background Music Component */}
        <BackgroundMusic src="/audio/bg-music.mp3" />

        {/* Hero Section with Typewriter Effect */}
        <div className="text-4xl md:text-6xl lg:text-7xl font-bold text-red-700 drop-shadow-2xl mb-8">
          <Typewriter
            options={{
              strings: ['सबको अपने कर्मों की सज़ा मिलेगी', 'यम का न्याय अटल है', 'पाप का फल भोगना ही पड़ता है'],
              autoStart: true,
              loop: true,
              delay: 100,
              deleteSpeed: 70,
              cursor: '|',
            }}
          />
        </div>

        {/* Main Description */}
        <div className="mt-8 max-w-4xl mx-auto space-y-6">
          <p className={`text-lg md:text-xl lg:text-2xl leading-relaxed text-amber-900 font-semibold transition-all duration-1000 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            गरुड़ पुराण हमें यह सिखाता है कि हर पाप का परिणाम होता है।
            जो जैसा कर्म करता है, उसे वैसा ही फल भोगना पड़ता है।
            यह स्मरण हमें धर्म के मार्ग पर चलने के लिए प्रेरित करता है।
          </p>

          <p className={`text-base md:text-lg text-amber-800 transition-all duration-1000 delay-300 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            महर्षि वेदव्यास जी द्वारा रचित गरुड़ पुराण में वर्णित नरक के 28 विभाग और उनकी यातनाएं 
            हमें जीवन में सत्कर्म करने की प्रेरणा देती हैं। प्रत्येक पाप के लिए निर्धारित दंड 
            हमें बताता है कि इस जीवन में किए गए कर्मों का हिसाब मृत्यु के बाद देना पड़ता है।
          </p>
        </div>

        {/* Additional Wisdom Lines with staggered animation */}
        <div className="mt-12 max-w-5xl mx-auto space-y-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <p className={`text-base md:text-lg text-amber-800 italic border-l-4 border-red-600 pl-4 transition-all duration-1000 delay-500 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                "यम का न्याय अटल है - न कोई बच सकता है, न कोई छुप सकता है"
              </p>
              
              <p className={`text-base md:text-lg text-amber-800 border-l-4 border-yellow-600 pl-4 transition-all duration-1000 delay-700 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                "चित्रगुप्त का लेखा-जोखा सबसे सटीक है - हर सांस, हर विचार, हर कर्म का हिसाब है"
              </p>
            </div>
            
            <div className="space-y-4">
              <p className={`text-base md:text-lg text-amber-800 border-l-4 border-red-600 pl-4 transition-all duration-1000 delay-900 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                "तमिस्र, अंधतमिस्र, रौरव - ये नरक के नाम सुनकर ही रोंगटे खड़े हो जाते हैं"
              </p>
              
              <p className={`text-base md:text-lg text-amber-800 border-l-4 border-yellow-600 pl-4 transition-all duration-1000 delay-1000 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                "सत्य बोलने वाला, दान देने वाला और माता-पिता की सेवा करने वाला स्वर्ग जाता है"
              </p>
            </div>
          </div>

          <div className={`mt-8 p-6 bg-amber-100 rounded-lg border-2 border-yellow-400 shadow-lg transition-all duration-1000 delay-1200 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-base md:text-lg text-amber-900">
              नरक के 28 विभागों में प्रत्येक पापी को उसके कुकर्मों के अनुसार यातना दी जाती है।
              झूठ बोलने वाले की जीभ काटी जाती है, चोरी करने वाले के हाथ काटे जाते हैं,
              और पराई स्त्री पर बुरी नजर डालने वाले की आंखें फोड़ दी जाती हैं।
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className={`text-center p-4 bg-red-50 rounded-lg border border-red-200 shadow-md transition-all duration-1000 delay-1400 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <p className="text-sm md:text-base text-amber-800 font-semibold">
                ⚠️ जीवन में पाप से बचें
              </p>
            </div>
            <div className={`text-center p-4 bg-yellow-50 rounded-lg border border-yellow-200 shadow-md transition-all duration-1000 delay-1600 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <p className="text-sm md:text-base text-amber-800 font-semibold">
                🙏 धर्म का पालन करें
              </p>
            </div>
            <div className={`text-center p-4 bg-green-50 rounded-lg border border-green-200 shadow-md transition-all duration-1000 delay-1800 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <p className="text-sm md:text-base text-amber-800 font-semibold">
                🕉️ मोक्ष की प्राप्ति करें
              </p>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className={`mt-16 max-w-4xl mx-auto transition-all duration-1000 delay-2000 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="relative">
            <img
              src="./images/hero.png"
              alt="Garud Puran Hell Illustration"
              className="rounded-2xl border-4 border-yellow-500 shadow-2xl w-full object-cover hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl"></div>
          </div>
          <p className="mt-4 text-sm text-amber-900 italic">
            यमलोक का चित्रण - जहाँ सभी आत्माओं का न्याय होता है
          </p>
        </div>

        {/* Additional Content Section */}
        <div className={`mt-16 max-w-4xl mx-auto transition-all duration-1000 delay-2200 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-2xl md:text-3xl font-bold text-red-700 mb-8">
            नरक की यातनाओं का विस्तृत वर्णन
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="space-y-4">
              <p className="text-base md:text-lg text-amber-900 leading-relaxed">
                गरुड़ पुराण में वर्णित 28 नरकों में से कुछ मुख्य हैं - तामिस्र (अंधकार), 
                रौरव (भयानक चीखें), महारौरव (और भी भयानक यातना), कुंभीपाक (तेल में उबालना), 
                और कालसूत्र (काले धागों से बांधकर यातना देना)।
              </p>
              
              <p className="text-base md:text-lg text-amber-900 leading-relaxed">
                प्रत्येक नरक में विशिष्ट प्रकार के पापियों को उनके कर्मों के अनुसार दंड दिया जाता है।
                यह दंड उतना ही कष्टकारी होता है जितना उन्होंने दूसरों को कष्ट दिया था।
              </p>
            </div>
            
            <div className="flex justify-center">
              <div className="w-full max-w-sm">
                <img
                  src="./images/hero2.png"
                  alt="Yama's Court of Justice"
                  className="rounded-xl border-2 border-yellow-500 shadow-lg w-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <p className="mt-2 text-xs text-amber-700 text-center italic">
                  यमराज का न्यायालय - जहाँ सभी कर्मों का हिसाब होता है
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Call To Action */}
        <div className={`mt-16 space-y-6 transition-all duration-1000 delay-2500 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <button
           
            className="inline-block px-10 py-4 text-xl font-bold text-white bg-gradient-to-r from-red-700 to-red-800 border-2 border-yellow-500 rounded-full hover:scale-110 hover:shadow-2xl transition-all duration-300 shadow-lg"
          >
            <Link to={'/punishments'}>📜 सभी 28 नरकों के दंड देखें</Link>
          </button>
          
          
        </div>

        {/* Extended Footer Quotes */}
        <div className="mt-16 space-y-6 max-w-4xl mx-auto">
          <div className={`p-6 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl border border-yellow-300 shadow-lg transition-all duration-1000 delay-3000 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-base md:text-lg text-amber-900 italic text-center leading-relaxed">
              "कर्म ही पूजा है, कर्म ही तप है। बुरे कर्म से बचकर अच्छे कर्म करने वाला ही स्वर्ग का अधिकारी होता है।"
            </p>
          </div>
          
          <div className={`grid md:grid-cols-2 gap-6 transition-all duration-1000 delay-3200 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="text-center p-4 bg-red-50 rounded-lg shadow-md">
              <p className="text-sm text-amber-800">
                "जो मनुष्य जीवन में धर्म का त्याग करता है, वह मृत्यु के बाद घोर यातना भोगता है।"
              </p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg shadow-md">
              <p className="text-sm text-amber-800">
                "सत्य, दया, दान और तप - ये चार गुण मनुष्य को स्वर्ग दिलाते हैं।"
              </p>
            </div>
          </div>

          {/* Additional Spiritual Content */}
          <div className={`mt-12 p-8 bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl border-2 border-red-200 shadow-xl transition-all duration-1000 delay-3400 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h3 className="text-xl md:text-2xl font-bold text-red-800 mb-6 text-center">
              मृत्यु के बाद की यात्रा
            </h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl mb-3">⚰️</div>
                <h4 className="font-semibold text-amber-900 mb-2">मृत्यु</h4>
                <p className="text-sm text-amber-800">
                  प्राण निकलने के साथ ही यमदूतों का आगमन होता है
                </p>
              </div>
              
              <div className="text-center">
                <div className="text-4xl mb-3">⚖️</div>
                <h4 className="font-semibold text-amber-900 mb-2">न्याय</h4>
                <p className="text-sm text-amber-800">
                  चित्रगुप्त के द्वारा सभी कर्मों का हिसाब-किताब
                </p>
              </div>
              
              <div className="text-center">
                <div className="text-4xl mb-3">🔥</div>
                <h4 className="font-semibold text-amber-900 mb-2">दंड</h4>
                <p className="text-sm text-amber-800">
                  कर्मानुसार स्वर्ग या नरक में स्थान की प्राप्ति
                </p>
              </div>
            </div>
          </div>

          {/* Final Warning Section */}
          <div className={`mt-8 p-6 bg-red-900 text-white rounded-xl shadow-2xl transition-all duration-1000 delay-3600 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="text-center">
              <h3 className="text-xl font-bold mb-4">⚠️ अंतिम चेतावनी ⚠️</h3>
              <p className="text-base leading-relaxed">
                हे मनुष्य! यह जीवन अस्थायी है। मृत्यु निश्चित है और कर्मों का फल अवश्यंभावी।
                अभी भी समय है - बुरे कर्मों से बचो, अच्छे कर्म करो, और मोक्ष की राह पर चलो।
                नहीं तो याद रखो - <strong>"सबको अपने कर्मों की सजा मिलेगी!"</strong>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes blood-drop {
          0% {
            transform: translateY(-10px);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(100vh);
            opacity: 0;
          }
        }
        
        .animate-blood-drop {
          animation: blood-drop linear infinite;
        }
      `}</style>
    </main>
  );
}