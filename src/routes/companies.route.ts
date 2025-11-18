import { Router } from 'express';
import { getAllCompanies, getCompanyById } from '../controller/company.controller';
const router = Router();

router.get('/', getAllCompanies);
router.get('/:id', getCompanyById);

export default router;