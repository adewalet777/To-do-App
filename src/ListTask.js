// ListTask.js
import React from 'react';
import { useSelector } from 'react-redux';
import Task from './Task';

const ListTask = () => {
    const tasks = useSelector(state => {
        const filter = state.filter;
        if (filter === 'DONE') return state.tasks.filter(t => t.isDone);
        if (filter === 'NOT_DONE') return state.tasks.filter(t => !t.isDone);
        return state.tasks;
    });
    console.log("Tasks:", tasks);
    return (
        <div>
            {tasks.map(task => <Task key={task.id} task={task} />)}
        </div>
    );
};

export default ListTask;