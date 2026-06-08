const express = require('express');
const app = express();
app.use(express.json());
app.get('/api/islive', (req, res) => {
  return res.status(200).json({ message: 'api live', status: 'working' });
});
app.listen(3000, () => {
  console.log('App is running');
});
