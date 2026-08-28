// export const validate = (validationFunction) => {
//     return (req, res, next) => {

//         const errors = validationFunction(req.body);

//         if (errors.length > 0) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Validation failed",
//                 errors
//             });
//         }

//         next();
//     };
// };

// export const validate = (validationFunction, source = "body") => {
//     return (req, res, next) => {
//         const data = {
//             body: req.body,
//             params: req.params,
//             query: req.query
//         };

//         const errors = validationFunction(data[source]);

//         if (errors.length > 0) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Validation failed",
//                 errors
//             });
//         }

//         next();
//     };
// };
export const validate = (validationFunction, source = "body") => {

    return (req, res, next) => {


        const data = {
            body: req.body,
            params: req.params,
            query: req.query
        };

        const errors = validationFunction(data[source]);



        if (errors.length > 0) {

        

            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors
            });
        }

    
        next();
    };
};