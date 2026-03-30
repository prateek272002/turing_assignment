import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMilestones, addMilestone } from '../redux/milestoneSlice';
import MilestoneList from '../components/MilestoneList';
import MilestoneForm from '../components/MilestoneForm';
import ErrorMessage from '../components/ErrorMessage';

const Dashboard = () => {
    const dispatch = useDispatch();
    const { milestones, error } = useSelector((state) => state.milestones);

    useEffect(() => {
        dispatch(fetchMilestones());
    }, [dispatch]);

    const handleAddMilestone = async (milestone) => {
        await dispatch(addMilestone(milestone));
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">Personal Milestone Tracker</h1>
            <div className="max-w-4xl mx-auto space-y-6">
                <ErrorMessage message={error} />
                <MilestoneForm onSubmit={handleAddMilestone} />
                <MilestoneList milestones={milestones} />
            </div>
        </div>
    );
};

export default Dashboard;
