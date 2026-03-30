import { configureStore } from '@reduxjs/toolkit';
import milestoneReducer from './milestoneSlice';

const store = configureStore({
    reducer: {
        milestones: milestoneReducer,
    },
});

export default store;
