require('dotenv').config();
const app = require('./app')

const connectDB = require('./config/db')
connectDB();

const PORT  = process.env.PORT || 8000

app.get('/', (req,res)=>{
    res.status(200).json({
        status:'ok'
    })
})

app.listen(PORT, ()=>console.log("Server is listening to port : ", PORT))