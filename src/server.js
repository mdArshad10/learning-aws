import "dotenv/config"
import express from 'express'
import morgan from 'morgan'
import helmet from 'helmet'
import cors from 'cors'
import userRoutes from './routes/user.routes.js'

const app = express();

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(morgan("dev"))
app.use(helmet())
app.use(cors({
    origin:process.env.ORIGIN,
    methods:["POST","GET","PUT","DELETE"],
    credentials:true
}))

app.use('/api/v1',userRoutes);

const port = process.env.PROT ?? 3000;
app.listen(port,()=>{
    console.log(`The server is running at port => ${port}`);
})
