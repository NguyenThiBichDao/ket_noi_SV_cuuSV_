
const express = require('express');
const router = express.Router();

const {
  layHoSoCaNhan,
  capNhatHoSoCaNhan
} = require('../controllers/userController');

const {
  xacThucToken
} = require('../middleware/authMiddleware');

router.use(xacThucToken);

router.get('/profile', layHoSoCaNhan);
router.put('/profile', capNhatHoSoCaNhan);

module.exports = router;
