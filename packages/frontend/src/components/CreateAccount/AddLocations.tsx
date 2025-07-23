import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NewAccountData } from './OnboadingFlow';

interface AddLocationsProps {
  onNext: () => void;
  onBack: () => void;
  data: NewAccountData;
  setData: React.Dispatch<React.SetStateAction<NewAccountData>>;
}

const AddLocations: React.FC<AddLocationsProps> = ({ onNext, onBack, data, setData }) => {
  const { t }: { t: (key: string) => string } = useTranslation();
  const [parentsAddress, setParentsAddress] = useState<string>('');
  const [inlawsAddress, setInlawsAddress] = useState<string>('');
  const locations: { name: string; address: string; type: string }[] = [];
  const handleSaveLocations = (): void => {

    const AddHomeLocationToAccount = async () => {
      try {
        const response = await fetch('/api/onboarding/complete', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },

          body: JSON.stringify({
            accountName: data.accountName,
            homeLocation: {
              name: data.homeLocation?.name ?? '',
              address: data.homeLocation?.address ?? '',
            },
            locationType: 'parents',
            additionalLocations: locations
          })

        });
        console.log("🔍 Response status:", response.status);
        console.log("📦 Response headers:", response.headers);
        console.log("🧾 Raw text:", await response.text());

        //onNext();
      } catch (error) {
        console.error('Error adding home location:', error);
      }
    }
    if (data.additionalLocations) {
      locations.push(
        ...data.additionalLocations.map(loc => ({
          name: loc.name,
          address: loc.address,
          type: loc.type ?? 'other',
        }))
      );
    }

    if (parentsAddress) {
      locations.push({ name: 'Parents', address: parentsAddress, type: 'other' });
    }

    if (inlawsAddress) {
      locations.push({ name: 'In-Laws', address: inlawsAddress, type: 'other' });
    }

    setData((prev: NewAccountData) => ({
      ...prev,
      additionalLocations: locations.length > 0 ? locations : undefined,
    }));
    onNext();
  };

  const handleSkip = (): void => {
    onNext();
  };

  return (
    <div className="min-h-screen bg-gray-50 relative">
      {/* Screen Indicator */}
      <div className="absolute top-5 right-5 bg-black bg-opacity-10 px-2 py-1 rounded-xl text-xs text-gray-600">
        Step 4/6
      </div>

      {/* Header */}
      <div className="bg-white px-5 py-4 border-b border-gray-200 flex items-center sticky top-0 z-10">
        <button
          onClick={onBack}
          className="text-lg text-blue-500 mr-4 hover:text-blue-700"
        >
          ←
        </button>
        <h1 className="text-lg font-semibold text-gray-800">Add More Locations</h1>
      </div>

      {/* Content */}
      <div className="px-5 py-5 max-w-md mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Where else do you spend Shabbat?
          </h2>
          <p className="text-sm text-gray-600">Add your common places</p>
        </div>

        {/* Parents Input */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-800 mb-2">
            Parents
          </label>
          <input
            type="text"
            value={parentsAddress}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setParentsAddress(e.target.value)}
            placeholder="456 King George St, Jerusalem"
            className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* In-Laws Input */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-800 mb-2">
            In-Laws
          </label>
          <input
            type="text"
            value={inlawsAddress}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInlawsAddress(e.target.value)}
            placeholder="789 Herzl St, Netanya"
            className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Location Previews */}
        <div className="space-y-4 mb-5">
          {/* Parents Preview */}
          <div className="bg-white border-2 border-gray-200 rounded-lg p-4 flex items-center">
            <div className="w-11 h-11 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center text-lg mr-3">
              👨‍👩‍👧‍👦
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-800">Parents</div>
              <div className="text-xs text-gray-600">
                {parentsAddress || '456 King George St, Jerusalem'}
              </div>
            </div>
          </div>

          {/* In-Laws Preview */}
          <div className="bg-white border-2 border-gray-200 rounded-lg p-4 flex items-center">
            <div className="w-11 h-11 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center text-lg mr-3">
              👰
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-800">In-Laws</div>
              <div className="text-xs text-gray-600">
                {inlawsAddress || '789 Herzl St, Netanya'}
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <button
          onClick={handleSaveLocations}
          className="w-full bg-blue-500 text-white py-4 rounded-lg text-base font-semibold hover:bg-blue-600 mb-3"
        >
          Save Locations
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
        <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-gray-300"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-gray-300"></div>
      </div>

      {/* Screen Indicator */}
      <div className="absolute top-2.5 right-5 bg-black bg-opacity-10 px-2 py-1 rounded-xl text-xs text-gray-600">
        Step 4/6
      </div>
    </div>
  );
};

export default AddLocations;