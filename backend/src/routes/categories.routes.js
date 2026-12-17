import { Router } from 'express';
import { requireJson } from '../middleware/requireJson.js';
import { products } from './products.routes.js';

export const categories = [
  { id: 1, name: 'Футболки', image: '/images/1.webp' },
  { id: 2, name: 'Джинсы', image: '/images/2.webp' },
  { id: 3, name: 'Худи', image: '/images/11.webp' },
  { id: 4, name: 'Куртки', image: '/images/4.webp' },
  { id: 5, name: 'Рубашки', image: '/images/13.webp' },
  { id: 6, name: 'Брюки', image: '/images/14.webp' },
  { id: 7, name: 'Платья', image: '/images/7.webp' },
  { id: 8, name: 'Свитеры', image: '/images/8.webp' },
];
let nextId = 9;
export const categoriesRouter = Router();

function categoryError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function validateCategory(category) {
  if (typeof category.name !== 'string' || !category.name.trim()) {
    return 'Введите название категории';
  }
  if (typeof category.image !== 'string' || !(category.image.startsWith('/images/') || (/^https?:\/\//i.test(category.image) && URL.canParse(category.image)))) {
    return 'Укажите ссылку на фотографию';
  }
  if (categories.some((c) => c.id !== category.id && c.name.toLowerCase() === category.name.trim().toLowerCase())) {
    return 'Категория с таким названием уже есть';
  }
}

categoriesRouter.get('/', (req, res) => {
  const q = String(req.query.q ?? '').trim().toLowerCase();
  res.json(categories.filter((c) => c.name.toLowerCase().includes(q)));
});

categoriesRouter.get('/:id', (req, res, next) => {
  const category = categories.find((c) => c.id === Number(req.params.id));
  if (!category) return next(categoryError(404, 'Категория не найдена'));
  res.json(category);
});

categoriesRouter.post('/', requireJson, (req, res, next) => {
  const { name, image } = req.body ?? {};
  const message = validateCategory({ name, image });
  if (message) return next(categoryError(400, message));

  const category = { id: nextId++, name: name.trim(), image };
  categories.push(category);
  res.status(201).json(category);
});

categoriesRouter.patch('/:id', requireJson, (req, res, next) => {
  const category = categories.find((c) => c.id === Number(req.params.id));
  if (!category) return next(categoryError(404, 'Категория не найдена'));

  if (req.body?.name === undefined && req.body?.image === undefined) {
    return next(categoryError(400, 'Укажите название или фотографию'));
  }
  const { name = category.name, image = category.image } = req.body;
  const message = validateCategory({ id: category.id, name, image });
  if (message) return next(categoryError(400, message));

  category.name = name.trim();
  category.image = image;
  res.json(category);
});

categoriesRouter.delete('/:id', (req, res, next) => {
  const id = Number(req.params.id);
  const index = categories.findIndex((c) => c.id === id);
  if (index === -1) return next(categoryError(404, 'Категория не найдена'));
  if (products.some((p) => p.categoryId === id)) {
    return next(categoryError(400, 'Сначала перенесите или удалите товары этой категории'));
  }
  categories.splice(index, 1);
  res.sendStatus(204);
});
