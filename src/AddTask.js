// AddTask.js
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from './store';

const AddTask = () => {
    const [description, setDescription] = useState('');
    const dispatch = useDispatch();
    const handleAdd = () => {
        console.log("Add button clicked");
        if (description.trim()) {
            dispatch(addTask(description));
            setDescription('');
        } else {
            alert("Please enter a task description.");
        }
    };
    return (
        <div>
            <textarea 
                value={description} 
                onChange={(e) => setDescription(e.target.value)} 
                rows="4" 
                cols="50" 
                placeholder="Enter task description"
            />
            <button onClick={handleAdd}>Add Task</button>
        </div>
    );
};

export default AddTask;