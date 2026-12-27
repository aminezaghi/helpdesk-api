import {
  createCategory as createCategoryService,
  deleteCategory as deleteCategoryService,
  listCategories,
  updateCategory as updateCategoryService
} from '../services/categoryService.js';

export async function getCategories(req, res) {
  return res.json(await listCategories());
}

export async function createCategory(req, res) {
  return res.status(201).json(await createCategoryService(req.body ?? {}));
}

export async function updateCategory(req, res) {
  return res.json(await updateCategoryService(req.params.id, req.body ?? {}));
}

export async function deleteCategory(req, res) {
  return res.json(await deleteCategoryService(req.params.id));
}
