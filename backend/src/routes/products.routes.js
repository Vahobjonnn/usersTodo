import { Router } from 'express';
import { requireJson } from '../middleware/requireJson.js';
import { categories } from './categories.routes.js';

export const products = [
  {
    id: 1, name: 'Футболка Oversize', price: 150, categoryId: 1,
    description: 'Свободная футболка из плотного хлопка со спущенным плечом.',
    image: '/images/1.webp', gender: 'Унисекс', status: true,
    variants: [
      { size: 'S', color: 'Black', quantity: 10 },
      { size: 'M', color: 'White', quantity: 5 },
      { size: 'L', color: 'Black', quantity: 4 },
    ],
  },
  {
    id: 2, name: 'Джинсы Wide Leg', price: 340, categoryId: 2,
    description: 'Широкие джинсы с высокой посадкой из светлого денима.',
    image: '/images/2.webp', gender: 'Женский', status: true,
    variants: [
      { size: 'XS', color: 'Blue', quantity: 3 },
      { size: 'S', color: 'Blue', quantity: 4 },
      { size: 'M', color: 'Blue', quantity: 5 },
      { size: 'L', color: 'Gray', quantity: 1 },
    ],
  },
  {
    id: 3, name: 'Худи Essential', price: 290, categoryId: 3,
    description: 'Худи из мягкого футера с капюшоном и карманом кенгуру.',
    image: '/images/3.webp', gender: 'Унисекс', status: true,
    variants: [
      { size: 'M', color: 'Gray', quantity: 6 },
      { size: 'L', color: 'Gray', quantity: 5 },
      { size: 'XL', color: 'Black', quantity: 4 },
    ],
  },
  {
    id: 4, name: 'Бомбер Vintage', price: 640, categoryId: 4,
    description: 'Коричневый бомбер с эластичными манжетами и двумя карманами.',
    image: '/images/4.webp', gender: 'Мужской', status: true,
    variants: [
      { size: 'M', color: 'Brown', quantity: 2 },
      { size: 'L', color: 'Brown', quantity: 5 },
      { size: 'XL', color: 'Black', quantity: 1 },
    ],
  },
  {
    id: 5, name: 'Рубашка Oxford', price: 210, categoryId: 5,
    description: 'Хлопковая рубашка с отложным воротником и нагрудным карманом.',
    image: '/images/5.webp', gender: 'Мужской', status: true,
    variants: [
      { size: 'S', color: 'White', quantity: 5 },
      { size: 'M', color: 'White', quantity: 7 },
      { size: 'L', color: 'Blue', quantity: 9 },
      { size: 'XL', color: 'White', quantity: 2 },
    ],
  },
  {
    id: 6, name: 'Брюки Palazzo', price: 275, categoryId: 6,
    description: 'Свободные костюмные брюки со стрелками и складками у пояса.',
    image: '/images/6.webp', gender: 'Женский', status: false,
    variants: [
      { size: 'S', color: 'Black', quantity: 0 },
      { size: 'M', color: 'Black', quantity: 0 },
      { size: 'L', color: 'Gray', quantity: 0 },
    ],
  },
  {
    id: 7, name: 'Платье Capri', price: 315, categoryId: 7,
    description: 'Летнее платье миди на тонких бретелях с ярусной юбкой.',
    image: '/images/7.webp', gender: 'Женский', status: true,
    variants: [
      { size: 'XS', color: 'Red', quantity: 7 },
      { size: 'S', color: 'Red', quantity: 8 },
      { size: 'M', color: 'White', quantity: 4 },
    ],
  },
  {
    id: 8, name: 'Свитер Cloud', price: 360, categoryId: 8,
    description: 'Свитер крупной вязки из мягкой пряжи с круглой горловиной.',
    image: '/images/8.webp', gender: 'Унисекс', status: true,
    variants: [
      { size: 'S', color: 'Beige', quantity: 2 },
      { size: 'M', color: 'Beige', quantity: 9 },
      { size: 'L', color: 'Brown', quantity: 3 },
    ],
  },
  {
    id: 9, name: 'Футболка Classic', price: 120, categoryId: 1,
    description: 'Базовая футболка прямого кроя из хлопкового трикотажа.',
    image: '/images/9.webp', gender: 'Мужской', status: true,
    variants: [
      { size: 'M', color: 'White', quantity: 15 },
      { size: 'L', color: 'White', quantity: 11 },
      { size: 'XL', color: 'White', quantity: 4 },
      { size: 'XXL', color: 'Black', quantity: 8 },
    ],
  },
  {
    id: 10, name: 'Джинсы Straight', price: 320, categoryId: 2,
    description: 'Прямые чёрные джинсы из плотного денима с пятью карманами.',
    image: '/images/10.webp', gender: 'Унисекс', status: true,
    variants: [
      { size: 'S', color: 'Black', quantity: 3 },
      { size: 'M', color: 'Black', quantity: 3 },
      { size: 'L', color: 'Blue', quantity: 6 },
    ],
  },
  {
    id: 11, name: 'Худи Forest', price: 310, categoryId: 3,
    description: 'Объёмное худи с начёсом и двойным капюшоном.',
    image: '/images/11.webp', gender: 'Мужской', status: true,
    variants: [
      { size: 'M', color: 'Green', quantity: 4 },
      { size: 'L', color: 'Green', quantity: 1 },
      { size: 'XL', color: 'Gray', quantity: 2 },
      { size: 'XXL', color: 'Green', quantity: 6 },
    ],
  },
  {
    id: 12, name: 'Куртка Safari', price: 480, categoryId: 4,
    description: 'Демисезонная куртка с четырьмя накладными карманами и поясом.',
    image: '/images/12.webp', gender: 'Женский', status: true,
    variants: [
      { size: 'XS', color: 'Beige', quantity: 4 },
      { size: 'S', color: 'Beige', quantity: 9 },
      { size: 'M', color: 'Green', quantity: 4 },
    ],
  },
  {
    id: 13, name: 'Рубашка Riviera', price: 245, categoryId: 5,
    description: 'Свободная рубашка из поплина в тонкую полоску.',
    image: '/images/13.webp', gender: 'Женский', status: false,
    variants: [
      { size: 'S', color: 'Blue', quantity: 6 },
      { size: 'M', color: 'Blue', quantity: 7 },
      { size: 'L', color: 'White', quantity: 2 },
    ],
  },
  {
    id: 14, name: 'Брюки Chino', price: 280, categoryId: 6,
    description: 'Лёгкие брюки из хлопкового твила с зауженными штанинами.',
    image: '/images/14.webp', gender: 'Мужской', status: true,
    variants: [
      { size: 'M', color: 'Beige', quantity: 2 },
      { size: 'L', color: 'Beige', quantity: 0 },
      { size: 'XL', color: 'Brown', quantity: 3 },
    ],
  },
  {
    id: 15, name: 'Платье Noir', price: 420, categoryId: 7,
    description: 'Атласное платье макси с мягкой драпировкой и открытой спиной.',
    image: '/images/15.webp', gender: 'Женский', status: true,
    variants: [
      { size: 'XS', color: 'Black', quantity: 0 },
      { size: 'S', color: 'Black', quantity: 0 },
      { size: 'M', color: 'Black', quantity: 0 },
    ],
  },
  {
    id: 16, name: 'Свитер Mocha', price: 355, categoryId: 8,
    description: 'Тёплый фактурный свитер с отделкой в рубчик.',
    image: '/images/16.webp', gender: 'Унисекс', status: true,
    variants: [
      { size: 'S', color: 'Brown', quantity: 4 },
      { size: 'M', color: 'Brown', quantity: 3 },
      { size: 'L', color: 'Beige', quantity: 6 },
    ],
  },
  {
    id: 17, name: 'Футболка Boxy', price: 165, categoryId: 1,
    description: 'Укороченная футболка свободного кроя с широкой горловиной.',
    image: '/images/17.webp', gender: 'Унисекс', status: true,
    variants: [
      { size: 'XS', color: 'Red', quantity: 3 },
      { size: 'S', color: 'Red', quantity: 8 },
      { size: 'M', color: 'Black', quantity: 7 },
      { size: 'L', color: 'Red', quantity: 3 },
    ],
  },
  {
    id: 18, name: 'Джинсы Indigo', price: 395, categoryId: 2,
    description: 'Тёмно-синие джинсы прямого кроя с контрастной строчкой.',
    image: '/images/18.webp', gender: 'Мужской', status: false,
    variants: [
      { size: 'M', color: 'Blue', quantity: 0 },
      { size: 'L', color: 'Blue', quantity: 0 },
      { size: 'XL', color: 'Black', quantity: 0 },
    ],
  },
  {
    id: 19, name: 'Худи на молнии', price: 325, categoryId: 3,
    description: 'Плотное худи на металлической молнии с двумя карманами.',
    image: '/images/19.webp', gender: 'Унисекс', status: true,
    variants: [
      { size: 'S', color: 'Black', quantity: 4 },
      { size: 'M', color: 'Black', quantity: 12 },
      { size: 'L', color: 'Gray', quantity: 6 },
      { size: 'XL', color: 'Black', quantity: 2 },
    ],
  },
  {
    id: 20, name: 'Бомбер Sand', price: 590, categoryId: 4,
    description: 'Лёгкий бомбер с воротником-стойкой и подкладкой в тон.',
    image: '/images/20.webp', gender: 'Унисекс', status: true,
    variants: [
      { size: 'S', color: 'Beige', quantity: 3 },
      { size: 'M', color: 'Beige', quantity: 6 },
      { size: 'L', color: 'Black', quantity: 5 },
      { size: 'XL', color: 'Green', quantity: 4 },
    ],
  },
];

let nextId = 21;
const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const colors = ['Black', 'White', 'Red', 'Blue', 'Green', 'Gray', 'Beige', 'Brown'];
const genders = ['Мужской', 'Женский', 'Унисекс'];
export const productsRouter = Router();

function productError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function validateProduct(product) {
  if (typeof product.name !== 'string' || !product.name.trim()) return 'Введите название товара';
  if (typeof product.description !== 'string') return 'Описание должно быть строкой';
  if (!Number.isFinite(product.price) || product.price < 0) return 'Укажите корректную цену';
  if (!categories.some((c) => c.id === product.categoryId)) return 'Выберите существующую категорию';
  if (typeof product.image !== 'string' || !(product.image.startsWith('/images/') || (/^https?:\/\//i.test(product.image) && URL.canParse(product.image)))) {
    return 'Укажите ссылку на фотографию';
  }
  if (!genders.includes(product.gender)) return 'Выберите пол';
  if (typeof product.status !== 'boolean') return 'Статус должен быть true или false';
  if (!Array.isArray(product.variants) || !product.variants.length) return 'Добавьте хотя бы один вариант';

  const combinations = [];
  for (const variant of product.variants) {
    if (!sizes.includes(variant?.size) || !colors.includes(variant.color)) {
      return 'Проверьте размер и цвет';
    }
    if (!Number.isSafeInteger(variant.quantity) || variant.quantity < 0) {
      return 'Количество должно быть целым числом от нуля';
    }
    const key = variant.size + ' / ' + variant.color;
    if (combinations.includes(key)) return 'Вариант повторяется — ' + key;
    combinations.push(key);
  }
}

// При PATCH оставляем прежние значения полей, которые не пришли в запросе.
function readProduct(body, current = { description: '', status: true }) {
  const product = { ...current, ...body };
  const { name, description, price, categoryId, image, gender, status, variants } = product;
  return { name, description, price, categoryId, image, gender, status, variants };
}

productsRouter.get('/', (req, res, next) => {
  const { q, categoryId, size, color, gender, status, limit, stock } = req.query;
  let result = products;
  if (q) {
    const word = String(q).trim().toLowerCase();
    result = result.filter((p) => p.name.toLowerCase().includes(word));
  }
  if (categoryId) result = result.filter((p) => p.categoryId === Number(categoryId));
  if (gender) result = result.filter((p) => p.gender === gender);
  if (status !== undefined) result = result.filter((p) => String(p.status) === status);
  if (size || color) {
    result = result.filter((p) => p.variants.some((v) =>
      (!size || v.size === size) && (!color || v.color === color)
    ));
  }
  if (stock === 'empty') result = result.filter((p) => p.variants.every((v) => v.quantity === 0));
  if (stock === 'available') result = result.filter((p) => p.variants.some((v) => v.quantity > 0));
  if (limit !== undefined) {
    if (!Number.isInteger(Number(limit)) || Number(limit) < 0) {
      return next(productError(400, 'Укажите целый неотрицательный лимит'));
    }
    result = result.slice(0, Number(limit));
  }
  res.json(result);
});

productsRouter.get('/:id', (req, res, next) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return next(productError(404, 'Товар не найден'));
  res.json(product);
});

productsRouter.post('/', requireJson, (req, res, next) => {
  const fields = readProduct(req.body);
  const message = validateProduct(fields);
  if (message) return next(productError(400, message));

  const product = { id: nextId++, ...fields, name: fields.name.trim() };
  products.push(product);
  res.status(201).json(product);
});

productsRouter.patch('/:id', requireJson, (req, res, next) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return next(productError(404, 'Товар не найден'));

  if (Array.isArray(req.body) || !Object.keys(req.body ?? {}).some((key) => key !== 'id' && Object.hasOwn(product, key))) {
    return next(productError(400, 'Укажите поля товара для изменения'));
  }
  const fields = readProduct(req.body, product);
  const message = validateProduct(fields);
  if (message) return next(productError(400, message));

  Object.assign(product, fields);
  product.name = product.name.trim();
  res.json(product);
});

productsRouter.delete('/:id', (req, res, next) => {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) return next(productError(404, 'Товар не найден'));
  products.splice(index, 1);
  res.sendStatus(204);
});
