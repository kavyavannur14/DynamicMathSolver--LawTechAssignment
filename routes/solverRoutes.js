const express = require('express');
const router = express.Router();
const mathController = require('../controllers/mathController');

router.post('/solve/trigonometry', mathController.solveTrigonometry);

router.post('/solve/compound-interest', mathController.solveCompoundInterest);

module.exports = router;
