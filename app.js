require('dotenv').config()
const express = require('express')
const ejs = require ('ejs')
const DbCon = require('./app/config/db')
const path=require('path')
const cors=require('cors')
const app = express()

DbCon()
app.use(cors())

app.set('view engine','ejs')
app.set('views', 'views')

app.use(express.static('public'))

app.use('uploads',express.static(path.join(__dirname,'/uploads')))
app.use('/uploads',express.static('uploads')); 

app.use(express.json())




const recordRouter = require('./app/routes/recordRouter')
app.use('/api',recordRouter)

const userRouter = require('./app/routes/userRouter')
app.use('/api',userRouter)

const PORT = 6006
app.listen(PORT,() => {
    console.log(`server is running ${PORT}`);
    
})