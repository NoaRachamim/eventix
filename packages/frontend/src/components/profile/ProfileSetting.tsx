import React, { useEffect, useState } from 'react';
import {AccountUser,AccountLocation} from '@eventix/shared';
import {getUsersInMyAccount,getLocationsInMyAccount,addLocation,updateLocation} from '../../services/accountService';
import LocationModal from './LocationModal';
import { toast } from 'react-toastify';

const ProfileSettings : React.FC = () => {

const [members, setMembers] = useState<AccountUser[]| null>(null);
const [accountName, setAccountName] = useState<string | null>(null);
const [locations, setLocations] = useState<AccountLocation[]| null>(null);
const [isModalOpen, setIsModalOpen] = useState(false);
const [locationToEdit, setLocationToEdit] = useState<AccountLocation | null>(null);

// function hexToString(hex: string): string {
//   if (hex.startsWith('\\x')) {
//     hex = hex.slice(2);
//   }
//   let str = '';
//   for (let i = 0; i < hex.length; i += 2) {
//     str += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
//   }
//   return str;
// }

// function getImageUrl(hex: string): string {
//   const path = hexToString(hex);
//   return `https://your-server.com${path}`;
// }


const refreshLocations=()=>{
  getLocationsInMyAccount()
        .then((res) => {
          console.log(res.data)
          setLocations(res.data);
        })
        .catch((err) => {
          console.warn("error fetching locations:", err.message);
        });
  
}

function hexToString(hex: string): string {
  if (hex.startsWith('\\x')) {
    hex = hex.slice(2);
  }
  let str = '';
  for (let i = 0; i < hex.length; i += 2) {
    str += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
  }
  return str;
}

const handleSaveOrUpdate = (location: AccountLocation) => {
  if (locationToEdit) {
    // מצב עריכה
    updateLocation(location) 
      .then(() => refreshLocations());
  } else {
    // מצב הוספה
    addLocation(location)
        .then((res) => {
          console.log(res);
          toast.success('📍 המיקום נשמר בהצלחה!');

        }).then(() => refreshLocations())
        .catch((err) => {
          console.warn("error:", err.message);
          toast.error('❌ אירעה שגיאה בשמירת המיקום');
        });
  }

  setLocationToEdit(null); // איפוס העריכה
  setIsModalOpen(false);   // סגירת המודל
};


  useEffect(() => {
    getUsersInMyAccount()
      .then((res) => {
        console.log(res.data)
        setMembers(res.data);
        setAccountName(res.accountName);
      })
      .catch((err) => {
        console.warn("error:", err.message);
      });

      getLocationsInMyAccount()
    .then((res) => {
      console.log(res.data)
      setLocations(res.data);
    })
    .catch((err) => {
      console.warn("error fetching locations:", err.message);
    });
  }, []);


  const shareLinks = [
    { icon: '🔗', className: 'bg-blue-100 text-blue-700', name: 'Family Link', details: 'All locations • 5 people have access' },
    { icon: '🔗', className: 'bg-gray-100 text-gray-600', name: 'Friends Link', details: 'Tel Aviv only • 8 people have access' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 px-5 py-4 flex items-center">
        <button className="text-blue-600 text-lg mr-4">←</button>
        <div className="text-lg font-semibold text-gray-800">Profile & Settings</div>
      </div>

      <div className="p-5">
        {/* Account Info */}
        <div className="bg-white rounded-xl shadow mb-5 overflow-hidden">
          <div className="border-b border-gray-100 text-center p-5">
            <div className="text-xl font-semibold text-gray-800 mb-2">{accountName}</div>
            <div className="text-sm text-gray-500">Family Account</div>
          </div>

          <div className="flex justify-between items-center border-b border-gray-100 px-5 py-4">
            <div className="text-base font-semibold text-gray-800">Account Members</div>
            <button className="bg-blue-600 hover:bg-blue-800 text-white text-sm font-semibold py-1.5 px-4 rounded-full">+ Invite</button>
          </div>

          <div className="px-5 pb-4">
          {members?.map((m, i) => (
                <div key={i} className="flex items-center py-3 border-b last:border-b-0 border-gray-100">
                  {(m.profile_image && 
                    (m.profile_image.startsWith('\\x') || /^[0-9a-f]+$/i.test(m.profile_image.replace(/\\x/g, '')))
                  ) ? (
                    <img
                      src={hexToString(m.profile_image)}
                      alt={m.name}
                      className="w-11 h-11 rounded-full object-cover mr-3"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center font-semibold text-base mr-3">
                      {m.name?.charAt(0)}
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-800">{m.name}</div>
                  </div>
                </div>
              ))}
          </div>


          <div className="bg-gray-100 border-t border-gray-200 px-5 py-4">
            <div className="text-sm font-semibold text-gray-800 mb-1">Invite Family Member</div>
            <div className="text-xs text-gray-500 mb-3">Send a link to add someone to this account</div>
            <button className="w-full bg-green-600 hover:bg-green-700 text-white text-sm font-semibold py-2 rounded-md">📱 Share Invite Link</button>
          </div>
        </div>

        {/* Locations */}
        <div className="bg-white rounded-xl shadow mb-5 overflow-hidden">
          <div className="flex justify-between items-center border-b border-gray-100 px-5 py-4">
            <div className="text-base font-semibold text-gray-800">My Locations</div>
            <button  onClick={() => setIsModalOpen(true)} className="bg-blue-600 hover:bg-blue-800 text-white text-sm font-semibold py-1.5 px-4 rounded-full">+ Add</button>
          </div>
          <div className="px-5 pb-4">
        {locations?.map((loc, i) => {
          let icon = '📍';
          let bgColor = 'bg-gray-200';
          let textColor = 'text-gray-700';

          switch (loc.locationType) {
            case 'home':
              icon = '🏠';
              bgColor = 'bg-blue-100';
              textColor = 'text-blue-700';
              break;
            case 'parents':
              icon = '👨‍👩‍👧‍👦';
              bgColor = 'bg-orange-100';
              textColor = 'text-orange-700';
              break;
            case 'inlaws':
              icon = '👰';
              bgColor = 'bg-purple-100';
              textColor = 'text-purple-700';
              break;
            case 'friends':
              icon = '👥';
              bgColor = 'bg-green-100';
              textColor = 'text-green-700';
              break;
            case 'other':
            default:
              icon = '📍';
              bgColor = 'bg-gray-200';
              textColor = 'text-gray-700';
              break;
          }

            return (
              <div key={i} className="flex items-center py-3 border-b last:border-b-0 border-gray-100">
                <div className={`w-11 h-11 rounded-lg flex items-center justify-center text-lg mr-3 ${bgColor} ${textColor}`}>
                  {icon}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-800">{loc.name}</div>
                  <div className="text-xs text-gray-500">{loc.address}</div>
                </div>
                <button onClick={()=>{setLocationToEdit(loc); setIsModalOpen(true)}} className="text-xs text-gray-600 border border-gray-300 rounded px-3 py-1 hover:bg-gray-100">Edit</button>
              </div>
            );
          })}
        </div>

        </div>

        {/* Share Links */}
        <div className="bg-white rounded-xl shadow mb-5 overflow-hidden">
          <div className="flex justify-between items-center border-b border-gray-100 px-5 py-4">
            <div className="text-base font-semibold text-gray-800">Sharing & Privacy</div>
            <button className="bg-blue-600 hover:bg-blue-800 text-white text-sm font-semibold py-1.5 px-4 rounded-full">+ Create Link</button>
          </div>
          <div className="px-5 pb-4">
            {shareLinks.map((link, i) => (
              <div key={i} className="flex items-center py-3 border-b last:border-b-0 border-gray-100">
                <div className={`w-11 h-11 rounded-lg flex items-center justify-center text-lg mr-3 ${link.className}`}>{link.icon}</div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-800">{link.name}</div>
                  <div className="text-xs text-gray-500">{link.details}</div>
                </div>
                <button className="text-xs text-gray-600 border border-gray-300 rounded px-3 py-1 hover:bg-gray-100">Manage</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <LocationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSaveOrUpdate}
        initialData={locationToEdit}
      />

    </div>
  );
};

export default ProfileSettings;