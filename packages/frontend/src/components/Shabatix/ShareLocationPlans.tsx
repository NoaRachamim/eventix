import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
type Location = {
  id: string;
  type: 'home' | 'parents' | 'inlaws' | 'other';
  name: string;
  address: string;
  icon: string;
  iconBg: string;
  iconColor: string;
};
const locationsStep4: Location[] = [
  {
    id: 'myhome',
    type: 'home',
    name: 'My Home (Tel Aviv)',
    address: 'רוטשילד 45, תל אביב',
    icon: ':house:',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-700',
  },
  {
    id: 'myparents',
    type: 'parents',
    name: 'Parents (Tel Aviv)',
    address: 'דיזנגוף 123, תל אביב',
    icon: ':man-woman-girl-boy:',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-700',
  },
  {
    id: 'createNew',
    type: 'other',
    name: 'Create New Location',
    address: 'Add "Tel Aviv" as a new place',
    icon: ':heavy_plus_sign:',
    iconBg: 'bg-gray-200',
    iconColor: 'text-gray-600',
  },
];
const LocationItem = ({
  location,
  selected,
  onClick,
}: {
  location: Location;
  selected: boolean;
  onClick: () => void;
}) => (
  <div
    onClick={onClick}
    className={`flex items-center p-4 border-b last:border-b-0 cursor-pointer ${
      selected ? 'bg-blue-50 border-l-4 border-blue-600' : 'hover:bg-gray-100'
    }`}
  >
    <div
      className={`w-11 h-11 rounded-lg flex items-center justify-center mr-3 text-xl ${location.iconBg} ${location.iconColor}`}
    >
      {location.icon}
    </div>
    <div className="flex-1">
      <div className="font-medium text-gray-800">{location.name}</div>
      <div className="text-sm text-gray-600">{location.address}</div>
    </div>
    <div
      className={`w-5 h-5 rounded-full border-2 ${
        selected ? 'border-blue-600 bg-blue-600 relative' : 'border-gray-300 bg-white'
      }`}
    >
      {selected && (
        <div className="w-2 h-2 bg-white rounded-full absolute top-1 left-1"></div>
      )}
    </div>
  </div>
);
const ShareLocationPlans: React.FC = () => {
  const [step, setStep] = useState(2);
  const [linkedLocation, setLinkedLocation] = useState<string>('myhome');
  const [shareBack, setShareBack] = useState<boolean>(true);
  const navigate = useNavigate();
  const next = () => setStep(s => Math.min(4, s + 1));
  const back = () => setStep(s => Math.max(2, s - 1));
  const headerTitle = [
    'Invitation Received',
    'Connect Locations',
    'Connection Complete!',
  ][step - 2];
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col w-full">
      {/* Header */}
      <header className="bg-white px-5 py-4 border-b sticky top-0 z-10">
        <div className="flex items-center">
          {step > 2 ? (
            <button onClick={back} className="text-blue-600 text-2xl font-bold mr-5">←</button>
          ) : <div className="w-8 mr-5" />}
          <h1 className="text-lg font-semibold text-gray-800 flex-1">{headerTitle}</h1>
        </div>
      </header>
      {/* Step Indicator */}
      <div className="text-xs text-gray-500 text-center mt-2 mb-4 w-full">
        Step {step - 1}/3 – Friend’s View
      </div>
      {/* Main Content */}
      <main className="flex-grow px-5 w-full overflow-auto space-y-6">
        {/* Step 2 - Invitation received */}
        {step === 2 && (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="text-center p-8 space-y-4">
              <div className="text-6xl">:handshake:</div>
              <div className="text-xl font-semibold">The Cohens want to share with you!</div>
              <div className="text-gray-600">Location: בנימיני 2, תל אביב</div>
            </div>
            <button
              onClick={next}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold"
            >
              Connect to My Locations
            </button>
          </div>
        )}
        {/* Step 3 - Match with your location */}
        {step === 3 && (
          <div className="bg-white rounded-xl shadow-md overflow-hidden space-y-4">
            <div className="border-b px-5 py-4">
              <div className="text-lg font-semibold">Which of your locations matches theirs?</div>
            </div>
            <div className="bg-gray-100 rounded-lg p-4">
              <div className="flex items-center justify-center gap-3">
                <div className="flex-1 bg-white border p-3 text-center">
                  <div className="text-xs text-gray-600">The Cohens</div>
                  <div className="text-sm font-medium">בנימיני 2, תל אביב</div>
                </div>
                <div className="text-blue-600 text-2xl">:link:</div>
                <div className="flex-1 bg-blue-50 border-blue-600 border p-3 text-center">
                  <div className="text-xs text-gray-600">Your Location</div>
                  <div className="text-sm font-medium">Choose below ↓</div>
                </div>
              </div>
            </div>
            {locationsStep4.map(loc => (
              <LocationItem
                key={loc.id}
                location={loc}
                selected={linkedLocation === loc.id}
                onClick={() => setLinkedLocation(loc.id)}
              />
            ))}
            <button
              onClick={next}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold"
            >
              Connect Locations
            </button>
          </div>
        )}
        {/* Step 4 - Share back */}
        {step === 4 && (
          <div className="bg-white rounded-xl shadow-md overflow-hidden space-y-6">
            <div className="text-center p-8 space-y-4">
              <div className="text-6xl">:white_check_mark:</div>
              <div className="text-xl font-semibold">Connected!</div>
              <div className="text-gray-600">You'll see when The Cohens are in Tel Aviv</div>
            </div>
            <div className="bg-green-50 border border-green-300 rounded-lg p-5">
              <div className="text-green-700 font-semibold mb-2">Share your plans back?</div>
              <LocationItem
                location={{
                  id: 'yes',
                  type: 'home',
                  name: 'Yes, share my Tel Aviv plans',
                  address: "They'll see when I'm home too",
                  icon: ':handshake:',
                  iconBg: 'bg-blue-100',
                  iconColor: 'text-blue-700',
                }}
                selected={shareBack}
                onClick={() => setShareBack(true)}
              />
              <LocationItem
                location={{
                  id: 'no',
                  type: 'other',
                  name: 'No, keep my plans private',
                  address: "They won't see my plans",
                  icon: ':lock:',
                  iconBg: 'bg-gray-100',
                  iconColor: 'text-gray-600',
                }}
                selected={!shareBack}
                onClick={() => setShareBack(false)}
              />
            </div>
            <button
              onClick={() => {
                const confirmed = window.confirm(
                  shareBack
                    ? 'You are now sharing plans with The Cohens! :handshake:'
                    : "You're connected, but not sharing your plans back."
                );
                if (confirmed) {
                  navigate('/');
                }
              }}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold"
            >
              Complete Connection
            </button>
          </div>
        )}
      </main>
    </div>
  );
};
export default ShareLocationPlans;