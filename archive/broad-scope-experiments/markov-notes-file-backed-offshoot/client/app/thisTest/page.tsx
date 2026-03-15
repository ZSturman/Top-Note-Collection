"use client"
import React, { useEffect, useState } from 'react';

const TestThis = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [note, setNote] = useState('');

  const createNote = async () => {
    try {
      const response = await fetch('/api/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, content }),
      });

      if (!response.ok) {
        console.error(`Failed to create note: ${response.status}`);
        throw new Error(`Failed to create note: ${response.status}`);
      }

      alert('Note created');
    } catch (error) {
      alert('Failed to create note');
      console.error(error);
    }
  };

  const getNote = async () => {
    try {
      const response = await fetch(`/api/notes/${title}`);
  
      if (!response.ok) {
        console.error(`Failed to fetch note: ${response.status}`);
        throw new Error(`Failed to fetch note: ${response.status}`);
      }
  
      console.log("Raw Response:", response); // Add this line 
      const data = await response.json();
      setNote(data.content);
    } catch (error) {
      alert('Failed to fetch note');
      console.error(error);
    }
  };



  return (
    <div>
      <h1>Create Note</h1>
      <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
      <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Content"></textarea>
      <button onClick={createNote}>Create</button>

      <h2>Get Note</h2>
      <button onClick={getNote}>Fetch Note</button>
      <div>{note}</div>
    </div>
  );
}

export default TestThis;
