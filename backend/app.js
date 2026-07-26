import express from "express";
import cors from 'cors';
import productRoutes from "./routes/productRoutes.js";
import authRoutes from './routes/authRoutes.js';
import logRoutes from './routes/logRoutes.js';
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/logs', logRoutes);
app.use("/api/auth",authRoutes );
app.use("/api/products", productRoutes);


app.get("/", (res) => {
    res.send('Gestion Stock API is up and runing...')
});



export default app