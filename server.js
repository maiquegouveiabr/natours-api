require('@dotenvx/dotenvx').config({ path: './.env' });
const mongoose = require('mongoose');
const app = require('./app');

mongoose.connect(process.env.DATABASE).then(() => {
  console.log('MongoDB connection successful!');
});

// SERVER CONFIGURATIONS
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`App running on port ${port}...`);
});
