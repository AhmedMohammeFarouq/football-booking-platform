import * as fieldService from "./field.service.js";
export const createFieldController = async (req, res, next) => {
    try {
        const field = await fieldService.createField(
            req.user._id,
            req.body,
            req.files
        );

        res.status(201).json({
            success: true,
            message: "Field created successfully",
            data: field
        });

    } catch (error) {
        next(error);
    }
};

export const getAllFieldsController = async (req, res, next) => {
    try {
        const fields = await fieldService.getAllFields();

        res.status(200).json({
            success: true,
            data: fields
        });
    } catch (error) {
        next(error);
    }
};
export const getFieldByIdController = async (req, res, next) => {
    try {
        const field = await fieldService.getFieldById(req.params.id);

        res.status(200).json({
            success: true,
            data: field
        });
    } catch (error) {
        next(error);
    }
};

// export const updateFieldController = async (req, res, next) => {
//     try {
//         const field = await fieldService.updateField(
//             req.params.id,
//             req.user._id,
//             req.body
//         );

//         res.status(200).json({
//             success: true,
//             message: "Field updated successfully",
//             data: field
//         });
//     } catch (error) {
//         next(error);
//     }
// };
export const updateFieldController = async (req, res, next) => {
    try {

        const field = await fieldService.updateField(
            req.params.id,
            req.user._id,
            req.body,
            req.files
        );

        res.status(200).json({
            success: true,
            message: "Field updated successfully",
            data: field
        });

    } catch (error) {
        next(error);
    }
};
export const deleteFieldController = async (req, res, next) => {
    try {
        await fieldService.deleteField(
            req.params.id,
            req.user._id
        );

        res.status(200).json({
            success: true,
            message: "Field deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

export const searchFieldsController = async (req, res, next) => {
    try {
        const { search } = req.query;

        const fields = await fieldService.searchFields(search);

        res.status(200).json({
            success: true,
            data: fields
        });
    } catch (error) {
        next(error);
    }
};
export const filterFieldsByFieldTypeController = async (
    req,
    res,
    next
) => {

    try {

        const { fieldType } = req.query;

        const fields = await fieldService.filterFieldsByFieldType(fieldType);

        res.status(200).json({
            success: true,
            data: fields
        });

    } catch (error) {

        next(error);

    }
};

export const filterFieldsByPriceController = async (
    req,
    res,
    next
) => {
    try {
        const { minPrice, maxPrice } = req.query;

        const fields = await fieldService.filterFieldsByPrice(
            minPrice,
            maxPrice
        );

        res.status(200).json({
            success: true,
            data: fields
        });
    } catch (error) {
        next(error);
    }
};