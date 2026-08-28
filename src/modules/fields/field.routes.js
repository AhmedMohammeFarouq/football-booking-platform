import express from "express";

import authMiddleware from "../../middlewares/auth.middleware.js";
import allowRoles from "../../middlewares/role.middleware.js";
import { validate } from "../../middlewares/validation.middleware.js";
import * as fieldController from "./field.controller.js";
import { fieldIdValidation, updateFieldValidation, searchFieldsValidation, filterByFieldTypeValidation, filterByPriceValidation } from "./field.validation.js";
import upload from "../../middlewares/upload.middleware.js";
import {
    createFieldValidation
} from "./field.validation.js";
import { parseFieldData } from "../../middlewares/parseFieldData.middleware.js";
const router = express.Router();

router.post(
    "/create",
    authMiddleware,
    allowRoles("owner"),
    upload.array("images", 10),
    parseFieldData,
    validate(createFieldValidation),
    fieldController.createFieldController
);
router.get(
    "/allFields",
    fieldController.getAllFieldsController
);
router.get(
    "/search",
    validate(searchFieldsValidation, "query"),
    fieldController.searchFieldsController
);
router.get(
    "/type",
    validate(filterByFieldTypeValidation, "query"),
    fieldController.filterFieldsByFieldTypeController
);

router.get(
    "/price",
    validate(filterByPriceValidation, "query"),
    fieldController.filterFieldsByPriceController
);

router.get(
    "/getFieldById/:id",
    validate(fieldIdValidation, "params"),
    fieldController.getFieldByIdController
);
router.put(
    "/updateField/:id",
    authMiddleware,
    allowRoles("owner"),
    upload.array("images", 10),
    parseFieldData,
    validate(fieldIdValidation, "params"),
    validate(updateFieldValidation),
    fieldController.updateFieldController
);


router.delete(
    "/deleteField/:id",
    authMiddleware,
    allowRoles("owner"),
    validate(fieldIdValidation, "params"),
    fieldController.deleteFieldController
);


export default router;