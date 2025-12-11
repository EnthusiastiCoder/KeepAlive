require('dotenv').config();
const fetch = require('node-fetch');

const BACKEND_URL = process.env.BACKEND_URL;

async function ping() {
  try {
    const res = await fetch(`${BACKEND_URL}/health`);
    const data = await res.json();
    console.log('Health check:', data);
  } catch (err) {
    console.error('Health check failed:', err.message);
  }
}

ping();