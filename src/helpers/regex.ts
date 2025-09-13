export const password = {
  regex:
    /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?\d)(?=.*?[$@!%*?&.])(?=.*?[^\w\s]).{8,}$/,
  message:
    'Password must contain at least one letter, number and special character',
};

export const email = {
  regex:
    /^[a-zA-Z]+([.-]?[a-zA-Z0-9]+)*@[a-zA-Z.-]+\.[a-zA-Z]{2,}(;\s*[a-zA-Z]+([.-]?[a-zA-Z0-9]+)*@[a-zA-Z.-]+\.[a-zA-Z]{2,})*$/,
  message: 'Not a valid email address or format.',
};
