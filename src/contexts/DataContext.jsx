import React, { createContext, useContext, useState } from 'react';

const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hey, did you see the new feature?', sender: 'them', time: '10:00 AM' },
    { id: 2, text: 'Yeah, looks awesome. Trying it out now.', sender: 'me', time: '10:05 AM' }
  ]);

  const [chatHistory, setChatHistory] = useState([
    { id: 1, title: 'Project brainstorm' },
    { id: 2, title: 'Debugging login issue' }
  ]);

  const addPost = (text) => {
    const newPost = {
      id: Date.now(),
      text,
      author: { name: 'Lamavama', tag: '@lamavama', avatar: 'https://i.pravatar.cc/150?u=lamavama' },
      time: 'Just now',
      likes: 0,
      comments: 0
    };
    setPosts([newPost, ...posts]);
  };

  const addMessage = (text) => {
    const newMsg = { id: Date.now(), text, sender: 'me', time: 'Just now' };
    setMessages([...messages, newMsg]);
  };

  return (
    <DataContext.Provider value={{ posts, setPosts, addPost, messages, addMessage, chatHistory }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
