import cloudinary from "../config/cloudinary.js";

const uploadToCloudinary = (buffer, folder) => {

    return new Promise((resolve, reject) => {

        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder
            },

            (error, result) => {

                if (error) {

                    console.log("========== CLOUDINARY UPLOAD ERROR ==========");
                    console.log(error);
                    console.log("=============================================");

                    reject(error);
                    return;
                }

                resolve(result);
            }
        );

        uploadStream.end(buffer);
    });
};

export default uploadToCloudinary;