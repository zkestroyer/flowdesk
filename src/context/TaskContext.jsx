import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useLocalStorage } from '../hooks/useLocalStorage';

const TaskContext = createContext();

const initialState = {
  tasks: [],
  categories: ['Internship A', 'Internship B', 'University', 'Personal', 'Freelance'],
};

function taskReducer(state, action) {
  switch (action.type) {
    case 'INIT_TASKS':
      return { ...state, tasks: action.payload };
    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload] };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task => 
          task.id === action.payload.id ? { ...task, ...action.payload } : task
        )
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload)
      };
    case 'MOVE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id ? { ...task, status: action.payload.status } : task
        )
      };
    default:
      return state;
  }
}

export function TaskProvider({ children }) {
  const [savedTasks, setSavedTasks] = useLocalStorage('flowdesk_tasks', []);
  const [state, dispatch] = useReducer(taskReducer, { ...initialState, tasks: savedTasks });

  useEffect(() => {
    if (savedTasks && savedTasks.length > 0 && state.tasks.length === 0) {
      dispatch({ type: 'INIT_TASKS', payload: savedTasks });
    }
  }, []);

  useEffect(() => {
    setSavedTasks(state.tasks);
  }, [state.tasks, setSavedTasks]);

  const addTask = (task) => {
    dispatch({
      type: 'ADD_TASK',
      payload: {
        ...task,
        id: uuidv4(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
    });
  };

  const updateTask = (task) => {
    dispatch({
      type: 'UPDATE_TASK',
      payload: {
        ...task,
        updatedAt: new Date().toISOString(),
      }
    });
  };

  const deleteTask = (id) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  };

  const moveTask = (id, status) => {
    dispatch({
      type: 'MOVE_TASK',
      payload: { id, status, updatedAt: new Date().toISOString() }
    });
  };

  return (
    <TaskContext.Provider value={{ state, addTask, updateTask, deleteTask, moveTask }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  return useContext(TaskContext);
}
