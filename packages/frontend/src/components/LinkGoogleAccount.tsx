import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";

const LinkGoogleAccount = () =>{
  const handleSuccess = async (credentialResponse: any) =>{
    console.log('Google response:', credentialResponse);
    const idToken = credentialResponse.credential;
    try
    {
      await axios.post('api/auth/user/link-google', {idToken},{withCredentials: true});
      alert('The account is linked successfully!')
    }
    catch(error)
    {
      console.error(error);
      alert('Account linking failed')      
    }
  };

  return(
    <div>
      <h3>Link your Google account</h3>
      <GoogleLogin onSuccess={handleSuccess} onError={()=>alert('Google error')}></GoogleLogin>
    </div>
  )
}
export default LinkGoogleAccount;