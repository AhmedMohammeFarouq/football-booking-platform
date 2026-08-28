import Field from "./field.model.js";
import uploadToCloudinary from "../../utils/uploadToCloudinary.js";

export const createField = async (userId, data, files) => {

  const imageUrls = [];

  if (files && files.length > 0) {

    for (const file of files) {

      const result = await uploadToCloudinary(
        file.buffer,
        "football-booking/fields"
      );

      imageUrls.push(result.secure_url);
    }
  }

  const field = await Field.create({
    owner: userId,

    ...data,

    images: imageUrls
  });

  return field;
};

export const getAllFields = async () => {
  const fields = await Field.find({
    status: "active"
  }).populate("owner", "name email phone");

  return fields;
};
export const getFieldById = async (fieldId) => {
  const field = await Field.findOne({
    _id: fieldId,
    status: "active"
  }).populate("owner", "name email phone");

  if (!field) {
    const error = new Error("Field not found");
    error.statusCode = 404;
    throw error;
  }

  return field;
};
// export const updateField = async (fieldId, userId, data) => {
//   const field = await Field.findOne({
//     _id: fieldId,
//     owner: userId
//   });

//   if (!field) {
//     const error = new Error("Field not found or you are not the owner");
//     error.statusCode = 404;
//     throw error;
//   }

//   const updatedField = await Field.findByIdAndUpdate(
//     fieldId,
//     data,
//     {
//       new: true,
//       runValidators: true
//     }
//   ).populate("owner", "name email phone");

//   return updatedField;
// };
// export const updateField = async (fieldId, userId, data, files) => {

//   const field = await Field.findOne({
//     _id: fieldId,
//     owner: userId

//   });

//   if (!field) {
//     const error = new Error(
//       "Field not found or you are not the owner"
//     );

//     error.statusCode = 404;
//     throw error;
//   }

//   const updatedField = await Field.findByIdAndUpdate(
//     fieldId,
//     data,
//     {
//       new: true,
//       runValidators: true
//     }
//   ).populate("owner", "name email phone");

//   return updatedField;
// };

export const updateField = async (fieldId, userId, data, files) => {

  const field = await Field.findOne({
    _id: fieldId,
    owner: userId
  });

  if (!field) {
    const error = new Error(
      "Field not found or you are not the owner"
    );

    error.statusCode = 404;
    throw error;
  }

  // =========================
  // Upload new images
  // =========================
  if (files && files.length > 0) {

    // Check maximum 10 images
    if (field.images.length + files.length > 10) {
      const error = new Error(
        "You can upload maximum 10 images"
      );

      error.statusCode = 400;
      throw error;
    }

    const uploadedImages = [];

    for (const file of files) {

      const result = await uploadToCloudinary(
        file.buffer,
        "football-booking/fields"
      );

      uploadedImages.push(result.secure_url);
    }

    // Add new images to old images
    data.images = [
      ...field.images,
      ...uploadedImages
    ];
  }

  const updatedField = await Field.findByIdAndUpdate(
    fieldId,
    data,
    {
      new: true,
      runValidators: true
    }
  ).populate("owner", "name email phone");

  return updatedField;
};
export const deleteField = async (fieldId, userId) => {
  const field = await Field.findOneAndDelete({
    _id: fieldId,
    owner: userId
  });

  if (!field) {
    const error = new Error(
      "Field not found or you are not the owner"
    );

    error.statusCode = 404;
    throw error;
  }

  return field;
};

export const searchFields = async (search) => {
  const fields = await Field.find({
    $or: [
      {
        name: {
          $regex: search,
          $options: "i"
        }
      },
      {
        location: {
          $regex: search,
          $options: "i"
        }
      }
    ]
  }).populate("owner", "name email phone");

  return fields;
};
export const filterFieldsByFieldType = async (fieldType) => {

  const fields = await Field.find({
    fieldType: fieldType
  }).populate("owner", "name email phone");

  return fields;
};
export const filterFieldsByPrice = async (minPrice, maxPrice) => {
  const filter = {};

  if (minPrice !== undefined) {
    filter.pricePerHour = {
      $gte: Number(minPrice)
    };
  }

  if (maxPrice !== undefined) {
    filter.pricePerHour = {
      ...filter.pricePerHour,
      $lte: Number(maxPrice)
    };
  }

  const fields = await Field.find(filter)
    .populate("owner", "name email phone");

  return fields;
};