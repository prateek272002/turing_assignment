import React from 'react';

const MilestoneList = ({ milestones }) => {
    if (!Array.isArray(milestones) || milestones.length === 0) {
        return <p className="text-gray-500 italic">No milestones found.</p>;
    }

    return (
        <ul className="space-y-4">
            {milestones.map((milestone) => (
                <li key={milestone.id} className="p-4 bg-white shadow-md rounded-md">
                    <h3 className="text-lg font-semibold text-gray-800">{milestone.title}</h3>
                    <p className="text-sm text-gray-600">Category: {milestone.category}</p>
                </li>
            ))}
        </ul>
    );
};

export default MilestoneList;
