import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { linkGoogleAccount } from '../services/usersService';

declare global {
  interface Window {
    google: any;
  }
}

interface LinkGoogleAccountProps {
  onLinked: (googleId: string) => void;
}

const LinkGoogleAccount = ({ onLinked }: LinkGoogleAccountProps) => {
  const [linkStatus, setLinkStatus] = useState<'linked' | 'not-linked' | 'loading'>('loading');
  const handleCredentialResponse = async (response: any) => {
    const token = response.credential;
    try {
      const { googleId, email } = await linkGoogleAccount(token);
      onLinked(googleId)
      toast.success('The account is linked successfully!');
    } catch (error: any) {
      console.error(error);
      toast.error('Account linking failed: ' + (error.message || 'Unknown error'));
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (window.google && window.google.accounts && document.getElementById("google-signin-button")) {
        clearInterval(interval);
        window.google.accounts.id.initialize({
          client_id: process.env.REACT_APP_GOOGLE_CLIENT_ID,
          callback: handleCredentialResponse,
        });
        window.google.accounts.id.renderButton(
          document.getElementById("google-signin-button")!,
          {
            theme: "outline",
            size: "large",
            text: "continue_with",
            shape: "rectangular",
            width: "250",
            locale: "en",
            logo_alignment: "left"
          }
        );
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <div id="google-signin-button"></div>
    </div>
  );
};
export default LinkGoogleAccount;