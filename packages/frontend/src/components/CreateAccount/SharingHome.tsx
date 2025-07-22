import React from 'react';
import { useTranslation } from 'react-i18next';
import { NewAccountData } from './OnboadingFlow';

interface SharingHomeProps {
  onNext: () => void;
  onBack: () => void;
  data:NewAccountData;
  setData:React.Dispatch<React.SetStateAction<NewAccountData>>;
  
}

const SharingHome: React.FC<SharingHomeProps> = ({ onNext, onBack, data }) => {
  const handleShareWhatsApp = (): void => {
    // Simulate WhatsApp sharing
    alert('📱 Opening WhatsApp...\n\n"Hi! I\'m sharing my Tel Aviv Shabbat plans with you. You can see when I\'m planning to be home: https://yachad.app/share/xyz789"');
  };

  const handleCopyLink = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText('https://yachad.app/share/xyz789');
      alert('📋 Link copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy link:', err);
      alert('Failed to copy link. Please try again.');
    }
  };

  const handleContinue = (): void => {
    onNext();
  };

  const handleSkip = (): void => {
    onNext();
  };

  return (
    <div className="min-h-screen bg-gray-50 relative">
      {/* Screen Indicator */}
      <div className="absolute top-5 right-5 bg-black bg-opacity-10 px-2 py-1 rounded-xl text-xs text-gray-600">
        Step 5/6
      </div>

      {/* Header */}
      <div className="bg-white px-5 py-4 border-b border-gray-200 flex items-center sticky top-0 z-10">
        <button 
          onClick={onBack}
          className="text-lg text-blue-500 mr-4 hover:text-blue-700"
        >
          ←
        </button>
        <h1 className="text-lg font-semibold text-gray-800">Share with Friends</h1>
      </div>

      {/* Content */}
      <div className="px-5 py-5 max-w-md mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Start coordinating!
          </h2>
          <p className="text-sm text-gray-600">
            Share your Tel Aviv plans with friends and family
          </p>
        </div>

        {/* Share Container */}
        <div className="bg-white rounded-xl p-5 mb-5 shadow-lg">
          <div className="text-center mb-5">
            <div className="text-5xl mb-3">🔗</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Share your home location
            </h3>
            <p className="text-sm text-gray-600">
              Let friends know when you're planning to be in Tel Aviv
            </p>
          </div>

          {/* Location Preview */}
          <div className="bg-gray-50 p-3 rounded-lg mb-4">
            <div className="text-xs text-gray-600 mb-2">You'll be sharing:</div>
            <div className="text-sm font-semibold text-gray-800 mb-1">
              🏠 {data.homeLocation.name}
            </div>
            <div className="text-xs text-gray-600">
              {data.homeLocation.address}
            </div>
          </div>

          {/* Share Buttons */}
          <button
            onClick={handleShareWhatsApp}
            className="w-full bg-green-500 text-white py-3.5 rounded-lg text-sm font-semibold hover:bg-green-600 mb-2"
          >
            📱 Share via WhatsApp
          </button>
          
          <button
            onClick={handleCopyLink}
            className="w-full bg-white text-blue-500 border-2 border-blue-500 py-3.5 rounded-lg text-sm font-semibold hover:bg-blue-50"
          >
            📋 Copy Share Link
          </button>
        </div>

        {/* Tip Box */}
        <div className="bg-gray-50 border-l-4 border-blue-500 p-3 rounded-r-lg mb-5">
          <div className="text-xs text-gray-600">
            💡 People with this link will see when you're planning to be home in Tel Aviv
          </div>
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={handleContinue}
          className="w-full bg-blue-500 text-white py-4 rounded-lg text-base font-semibold hover:bg-blue-600 mb-3"
        >
          Continue
        </button>
        
        <button
          onClick={handleSkip}
          className="w-full bg-white text-blue-500 border-2 border-blue-500 py-3.5 rounded-lg text-sm font-semibold hover:bg-blue-50"
        >
          Skip for now
        </button>
      </div>

      {/* Progress Indicator */}
      <div className="absolute top-5 left-1/2 transform -translate-x-1/2 flex gap-2">
        <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-gray-300"></div>
      </div>
      {/* Screen Indicator */}
      <div className="absolute top-2.5 right-5 bg-black bg-opacity-10 px-2 py-1 rounded-xl text-xs text-gray-600">
        Step 5/6
      </div>
    </div>
  );
};

export default SharingHome;