import express from 'express'
import { insertDatas ,checkLogin} from '../controllers/authController.js'
import { checkToken } from '../middleware/verification.js'

const routes = express.Router()


routes.post('/register',insertDatas)
routes.post('/login',checkLogin)

export default routes


// http://localhost:5000/api/auth/register
// http://localhost:5000/api/auth/login