

const express = require('express');
const adminController = require('../controller/adminController');
const employeeController = require('../controller/employeeController');
const managerController = require('../controller/managerController');

const router = express.Router();


// admin
router.post('/admin/register',adminController.AdminRegister)
router.post('/admin/login',adminController.AdminLogin)

// employee
router.post('/employee/register',employeeController.EmployeeRegister)
router.post('/employee/login',employeeController.EmployeeLogin)

// manager

router.post('/manager/register',managerController.ManagerRegister)
router.post('/manager/login',managerController.ManagerLogin)



module.exports = router