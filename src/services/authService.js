import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { HttpError } from '../utils/httpError.js';

export async function registerUser(data = {}) {
  const { name, email, password } = data ?? {};
  if (typeof name !== 'string' || !name.trim() ||
      typeof email !== 'string' || !email.trim() ||
      typeof password !== 'string' || !password) {
    throw new HttpError(400, 'name, email et password sont obligatoires');
  }
  if (password.length < 8) throw new HttpError(400, 'Le mot de passe doit contenir au moins 8 caractères');

  const normalizedEmail = email.trim().toLowerCase();
  if (await User.exists({ email: normalizedEmail })) {
    throw new HttpError(409, 'Email déjà utilisé');
  }

  const hash = await bcrypt.hash(password, 10);
  return User.create({ name, email: normalizedEmail, password: hash });
}

export async function loginUser(data = {}) {
  const { email, password } = data ?? {};
  if (typeof email !== 'string' || !email.trim() ||
      typeof password !== 'string' || !password) {
    throw new HttpError(400, 'email et password sont obligatoires');
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new HttpError(401, 'Identifiants invalides');
  }

  const token = jwt.sign(
    { userId: user._id.toString(), role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
  );
  return { token, user };
}
