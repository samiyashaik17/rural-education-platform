// server.js - simple express API that reads local PouchDB (demo/stub)
const express = require('express');
const bodyParser = require('body-parser');
const PouchDB = require('pouchdb');
PouchDB.plugin(require('pouchdb-find'));
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors());

const db = new PouchDB('edu_db'); // server-side DB (local LevelDB storage)

// simple endpoint: list recent progress docs
app.get('/api/progress/recent', async (req, res) => {
  try {
    const result = await db.allDocs({ include_docs: true, descending: true, limit: 100 });
    const docs = result.rows.map(r => r.doc);
    res.json({ ok: true, docs });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// optional: accept a progress doc pushed from client (demo)
app.post('/api/progress', async (req, res) => {
  try {
    const doc = req.body;
    if (!doc || !doc._id) {
      doc._id = 'progress:server:' + Date.now();
    }
    const r = await db.put(doc);
    res.json({ ok: true, result: r });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));

