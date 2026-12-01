const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('เซิร์ฟเวอร์ทำงานอยู่'));

app.get('/todo', async (req, res) => {
  const r = await fetch('https://jsonplaceholder.typicode.com/todos/1');
  res.json(await r.json());
});

app.listen(process.env.PORT || 3000);
