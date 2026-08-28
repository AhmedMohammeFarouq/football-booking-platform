const validateCreateReview = (data) => {
  const errors = [];

  if (!data.fieldId) errors.push("fieldId is required");

  if (!data.bookingId) errors.push("bookingId is required");

  if (!data.rating || data.rating < 1 || data.rating > 5) {
    errors.push("rating is required and must be between 1 and 5");
  }
  if (!data.comment || data.comment.trim() === "") {
    errors.push("comment is required");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

const validateUpdateReview = (data) => {
  const errors = [];

  if (data.rating !== undefined && (data.rating < 1 || data.rating > 5)) {
    errors.push("rating must be between 1 and 5");
  }
  if (data.comment !== undefined && data.comment.trim() === "") {
    errors.push("comment cannot be empty");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

module.exports = {
  validateCreateReview,
  validateUpdateReview,
};
