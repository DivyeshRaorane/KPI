import express from 'express';
import { getAllKpis } from '../controller/kpi_data.controller.js';

const router = express.Router();

router.get('/getkpi', getAllKpis);

export default router;