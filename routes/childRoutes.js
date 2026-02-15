const express = require('express');
const router = express.Router();

const childController = require('../controllers/childController');

// Add child
router.post('/children', childController.addChild);
router.get('/children', childController.getAvailableChildren);
router.post('/apply', childController.applyForAdoption);
router.patch('/applications/:id/approve', childController.approveApplication);
router.patch('/applications/:id/reject', childController.rejectApplication);
router.get('/applications', childController.getAllApplications);
router.get('/match/:familyId', childController.matchChildren);





module.exports = router;
