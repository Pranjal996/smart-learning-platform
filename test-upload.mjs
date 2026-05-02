import fetch from 'node-fetch';
import fs from 'fs';
import FormData from 'form-data';

async function testUpload() {
  try {
    // We need to login first to get a token
    const loginRes = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'teacher@test.com', password: 'password123' })
    });
    let data;
    try { data = await loginRes.json(); } catch(e) { console.log('Login failed (non-JSON):', await loginRes.text()); return; }
    
    let token = data.token;
    if (!token) {
      console.log('No token! Registering a teacher...');
      const regRes = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Teacher', email: 'teacher@test.com', password: 'password123', role: 'teacher' })
      });
      const regData = await regRes.json();
      token = regData.token;
    }

    console.log('Got token:', token);

    // Create a mock video file payload
    const formData = new FormData();
    formData.append('video', Buffer.from('mock video content'), { filename: 'test.mp4', contentType: 'video/mp4' });

    console.log('Attempting to upload video...');
    const vidRes = await fetch('http://localhost:5000/api/upload/video', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
      body: formData
    });

    if (!vidRes.ok) {
      console.log('Video upload failed:', await vidRes.text());
    } else {
      console.log('Video upload succeeded:', await vidRes.json());
    }

  } catch (err) {
    console.error('Test script error:', err);
  }
}

testUpload();
