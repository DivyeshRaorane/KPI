import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import kpiRoutes from './route/kpi_data.route.js'

dotenv.config()
const app = express();

app.use(cors());
app.use(express.json());

app.get('/test', (req, res) => {
  res.send('Backend is working 🚀');
});

app.use('/api', kpiRoutes)



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});