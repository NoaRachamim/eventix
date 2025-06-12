import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { postEvent } from '../services/form';



const initialState = {
  event: null,
  loading: false,
  error: ''
};


export const addevent = createAsyncThunk(
  'event/addevent',
  async (formData: any) => {
    // כאן כותבים את הלוגיקה האסינכרונית (middleware)
    try{
    const response = await postEvent(formData)
      return response
     }
     catch (error) {
        throw new Error('Failed to submit form');
  }
}
);

const eventSlice = createSlice({
  name: 'event',
  initialState,
  reducers: {
   
  },
  extraReducers: (builder) => {
    builder
    //   .addCase(addevent.pending, (state) => {
    //     state.loading = true;
    //     state.error = null;
    //   })
      .addCase(addevent.fulfilled, (state, action) => {
        state.loading = false;
        state.event = action.payload.data;
      })
      .addCase(addevent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Error';
      });
  },
});


export default eventSlice.reducer;