import React, { useState } from 'react';

const MilestoneForm = ({ onSubmit }) => {
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('Work');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({ title: '' });

    const validateTitle = (value) => {
        if (!value) {
            return 'Title is required.';
        } else if (value.length < 3) {
            return 'Title must be at least 3 characters long.';
        }
        return '';
    };

    const handleTitleChange = (e) => {
        const value = e.target.value;
        setTitle(value);
        setErrors((prevErrors) => ({ ...prevErrors, title: validateTitle(value) }));
    };

    const isFormValid = () => {
        return !validateTitle(title);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isFormValid()) return;
        setLoading(true);
        await onSubmit({ title, category });
        setLoading(false);
        setTitle('');
        setCategory('Work');
        setErrors({ title: '' });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 p-4 bg-white shadow-md rounded-md">
            <div>
                <label className="block text-sm font-medium text-gray-700">Title:</label>
                <input
                    type="text"
                    value={title}
                    onChange={handleTitleChange}
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
                {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Category:</label>
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                >
                    <option value="Work">Work</option>
                    <option value="Personal">Personal</option>
                    <option value="Health">Health</option>
                </select>
            </div>
            <button
                type="submit"
                disabled={loading || !isFormValid()}
                className="w-full px-4 py-2 bg-blue-500 text-white font-medium rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
            >
                {loading ? 'Saving...' : 'Submit'}
            </button>
        </form>
    );
};

export default MilestoneForm;
