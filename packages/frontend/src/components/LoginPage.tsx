// import React, { useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { fetchAuthenticatedUser, verifyGoogleToken } from '../services/usersService';
// import { toast, ToastContainer } from "react-toastify";
// //A TypeScript block that allows you to declare global variables or objects that are not automatically recognized by TypeScript.
// declare global {
//     //Extending the global 'Window' interface in the browser.
//     interface Window {
//         //Declares that the 'window' object has a property named 'google' of type 'any',
//         //originating from the externally loaded Google Identity Services library.
//         google: any;
//     }
// }

// const LoginPage: React.FC = () => {
//     const navigate = useNavigate();

//     // This is the function that will be automatically called by the Google library
//     // after the user successfully logs in with Google and authorizes access to the app.
//     const handleCredentialResponse = async (response: any) => {
//         try {
//             // Sending the ID Token to the Backend for verification.
//             const data = await verifyGoogleToken(response.credential);

//             //Check if a user does not exist in the system
//             if (!data.success) {
//                 toast.error("User does not exist. Proceeding to registration...");
//                 //Transfer to Google registration
//                 navigate('/register');
//                 return;
//             }

//             console.log('✅ Login succeeded');
//             toast.success('Registration successful! You are being redirected to your events page');
//             //Take the user to their event page
//             navigate('/');

//         } catch (error: any) {
//             console.error('🚨 Error sending token to backend:', error);
//             toast.error('🚨 Error verifying Google token: ' + (error.message || 'Unknown error'));
//         }
//     };

//     // useEffect to initialize the Google library and display the button when the component loads.
//     useEffect(() => {
//         const interval = setInterval(() => {
//             // The Google object will only be available after the GSI library has been successfully loaded from index.html
//             if (window.google && window.google.accounts && document.getElementById("google-signin-button")) {
//                 clearInterval(interval);

//                 // Initialize the Google Identity Services library
//                 window.google.accounts.id.initialize({
//                     //Retrieve the application's client ID from the environment variables
//                     client_id: process.env.REACT_APP_GOOGLE_CLIENT_ID,
//                     // The function that will handle Google's response
//                     callback: handleCredentialResponse,
//                 });

//                 // Display the Google login button
//                 window.google.accounts.id.renderButton(
//                     // The element where the button will be displayed
//                     document.getElementById("google-signin-button")!,
//                     {
//                         theme: "outline",      // Button style
//                         size: "large",         // Button size
//                         text: "continue_with", // Button text
//                         shape: "rectangular",  // Button shape
//                         width: "250",          // Custom width in pixels
//                         locale: "en",          // Button language
//                         logo_alignment: "left" // Logo alignment
//                     }
//                 );
//             }
//         }, 100);

//         return () => clearInterval(interval);
//     }, []);


//     return (
//         <div style={{
//             display: 'flex',            // Use flexbox to center content
//             flexDirection: 'column',    // Arrange items in a column
//             alignItems: 'center',       // Center horizontally
//             justifyContent: 'center',   // Center vertically
//             textAlign: 'center'         // Center text within the div
//         }}>
//             <h2>Sign in to continue</h2>
//             {/* This is the HTML placeholder where Google's JS will draw the button  */}
//             <div id="google-signin-button"></div>

//             {/* delete */}
//             {/* Example of calling the endpoint for logged-in user details */}
//             <div>
//                 <b>
//                     <button onClick={() =>
//                         fetchAuthenticatedUser()
//                             .then(user => {
//                                 console.log('Logged-in user:', user);
//                             })
//                             .catch(err => {
//                                 console.error(err);
//                             })
//                     }>Printed example of logged in user details to console</button>
//                 </b>
//             </div>
//         </div >
//     );
// };

// export default LoginPage;
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchAuthenticatedUser, verifyGoogleToken } from '../services/usersService';
import { toast, ToastContainer } from "react-toastify";
//A TypeScript block that allows you to declare global variables or objects that are not automatically recognized by TypeScript.
declare global {
    //Extending the global 'Window' interface in the browser.
    interface Window {
        //Declares that the 'window' object has a property named 'google' of type 'any',
        //originating from the externally loaded Google Identity Services library.
        google: any;
    }
}
const LoginPage: React.FC = () => {
    const navigate = useNavigate();
    // This is the function that will be automatically called by the Google library
    // after the user successfully logs in with Google and authorizes access to the app.
    const handleCredentialResponse = async (response: any) => {
        try {
            // Sending the ID Token to the Backend for verification.
            const data = await verifyGoogleToken(response.credential);
            console.log('✅ Login succeeded');
            toast.success('Registration successful! You are being redirected to your events page');
            setTimeout(() => navigate("/user_events"), 4000);
            //Take the user to their event page
        } catch (error: any) {
            //Checking if the user has not previously logged in via Google
            if (error.response?.status === 403) {
                toast.error("You are not registered via Google. To log in, please change your profile settings.");
                return;
            }
            //Check if a user does not exist in the system
            else if (error.response?.status === 404) {
                toast.error("User does not exist. Proceeding to registration...");
                setTimeout(() => navigate("/register"), 4000);
                //Transfer to Google registration
                return;
            }
            console.error('Error sending token to backend:', error);
            toast.error('Error verifying Google token: ' + (error.message || 'Unknown error'));
        }
    };
    // useEffect to initialize the Google library and display the button when the component loads.
    useEffect(() => {
        const interval = setInterval(() => {
            // The Google object will only be available after the GSI library has been successfully loaded from index.html
            if (window.google && window.google.accounts && document.getElementById("google-signin-button")) {
                clearInterval(interval);
                // Initialize the Google Identity Services library
                window.google.accounts.id.initialize({
                    //Retrieve the application's client ID from the environment variables
                    client_id: process.env.REACT_APP_GOOGLE_CLIENT_ID,
                    // The function that will handle Google's response
                    callback: handleCredentialResponse,
                });
                // Display the Google login button
                window.google.accounts.id.renderButton(
                    // The element where the button will be displayed
                    document.getElementById("google-signin-button")!,
                    {
                        theme: "outline",      // Button style
                        size: "large",         // Button size
                        text: "continue_with", // Button text
                        shape: "rectangular",  // Button shape
                        width: "250",          // Custom width in pixels
                        locale: "en",          // Button language
                        logo_alignment: "left" // Logo alignment
                    }
                );
            }
        }, 100);
        return () => clearInterval(interval);
    }, []);
    return (
        <div style={{
            display: 'flex',            // Use flexbox to center content
            flexDirection: 'column',    // Arrange items in a column
            alignItems: 'center',       // Center horizontally
            justifyContent: 'center',   // Center vertically
            textAlign: 'center'         // Center text within the div
        }}>
            <h2>Sign in to continue</h2>
            {/* This is the HTML placeholder where Google's JS will draw the button  */}
            <div id="google-signin-button"></div>
        </div >
    );
};
export default LoginPage;