export const registerValidation = (data) => {
    const errors = [];

    if (!data.name) {
        errors.push("Name is required");
    }

    if (!data.email) {
        errors.push("Email is required");
    }

    if (!data.password) {
        errors.push("Password is required");
    }

    if (!data.phone) {
        errors.push("Phone is required");
    }

    if (!data.role) {
        errors.push("Role is required");
    }

    if (data.password && data.password.length < 6) {
        errors.push("Password must be at least 6 characters");
    }

    if (
        data.role &&
        !["customer", "owner"].includes(data.role)
    ) {
        errors.push("Role must be customer or owner");
    }

    return errors;
};

export const loginValidation = (data) => {
    const errors = [];

    if (!data.email) {
        errors.push("Email is required");
    }

    if (!data.password) {
        errors.push("Password is required");
    }

    return errors;
};

export const forgotPasswordValidation = (data) => {
    const errors = [];

    if (!data.email) {
        errors.push("Email is required");
    }

    return errors;
};

export const resetPasswordValidation = (data) => {
  const errors = [];

  if (!data.resetToken) {
    errors.push("Reset token is required");
  }

  if (!data.newPassword) {
    errors.push("New password is required");
  }

  if (
    data.newPassword &&
    data.newPassword.length < 6
  ) {
    errors.push(
      "New password must be at least 6 characters"
    );
  }

  return errors;
};