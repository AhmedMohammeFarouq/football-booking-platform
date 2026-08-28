export const parseFieldData = async (req, res, next) => {
    try {

        // Convert pricePerHour from String to Number
        if (req.body.pricePerHour !== undefined) {
            req.body.pricePerHour = Number(req.body.pricePerHour);
        }

        // Convert amenities from String to Array
        if (req.body.amenities !== undefined) {
            req.body.amenities = req.body.amenities
                .split(",")
                .map(item => item.trim())
                .filter(item => item !== "");
        }
        next();

    } catch (error) {
        next(error);
    }
};