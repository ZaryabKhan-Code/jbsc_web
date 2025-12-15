
const express = require('express')
const router = express.Router()

const authMiddleware = require('../middleware/auth')

const userController = require('../controller/user.controller')

router.get('/list', authMiddleware, userController.list.bind(userController))
router.get('/edit/:id', authMiddleware, userController.edit)
router.put('/update', authMiddleware, userController.update)
router.delete('/delete/:id', authMiddleware, userController.delete.bind(userController))

module.exports = router;
