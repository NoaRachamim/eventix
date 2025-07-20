// import { OneLocationForFront } from "@eventix/shared/src/types";
// import OneLocation from "./OneLocation";
// import { useEffect, useState } from 'react';
// import { getLocationsByUserId } from '../../services/accountService';


// const ShareLocationPlans = ({ userId }: { userId: string }) => {
//     const [locationsList, setLocationsList] = useState<OneLocationForFront[]>([]);
//     useEffect(() => {
//     const fetchLocations = async () => {
//       try {
//         const data = await getLocationsByUserId(userId);
//         setLocationsList(data);
//       } catch (error) {
//         console.error('שגיאה בשליפת מיקומים', error);
//       }
//     };

//     fetchLocations();
//   }, [userId]);

//   return (
//     <div>
//       <h2>המיקומים שלי</h2>
//       {locationsList.map((loc, i) => (
//         <OneLocation key={i} location={loc} />
//       ))}
//     </div>
//   );
// }
// export default ShareLocationPlans;


// components/Shabatix/ShareLocationPlans.tsx

import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuothContext'

const ShareLocationPlans = () => {
   

    return (
       <></>
    );
};

export default ShareLocationPlans;
