import { config } from 'dotenv'
import express from 'express'
import { connectDB } from './config/db.js'
import AdminRouter from './router/admin.router.js'

config()

const app=express()
const PORT=+process.env.PORT;

app.use(express.json())
await connectDB()
app.use('/admin',AdminRouter)
app.listen(PORT,()=>console.log('server running on port',PORT))