import { getRequest, postRequest,putRequest } from './apiServices';

export const sendEmail = async (
  to: string,
  subject: string,
  text: string
): Promise<boolean> => {
  try {
    const response = await postRequest<{ message: string; error?: string }>(
      '/email/',
      { to, subject, text }
    );
    return !response.error;
  } catch (error) {
    console.error("Failed to send account deleted email:", error);
    return false;
  }
};