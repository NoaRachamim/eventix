import axios from 'axios';

export const postEvent = (formData: any) => {
  return axios.post('event/postevent', formData);
};