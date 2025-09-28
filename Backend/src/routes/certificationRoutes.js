import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { body } from 'express-validator';
import { authenticate, authorizeAdmin } from '../middleware/auth.js';
import {
	createCertification,
	listMyCertifications,
	getCertificationById,
	adminListAll,
	adminUpdateStatus,
} from '../controllers/certificationController.js';

const router = Router();

// Multer storage config - local uploads
const storage = multer.diskStorage({
	destination: (req, file, cb) => cb(null, path.join(process.cwd(), 'src', 'uploads')),
	filename: (req, file, cb) => {
		const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
		const ext = path.extname(file.originalname);
		cb(null, `${unique}${ext}`);
	},
});

const upload = multer({ storage });

// Employee routes
router.post(
	'/',
	authenticate,
	upload.single('certificateFile'),
	[
		body('certificationName').notEmpty(),
		body('issuingOrganization').notEmpty(),
		body('dateOfCompletion').isISO8601().toDate(),
		body('certificationType').notEmpty(),
	],
	createCertification
);

router.get('/', authenticate, listMyCertifications);
router.get('/:id', authenticate, getCertificationById);

// Admin routes
router.get('/admin/all', authenticate, authorizeAdmin, adminListAll);
router.patch('/admin/:id/status', authenticate, authorizeAdmin, adminUpdateStatus);

export default router;






