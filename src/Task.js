// Task.js
import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask } from './store';

const Task = ({ task }) => {
    const dispatch = useDispatch();
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(task.description);
    const [endDateTime, setEndDateTime] = useState(task.endDateTime || '');
    const [alarmTime, setAlarmTime] = useState(task.alarmTime || '');
    const [alarmTriggered, setAlarmTriggered] = useState(false);
    const initiatedDateTime = new Date(task.initiatedAt).toLocaleString();
    const handleToggle = () => dispatch(toggleTask(task.id));
    const handleEdit = () => {
        setIsEditing(true);
    };
    const handleSaveEdit = () => {
        dispatch(editTask(task.id, { description: editText, endDateTime, alarmTime }));
        setIsEditing(false);
    };
    const handleDelete = () => dispatch({ type: 'DELETE_TASK', payload: task.id });

    useEffect(() => {
        if (endDateTime && alarmTime && !alarmTriggered) {
            const endTime = new Date(endDateTime).getTime();
            const alarmTimeValue = parseInt(alarmTime);
            const alarmTriggerTime = endTime - alarmTimeValue * 60 * 1000;
            const currentTime = new Date().getTime();
            if (currentTime >= alarmTriggerTime && currentTime < endTime) {
                alert(`Task "${task.description}" is about to end in ${alarmTime} minutes!`);
                setAlarmTriggered(true);
            }
        }
    }, [endDateTime, alarmTime, alarmTriggered, task.description]);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', margin: '10px 0' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <input type="checkbox" checked={task.isDone} onChange={handleToggle} />
                {isEditing ? (
                    <input 
                        type="text" 
                        value={editText} 
                        onChange={(e) => setEditText(e.target.value)} 
                        style={{ backgroundColor: 'white', padding: '10px', border: '1px solid #ccc', width: '80%', fontSize: '16px' }}
                    />
                ) : (
                    <div style={{ backgroundColor: 'white', padding: '10px', border: '1px solid #ccc', width: '80%', fontSize: '16px' }}>
                        {task.description}
                    </div>
                )}
                {isEditing ? (
                    <button onClick={handleSaveEdit}>Save</button>
                ) : (
                    <button onClick={handleEdit}>Edit</button>
                )}
                <button onClick={handleDelete}>Delete</button>
            </div>
            <div>
                <span>Initiated: {initiatedDateTime}</span>
                {isEditing && (
                    <div>
                        <label>End Date/Time: </label>
                        <input type="datetime-local" value={endDateTime} onChange={(e) => setEndDateTime(e.target.value)} />
                        <div>
                            <label>Alarm (minutes before end): </label>
                            <input type="number" value={alarmTime} onChange={(e) => setAlarmTime(e.target.value)} placeholder="e.g. 10" />
                        </div>
                    </div>
                )}
                {!isEditing && endDateTime && <div>End Date/Time: {new Date(endDateTime).toLocaleString()}</div>}
                {!isEditing && alarmTime && <div>Alarm: {alarmTime} minutes before end</div>}
            </div>
        </div>
    );
};

export default Task;