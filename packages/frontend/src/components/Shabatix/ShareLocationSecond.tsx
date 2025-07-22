import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSearchParams } from 'react-router-dom';
import { getCurrentUserAccountId, getLocationByLocationId } from '../../services/accountService'; // עדכני נתיב לפי הצורך
import { useEffect } from 'react';
import { getLocationsByUserId, putLocation } from '../../services/accountService';
import { Location } from '@eventix/shared';
import { getCurrentUserAccountId as getCurrentUser } from '../../services/usersService';
import Swal from 'sweetalert2';
import { set } from 'react-hook-form';



// const locationsStep4: Location[] = [
//   {
//     id: 'myhome',
//     type: 'home',
//     name: 'My Home (Tel Aviv)',
//     address: 'רוטשילד 45, תל אביב',
//     icon: '🏠',
//     iconBg: 'bg-blue-100',
//     iconColor: 'text-blue-700',
//   },
//   {
//     id: 'myparents',
//     type: 'parents',
//     name: 'Parents (Tel Aviv)',
//     address: 'דיזנגוף 123, תל אביב',
//     icon: '👨‍👩‍👧‍👦',
//     iconBg: 'bg-orange-100',
//     iconColor: 'text-orange-700',
//   },
//   {
//     id: 'createNew',
//     type: 'other',
//     name: 'Create New Location',
//     address: 'Add "Tel Aviv" as a new place',
//     icon: '➕',
//     iconBg: 'bg-gray-200',
//     iconColor: 'text-gray-600',
//   },
// ];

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
    className={`flex items-center p-4 border-b last:border-b-0 cursor-pointer ${selected ? 'bg-blue-50 border-l-4 border-blue-600' : 'hover:bg-gray-100'
      }`}
  >

    <div className="flex-1">
      <div className="font-medium text-gray-800">{location.name}</div>
      <div className="text-sm text-gray-600">{location.address}</div>
    </div>
    <div
      className={`w-5 h-5 rounded-full border-2 ${selected ? 'border-blue-600 bg-blue-600 relative' : 'border-gray-300 bg-white'
        }`}
    >
      {selected && (
        <div className="w-2 h-2 bg-white rounded-full absolute top-1 left-1"></div>
      )}
    </div>
  </div>
);
const getIcon = (location_type: string) => {
  switch (location_type) {
    case 'home': return '🏠';
    case 'parents': return '👨‍👩‍👧‍👦';
    case 'inlaws': return '👰';
    case 'friends': return '👥';
    default: return '📍';
  }
};
const getIconBg = (location_type: string) => {
  switch (location_type) {
    case 'home': return 'bg-blue-100';
    case 'parents': return 'bg-orange-100';
    case 'inlaws': return 'bg-purple-100';
    case 'friends': return 'bg-green-100';
    default: return 'bg-gray-100';
  }
};

const getIconColor = (location_type: string) => {
  switch (location_type) {
    case 'home': return 'text-blue-700';
    case 'parents': return 'text-orange-700';
    case 'inlaws': return 'text-purple-700';
    case 'friends': return 'text-green-700';
    default: return 'text-gray-500';
  }
};


const ShareLocationSecond: React.FC = () => {
  const location = useLocation();

  const navigate = useNavigate();
  const [accountId, setAccountId] = useState<string>('');
  const [searchParams] = useSearchParams();
  const [friendName, setFriendName] = useState<string | null>(null);
  const [friendAddress, setFriendAddress] = useState<string | null>(null);
  const [locations, setLocations] = useState<Location[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [location_id, setLocationId] = useState<string>('');
  const [accountIdB, setAccountIdB] = useState<string>('');
  useEffect(() => {
    const fetchData = async () => {
      const accountId = searchParams.get("account_id");
      setAccountId(accountId || '');
      const locationId = searchParams.get("location_id");
      setLocationId(locationId || '');
      try {
        const response = await getCurrentUser(); 
        console.log(response.data);
        setAccountIdB(response.data.accountId);
        
      }
      catch (error) {
        console.error('Error fetching current user:', error);

        navigate('/login', { state: { from: location } });
      }
      const locs = await getLocationsByUserId();
      setLocations(Array.isArray(locs) ? locs : []);
      if (locs.length > 0) setSelectedLocation(locs[0].id);
      console.log("Account ID:", accountId);
      if (accountId) {
        const name = await getCurrentUserAccountId(accountId);
        console.log("Friend name:", name);
        setFriendName(name);
      }

      if (locationId) {
        const location = await getLocationByLocationId(locationId);
        if (location) {
          console.log("Friend address:", location.address);
          setFriendAddress(location.address);
        }
      }
    };

    fetchData();
  }, [searchParams]);

  const [step, setStep] = useState(2);
  const [linkedLocation, setLinkedLocation] = useState<string>('myhome');
  const [shareBack, setShareBack] = useState<boolean>(true);
  const locationName = locations.find((loc) => loc.id === selectedLocation)?.name || '';

  const next = () => setStep(s => Math.min(4, s + 1));
  const back = () => setStep(s => Math.max(2, s - 1));

  const headerTitle = [
    'Invitation Received',
    'Connect Locations',
    'Connection Complete!',
  ][step - 2];
  const handleShareClick = async () => {
    const result = await Swal.fire({
      title: shareBack
        ? `🤝 שיתוף הדדי עם ${friendName}`
        : `שיתוף חד צדדי`,
      text: shareBack
        ? `את/ה משתפ/ת כעת את התוכניות שלך עם ${friendName}.`
        : `${friendName} משתף/ת איתך תוכניות, אך את/ה עדיין לא משתפ/ת חזרה.`,
      icon: shareBack ? 'success' : 'info',
      showCancelButton: true,
      confirmButtonText: 'אישור',
      cancelButtonText: 'ביטול',
    });

    if (result.isConfirmed) {
      try {
        putLocation(
          accountId, selectedLocation,accountIdB,location_id );
      }
      catch (error) {
        console.error('Error putting location:', error);
      }
      navigate('/shabbat');
      // פעולה של אישור שיתוף
      console.log('המשתמש אישר את השיתוף');
    } else {
      console.log('המשתמש ביטל את הפעולה');
    }
  };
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
              <div className="text-6xl">🤝</div>
              <div className="text-xl font-semibold">
                {friendName ? `!${friendName} want to share with you` : '...Loading invitation'}
              </div>
              <div className="text-gray-600">
                {friendAddress || 'Loading location...'} :Location
              </div>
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
              <div className="text-lg font-semibold">?Which of your locations matches theirs</div>
            </div>
            <div className="bg-gray-100 rounded-lg p-4">
              <div className="flex items-center justify-center gap-3">
                <div className="flex-1 bg-white border p-3 text-center">
                  <div className="text-xs text-gray-600">The {friendName}</div>
                  <div className="text-sm font-medium">{friendAddress || 'Loading location...'}</div>
                </div>
                <div className="text-blue-600 text-2xl">🔗</div>
                <div className="flex-1 bg-blue-50 border-blue-600 border p-3 text-center">
                  <div className="text-xs text-gray-600">Your Location</div>
                  <div className="text-sm font-medium">Choose below ↓</div>
                </div>
              </div>
            </div>

            <div className="px-5 py-3 space-y-3">
              {locations.map((loc) => {
                const locKey = loc.id;
                return (
                  <div
                    key={locKey}
                    onClick={() => setSelectedLocation(locKey)}
                    className={`flex items-center justify-between border-b last:border-b-0 py-2 cursor-pointer ${selectedLocation === locKey ? 'bg-blue-50' : 'hover:bg-gray-100'}`}
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${getIconBg(loc.location_type)} ${getIconColor(loc.location_type)}`}>
                        {getIcon(loc.location_type)}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-800">{loc.name}</div>
                        <div className="text-xs text-gray-600">{loc.address}</div>
                      </div>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedLocation === locKey ? 'border-blue-600' : 'border-gray-300'}`}>
                      {selectedLocation === locKey && (
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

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
              <div className="text-6xl">✅</div>
              <div className="text-xl font-semibold">!Connected</div>
              <div className="text-gray-600">You'll see when The {friendName} are in {friendAddress || 'Loading location...'}</div>
            </div>

            <div className="bg-green-50 border border-green-300 rounded-lg p-5">
              <div className="text-green-700 font-semibold mb-2">?Share your plans back</div>
              <LocationItem
                location={{
                  id: 'yes',
                  location_type: 'home',
                  name: `Yes, share my ${locationName} plans`,
                  address: `They'll see when I'm ${locationName} too`,
                }}
                selected={shareBack}
                onClick={() => setShareBack(true)}
              />
              <LocationItem
                location={{
                  id: 'no',
                  // type: 'other',
                  name: 'No, keep my plans private',
                  address: "They won't see my plans",
                  // icon: '🔒',
                  // iconBg: 'bg-gray-100',
                  // iconColor: 'text-gray-600',
                  location_type: 'other',
                }}
                selected={!shareBack}
                onClick={() => setShareBack(false)}
              />
            </div>

            <button onClick={handleShareClick}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold"

            >Complete Connection</button>

            {/* Complete Connection
            </button> */}
          </div>
        )}
      </main>
    </div>
  );
};


export default ShareLocationSecond;
