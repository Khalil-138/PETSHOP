import express from 'express'
import ControllerDog from '../controller/users.js'
import authMiddleware from '../middleware/auth.js'

const router = express.Router()

router.post('/login', ControllerDog.Login)

router.get('/dog/context', ControllerDog.FindOne)
router.post('/dog/', ControllerDog.Create)
router.put('/dog/', ControllerDog.Update)
router.delete('/dog/', ControllerDog.Delete)

router.get('/dogs', ControllerDog.FindAll)
router.get('/dog/:id', ControllerDog.FindOne)
router.post('/dog/admin', ControllerDog.Create)
router.put('/dog/:id', ControllerDog.Update)
router.delete('/dog/:id', ControllerDog.Delete)

export default router