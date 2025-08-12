/* Form configuration */
export const FORM_CONFIG = {
  validation: {
    emailRegex: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
    passwordMinLength: 8,
    usernameMaxLength: 20
  },
  errorMessages: {
    requiredField: 'This field is required.',
    invalidEmail: 'Please enter a valid email address.',
    passwordTooShort: 'Password must be at least 8 characters long.'
  },
  successMessages: {
    formSubmitted: 'Your form has been submitted successfully.'
  }
};