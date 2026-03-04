import './style.css';
import { createIcons } from 'lucide';
import {
    ArrowRight, ShieldCheck, Award, Users, Clock, ThumbsUp,
    Phone, Mail, CheckCircle, MessageCircle, MapPin, ChevronDown,
    ChevronsDown, Droplets, Hammer, Factory, Sun, Home,
    CalendarCheck, BadgeCheck, HardHat, Timer, Handshake, AlertCircle
} from 'lucide';

// ─── Lucide Icons ───
createIcons({
    icons: {
        ArrowRight, ShieldCheck, Award, Users, Clock, ThumbsUp,
        Phone, Mail, CheckCircle, MessageCircle, MapPin, ChevronDown,
        ChevronsDown, Droplets, Hammer, Factory, Sun, Home,
        CalendarCheck, BadgeCheck, HardHat, Timer, Handshake, AlertCircle
    }
});

// ─── API Base URL ───
// ⚠️ PRODUCTION: Update this to your live backend URL before deploying
// Example: 'https://yourdomain.com/api/contact' or 'https://api.yourdomain.com/api/contact'
const API_URL = '/api/contact';

// ─── Helpers ───
function setButtonLoading(btn, loading) {
    if (loading) {
        btn.disabled = true;
        btn.dataset.originalText = btn.textContent;
        btn.textContent = 'Sending...';
        btn.style.opacity = '0.7';
    } else {
        btn.disabled = false;
        btn.textContent = btn.dataset.originalText || 'Submit';
        btn.style.opacity = '1';
    }
}

function showPopup(popupEl) {
    if (popupEl) popupEl.classList.remove('hidden');
}

function hidePopup(popupEl) {
    if (popupEl) popupEl.classList.add('hidden');
}

/**
 * Submit form data to the backend API
 * @param {Object} data - form fields
 * @param {HTMLButtonElement} submitBtn
 * @param {HTMLElement} successPopup
 * @param {HTMLElement} errorPopup
 * @param {HTMLFormElement} form
 */
async function submitInquiry(data, submitBtn, successPopup, errorPopup, form) {
    setButtonLoading(submitBtn, true);
    try {
        const res = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const result = await res.json();

        if (res.ok && result.success) {
            showPopup(successPopup);
            form.reset();
        } else {
            // Show error message from server
            const errMsg = errorPopup?.querySelector('.error-message');
            if (errMsg) errMsg.textContent = result.message || 'Something went wrong.';
            showPopup(errorPopup);
        }
    } catch (err) {
        const errMsg = errorPopup?.querySelector('.error-message');
        if (errMsg) errMsg.textContent = 'Network error. Please check your connection and try again.';
        showPopup(errorPopup);
    } finally {
        setButtonLoading(submitBtn, false);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // ─── 1. Sticky Navbar Scroll ───
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 40);
        });
    }

    // ─── 2. Hamburger Toggle ───
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        navMenu.querySelectorAll('.nav-link').forEach(l => {
            l.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // ─── 3. Scroll Reveal ───
    const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    const obs = new IntersectionObserver((entries, self) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('active');
                self.unobserve(e.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => obs.observe(el));

    // ─── 4. Inquiry Form (Homepage) ───
    const form = document.getElementById('inquiry-form');
    const popup = document.getElementById('success-popup');
    const errorPopup = document.getElementById('error-popup');
    const closeBtn = document.getElementById('close-popup');
    const closeErrorBtn = document.getElementById('close-error-popup');

    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();
            const submitBtn = form.querySelector('button[type="submit"]');
            const data = {
                name: form.querySelector('#name').value,
                phone: form.querySelector('#phone').value,
                serviceRequired: form.querySelector('#service').value
            };
            submitInquiry(data, submitBtn, popup, errorPopup, form);
        });
    }
    if (closeBtn) closeBtn.addEventListener('click', () => hidePopup(popup));
    if (closeErrorBtn) closeErrorBtn.addEventListener('click', () => hidePopup(errorPopup));

    // ─── 5. Contact Form (Contact page) ───
    const contactForm = document.getElementById('contact-form');
    const contactPopup = document.getElementById('contact-popup');
    const contactErrorPopup = document.getElementById('contact-error-popup');
    const closeContactBtn = document.getElementById('close-contact-popup');
    const closeContactErrorBtn = document.getElementById('close-contact-error-popup');

    if (contactForm) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const data = {
                name: contactForm.querySelector('#c-name').value,
                email: contactForm.querySelector('#c-email').value,
                phone: contactForm.querySelector('#c-phone').value,
                serviceRequired: 'General Inquiry',
                message: contactForm.querySelector('#c-msg').value
            };
            submitInquiry(data, submitBtn, contactPopup, contactErrorPopup, contactForm);
        });
    }
    if (closeContactBtn) closeContactBtn.addEventListener('click', () => hidePopup(contactPopup));
    if (closeContactErrorBtn) closeContactErrorBtn.addEventListener('click', () => hidePopup(contactErrorPopup));
});
