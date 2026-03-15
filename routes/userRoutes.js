import express from 'express'
import authenticateJWT from '../middleware/authenticateJWT.js'
import authorizeRole from '../middleware/authorizeRole.js'
import {
  register,
  login,
  updateEmail,
  deleteAccount,
  updateRole,
  refreshToken,
  getProfile,
} from '../controllers/userController.js'

const router = express.Router()

router.post('/register', register)
router.post('/login', login)

router.put('/update-email', authenticateJWT, updateEmail)
router.delete('/delete-account', authenticateJWT, deleteAccount)
router.put('/update-role', authenticateJWT, authorizeRole('admin'), updateRole)
router.post('/refresh-token', authenticateJWT, refreshToken)
router.get('/profile', authenticateJWT, getProfile)

export default router
