import express from 'express';
import { catalogue, upsertCatalogue } from '../controllers/catalogue.controller.js';
const router = express.Router();

router.post('/upsert', upsertCatalogue);
router.get('/styles', catalogue);

export default router;
