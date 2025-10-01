import express from 'express'
import {getproduct,addproduct} from '../controller/usercontroller.js'
const router=express.Router()
router.get('/user',getproduct)
router.post('/add',addproduct)
export default router;