import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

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
    const handleCredentialResponse = (response: any) => {
        // Sending the ID Token to the Backend for verification.
        fetch(`${process.env.REACT_APP_API_URL}/users/verifyGoogleToken`, {
            method: 'POST',
            // Indicates that the request body is sent in JSON format
            headers: {
                'Content-Type': 'application/json',
            },
            //response.credential is the ID Token we received from Google
            body: JSON.stringify({ token: response.credential }),
            // Important! To enable sending and receiving cookies
            credentials: "include"
        }).then(res => {
            if (res.status === 404) {
                //  User does not exist - redirect to registration screen
                alert("User does not exist. Proceeding to registration...");
                //Transfer to the Google registration that Abigail created
                //navigate('/register');
                return;
            }
            // Handling HTTP errors
            if (!res.ok) {
                throw new Error(`HTTP error! status: ${res.status}`);
            }
            return res.json();
        }).then(data => {
            if (data.success) {
                console.log('✅ Login succeeded');
                alert('✅ Registration successful! You are being redirected to your events page');
                //Take the user to their event page
                //navigate('/');
            }
            else {
                console.warn('❌ Login failed (server said success = false):', data);
            }
        }).catch(error => {
            console.error('🚨 Error sending token to backend:', error);
        });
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
                        theme: "outline",     // Button style
                        size: "large",        // Button size
                        text: "continue_with",  // Button text
                        shape: "rectangular", // Button shape
                        width: "250",         // Custom width in pixels
                        locale: "en",         // Button language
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

            {/* delete */}
            {/* Example of calling the endpoint for logged-in user details */}
            <div>
                <b>
                    <button onClick={() =>
                        fetch(`${process.env.REACT_APP_API_URL}/users/auth/user`, {
                            method: 'GET',
                            credentials: 'include'
                        }).then(async res => {
                            alert("Go to the console and see the logged in user details.")
                            const data = await res.json();
                            console.log(data);
                        })
                    }>Printed example of logged in user details to console</button>
                </b>
            </div>
        </div>
    );
};

export default LoginPage;