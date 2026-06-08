// run with
// > k6 run load.js

import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 3,
  //duration: '30s',
  iterations: 6, // total iterations. means per vu 2 iterations.
};

const prompts = [
  'anime warrior',
  'cyberpunk city',
  'samurai sunset',
  'anime school girl',
  'dragon battle',
  'ghibli village',
];

//const endPoint = 'https://tukangaplikasi.com/manggo/api';
const endPoint = 'http://localhost:37119/api';

export default function () {
  // =========================
  // 1. GET SESSION
  // =========================

  const sessionRes = http.get(`${endPoint}/get-session`);

  check(sessionRes, {
    'session status 200': (r) => r.status === 200,
  });

  // ambil sessionId dari response JSON
  const sessionId = sessionRes.json('sessId');

  // =========================
  // 2. GENERATE IMAGE
  // =========================

  const prompt =
    prompts[Math.floor(Math.random() * prompts.length)];

  const payload = JSON.stringify({
    prompt,
    style: 'shonen'
  });

  const generateRes = http.post(
    `${endPoint}/generate-image`,
    payload,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${sessionId}`,
      },
    }
  );

  check(generateRes, {
    'generate status 202': (r) => r.status === 202,
  });

  console.log(
    `[VU ${__VU}] ${prompt} -> ${generateRes.status}`
  );

  sleep(2);
}
