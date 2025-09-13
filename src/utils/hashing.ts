import * as bcrypt from 'bcrypt';

const cryptPassword = async (password: string): Promise<string> => {
  return bcrypt.hash(password, 10);
};

const comparePassword = async (plainPass: string, hashPass: string) => {
  return bcrypt.compare(plainPass, hashPass);
};

export { comparePassword, cryptPassword };
