import { User } from '../models/User.js';
import { HttpError } from '../utils/httpError.js';

export function listUsers() {
  return User.find().select('name email role createdAt updatedAt').sort({ createdAt: -1 });
}

export async function changeUserRole(id, role) {
  if (typeof role !== 'string' || !['USER', 'TECHNICIAN', 'ADMIN'].includes(role)) {
    throw new HttpError(400, 'role doit être USER, TECHNICIAN ou ADMIN');
  }
  const user = await User.findByIdAndUpdate(id, { role }, { returnDocument: 'after', runValidators: true });
  if (!user) throw new HttpError(404, 'Utilisateur introuvable');
  return user;
}
