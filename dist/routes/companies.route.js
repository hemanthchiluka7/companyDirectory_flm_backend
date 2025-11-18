"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const company_controller_1 = require("../controller/company.controller");
const router = (0, express_1.Router)();
router.get('/', company_controller_1.getAllCompanies);
router.get('/:id', company_controller_1.getCompanyById);
exports.default = router;
