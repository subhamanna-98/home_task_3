

const express = require('express');


const AdminAuthCheck = require('../middlewire/adminAuthChek');
const RoleAuthCheck = require('../middlewire/roleAuthChek');
const recordController = require('../controller/recordController');
const router = express.Router();

router.post('/create',AdminAuthCheck,recordController.createRecord)

router.get('/read',AdminAuthCheck,recordController.readRecord)


router.put('/update/:id',AdminAuthCheck,RoleAuthCheck('admin', 'manager'),recordController.updateRecord)

router.delete('/delet/:id',AdminAuthCheck,RoleAuthCheck('admin'),recordController.deleteRecord)



module.exports = router