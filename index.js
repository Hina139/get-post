import express from 'express'
import router from './router/userroutes.js'
const app=express()
app.use(express.json())
app.use('/',router)

app.listen('5000',()=>{
    console.log('working')
})