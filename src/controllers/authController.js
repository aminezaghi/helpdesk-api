import { loginUser, registerUser } from '../services/authService.js';
import { publicUser } from '../utils/publicUser.js';

export async function register(req, res) {
  const user = await registerUser(req.body ?? {});
  return res.status(201).json({ user: publicUser(user) });
}

export async function login(req, res) {
  const { token, user } = await loginUser(req.body ?? {});
  return res.json({ token, user: publicUser(user) });
}
