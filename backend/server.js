const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const clientRoutes = require('./routes/clients');
const templateRoutes = require('./routes/templates');

app.get('/', (req, res) => {
  res.send('ProposeWell backend is running!');
});

app.use('/api/clients', clientRoutes);
app.use('/api/templates', templateRoutes);
const proposalRoutes = require('./routes/proposals');
app.use('/api/proposals', proposalRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
