const express = require('express');

// HANDLERS
const {
  getAllUsers,
  createUser,
  getUser,
  checkID,
} = require('../controllers/userController');

const router = express.Router();

router.param('id', checkID);

router.route('/').get(getAllUsers).post(createUser);
router.route('/:id').get(getUser);

module.exports = router;
