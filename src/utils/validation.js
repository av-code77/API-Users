export const AGE_MIN = 1;
export const AGE_MAX = 100;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_REGEX = /^[\p{L}\s'-]+$/u;

export const validation = (values) => {
  const errors = {};

  const name = String(values.name ?? "").trim();
  const age = String(values.age ?? "").trim();
  const email = String(values.email ?? "").trim();

  // Name
  if (!name) errors.name = "Name is required";
  else if (name.length < 2) errors.name = "Name must be at least 2 characters";
  else if (name.length > 50) errors.name = "Name must be 50 characters or less";
  else if (!NAME_REGEX.test(name)) errors.name = "Name can contain only letters";

  // Age
  if (!age) errors.age = "Age is required";
  else if (!Number.isInteger(Number(age))) errors.age = "Age must be a whole number";
  else if (Number(age) < AGE_MIN || Number(age) > AGE_MAX)
    errors.age = `Age must be between ${AGE_MIN} and ${AGE_MAX}`;

  // Email
  if (!email) errors.email = "Email is required";
  else if (!EMAIL_REGEX.test(email)) errors.email = "Enter a valid email address";

  return errors;
};