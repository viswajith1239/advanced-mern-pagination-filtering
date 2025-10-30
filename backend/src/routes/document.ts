import { Router } from 'express';
import { getDocuments, downloadCsv } from '../controllers/documentController';

const router = Router();

router.get('/', getDocuments);
router.get('/download', downloadCsv);

export default router;
