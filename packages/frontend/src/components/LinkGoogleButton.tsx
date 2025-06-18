
declare global {
  interface Window {
    google: {
      accounts: {
        oauth2: {
          initTokenClient: (config: any) => any;
        };
      };
    };
  }
}

export default function LinkGoogleButton() {
  const handleGoogleLink = async () => {
    debugger
    const googleAuth = window.google.accounts.oauth2;

    googleAuth.initTokenClient({
      client_id: process.env.REACT_APP_GOOGLE_CLIENT_ID,
      scope: 'email profile openid',
      callback: async (response: any) => {
        debugger
        console.log("🔑 Got token:", response);
        debugger
        if (response.access_token) {
          const res = await fetch('/api/link-google', { //'/api/auth/link-google'
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${response.access_token}`,
            },
            body: JSON.stringify({ idToken: response.access_token })
          });

          const data = await res.json();
          if (res.ok) {
            alert('The account is linked successfully!');
          }
          else {
            alert(`Error: ${data.message}`)
          }
        }
      },
    }).requestAccessToken();
  };

  return (<button onClick={handleGoogleLink} style={styles.button}>
    <img
      src="https://www.svgrepo.com/show/475656/google-color.svg"
      alt="Google logo"
      style={styles.icon}
    />
    <span style={styles.text}>Google Account Link</span>
  </button>
  )
  
}
const styles = {
  button: {
    display: 'flex',
    alignItems: 'center',
    padding: '10px 20px',
    border: '1px solid #dadce0',
    borderRadius: '999px',
    backgroundColor: '#fff',
    cursor: 'pointer',
    fontSize: '14px',
    fontFamily: 'Roboto, sans-serif',
    color: '#3c4043',
    boxShadow: 'none',
    outline: 'none',
    transition: 'box-shadow 0.2s ease-in-out',
  },
  icon: {
    width: '20px',
    height: '20px',
    marginRight: '10px',
  },
  text: {
    whiteSpace: 'nowrap',
  },
};