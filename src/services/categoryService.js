import { Category } from '../models/Category.js';
import { Ticket } from '../models/Ticket.js';
import { HttpError } from '../utils/httpError.js';

export function listCategories() {
  return Category.find().sort({ name: 1 });
}

export async function createCategory(data = {}) {
  const { name, description = '' } = data ?? {};
  if (typeof name !== 'string' || !name.trim()) throw new HttpError(400, 'name obligatoire');
  return Category.create({ name, description });
}

export async function updateCategory(id, data = {}) {
  const { name, description = '' } = data ?? {};
  if (typeof name !== 'string' || !name.trim()) throw new HttpError(400, 'name obligatoire');
  const category = await Category.findByIdAndUpdate(id, { name, description }, {
    returnDocument: 'after',
    runValidators: true
  });
  if (!category) throw new HttpError(404, 'Catégorie introuvable');
  return category;
}

export async function deleteCategory(id) {
  if (!await Category.exists({ _id: id })) throw new HttpError(404, 'Catégorie introuvable');
  if (await Ticket.exists({ category: id })) {
    throw new HttpError(409, 'Impossible de supprimer une catégorie utilisée par des tickets');
  }
  await Category.findByIdAndDelete(id);
  return { message: 'Catégorie supprimée' };
}
