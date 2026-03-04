import express from 'express';
import Contact from '../models/Contact.js';
import { sendNotification } from '../utils/mailer.js';

const router = express.Router();

// @route   POST /api/contact
// @desc    Save a new contact inquiry and send email notification
router.post('/', async (req, res) => {
    console.log('📥 Incoming POST /api/contact:', req.body);

    try {
        const { name, phone, email, serviceRequired, message } = req.body;

        // Validate required fields
        if (!name || !name.trim()) {
            return res.status(400).json({ success: false, message: 'Name is required' });
        }
        if (!phone || !phone.trim()) {
            return res.status(400).json({ success: false, message: 'Phone number is required' });
        }
        if (!serviceRequired || !serviceRequired.trim()) {
            return res.status(400).json({ success: false, message: 'Service is required' });
        }

        // Create and save inquiry
        const inquiry = await Contact.create({
            name: name.trim(),
            phone: phone.trim(),
            email: email ? email.trim() : undefined,
            serviceRequired: serviceRequired.trim(),
            message: message ? message.trim() : undefined
        });

        console.log('✅ Inquiry saved to MongoDB:', inquiry._id);

        // Send email notification (non-blocking)
        sendNotification(inquiry);

        res.status(201).json({
            success: true,
            message: 'Inquiry submitted successfully! We will contact you soon.'
        });

    } catch (err) {
        if (err.name === 'ValidationError') {
            const messages = Object.values(err.errors).map(e => e.message);
            return res.status(400).json({ success: false, message: messages.join(', ') });
        }

        console.error('❌ Contact API Error:', err);
        res.status(500).json({
            success: false,
            message: 'Something went wrong. Please try again later.'
        });
    }
});

export default router;
