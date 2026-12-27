import { changeUserRole, listUsers } from '../services/userService.js';
import { publicUser } from '../utils/publicUser.js';

export async function getUsers(req, res) {
  const users = await listUsers();
  return res.json(users.map(publicUser));
}

export async function updateUserRole(req, res) {
  const user = await changeUserRole(req.params.id, req.body?.role);
  return res.json({ user: publicUser(user) });
}
