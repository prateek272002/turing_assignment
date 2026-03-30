import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

axios.defaults.baseURL = 'http://localhost:3001';

export const fetchMilestones = createAsyncThunk('milestones/fetchMilestones', async () => {
    const response = await axios.get('/milestones');
    return response.data;
});

export const addMilestone = createAsyncThunk('milestones/addMilestone', async (milestone) => {
    const response = await axios.post('/milestones', milestone);
    return response.data;
});

const milestoneSlice = createSlice({
    name: 'milestones',
    initialState: {
        milestones: [],
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchMilestones.fulfilled, (state, action) => {
                state.milestones = action.payload;
                state.error = null;
            })
            .addCase(fetchMilestones.rejected, (state, action) => {
                state.error = action.error.message || 'Failed to fetch milestones.';
            })
            .addCase(addMilestone.fulfilled, (state, action) => {
                state.milestones.push(action.payload);
                state.error = null;
            })
            .addCase(addMilestone.rejected, (state, action) => {
                state.error = action.error.message || 'Failed to add milestone.';
            });
    },
});

export default milestoneSlice.reducer;
