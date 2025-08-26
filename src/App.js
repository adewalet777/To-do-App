// App.js
import React from 'react';
import { Provider, useDispatch } from 'react-redux';
import { store, setFilter } from './store';
import AddTask from './AddTask';
import ListTask from './ListTask';

const AppContent = () => {
    const dispatch = useDispatch();
    return (
        <div style={{ textAlign: 'center', backgroundColor: '#ADD8E6' }}>
            <h1 style={{ fontWeight: 'bold' }}>ToDo App</h1>
            <AddTask />
            <button style={{ backgroundColor: '#4CAF50', color: 'white', margin: '5px' }} onClick={() => dispatch(setFilter('DONE'))}>Done</button>
            <button style={{ backgroundColor: '#4CAF50', color: 'white', margin: '5px' }} onClick={() => dispatch(setFilter('NOT_DONE'))}>Not Done</button>
            <ListTask />
        </div>
    );
};

const App = () => {
    return (
        <Provider store={store}>
            <AppContent />
        </Provider>
    );
};

export default App;