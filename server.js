// server.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const shortid = require('shortid');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// force no-cache for dev/demo so mobile doesn't get stale files
app.use((req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  next();
});

// ✅ Serve static files from /public
app.use(express.static(path.join(__dirname, 'public')));

// ✅ Face image paths (now correctly inside public/models)
const FACE_PATHS = {
  me: path.join(__dirname, 'public', 'models', 'me.jpg'),
  notme: path.join(__dirname, 'public', 'models', 'notme.jpg')
};

// ✅ Check if face files exist at startup
console.log('Checking face image files...');
Object.entries(FACE_PATHS).forEach(([key, value]) => {
  if (fs.existsSync(value)) {
    console.log(`✅ ${key} face image found`);
  } else {
    console.log(`❌ ${key} face image NOT found`);
  }
});

const SECRET = 'demo-secret-key-change-for-prod';

// Fake DB
const USERS = {
  'user-1': {
    id: 'user-1',
    dob: '2000-01-01',
    age: 25,
    over21: true,
    budi95: true,
    mykasih: true,
    student: true,
    myjpj_valid: true,
    voting_eligible: true,
    emergency: {
      blood: 'O+',
      allergies: 'Penicillin',
      contact: '+6012-XXXXXXX'
    }
  }
};

const issuedTokens = {};

// ✅ Issue token
app.post('/issue-token', (req, res) => {
  const { userId, service } = req.body;
  if (!userId || !service) return res.status(400).json({ error: 'userId & service required' });
  if (!USERS[userId]) return res.status(404).json({ error: 'Unknown user' });

  const payload = {
    jti: shortid.generate(),
    sub: userId,
    svc: service
  };

  const token = jwt.sign(payload, SECRET, { expiresIn: 60 });

  issuedTokens[token] = { used: false, service, sub: userId };
  res.json({ token });
});

// ✅ Validate token
app.post('/validate-token', (req, res) => {
  const { token, service } = req.body;
  if (!token || !service) return res.status(400).json({ error: 'token & service required' });

  try {
    const data = jwt.verify(token, SECRET);

    if (data.svc !== service) {
      return res.status(403).json({ error: 'Invalid service scope' });
    }

    const rec = issuedTokens[token];
    if (!rec) return res.status(400).json({ error: 'Unknown token' });
    if (rec.used) return res.status(403).json({ error: 'Token already used' });

    rec.used = true;

    const user = USERS[data.sub];
    if (!user) return res.status(404).json({ error: 'User not found' });

    let result = {};
    switch (service) {
      case 'ALCOHOL_VERIFICATION':
        result = { eligible: user.over21 };
        break;
      case 'BUDI95':
        result = { eligible: user.budi95 };
        break;
      case 'MYKASIH':
        result = { eligible: user.mykasih };
        break;
      case 'STUDENT_VERIFICATION':
        result = { isStudent: user.student };
        break;
      case 'MYJPJ':
        result = { jpj_valid: user.myjpj_valid };
        break;
      case 'VOTING':
        result = { votingEligible: user.voting_eligible };
        break;
      case 'MEDICAL_EMERGENCY':
        result = { emergency: user.emergency };
        break;
      default:
        return res.status(400).json({ error: 'Unknown service' });
    }

    return res.json({ success: true, result });
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token', details: err.message });
  }
});

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () =>
  console.log(`✅ Server running on http://0.0.0.0:${PORT}`)
);

