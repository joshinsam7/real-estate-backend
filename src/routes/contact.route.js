import express from 'express';
import { sendContactEmail } from '../controllers/contact.controller.js';
import { validateContactData } from '../middlewares/validation.js';

const router = express.Router();

router.post('/contact', validateContactData, sendContactEmail);

export default router;