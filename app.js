const express = require('express')
const authRoutes = require('./routes/authRoute')

const app = express();
// Note : WE can user AUTH middileware as well for big applications , for now I am making it simple auth
app.use(express.json())
app.use('/auth', authRoutes)

module.exports = app;