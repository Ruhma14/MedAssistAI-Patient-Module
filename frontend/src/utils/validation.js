export const isEmail = (value = '') => /^\S+@\S+\.\S+$/.test(value);
export const isRequired = (value = '') => value.trim().length > 0;

export function validatePassword(password = '') {
  return password.length >= 6;
}
