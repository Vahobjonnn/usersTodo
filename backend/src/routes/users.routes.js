import { Router } from 'express';

const router = Router();

const users = [
  {
    id: 1,
    name: 'Алишер Рахимов',
    age: 21,
    status: true,
    createdAt: '2026-12-15T10:42:17.074Z',
  },
];
let nextId = 2;

function findUser(id) {
  const userId = Number(id);
  return users.find((user) => user.id === userId);
}

function validateUser({ name, age, status }) {
  if (typeof name !== 'string' || !name.trim()) return 'name is required';
  if (!Number.isSafeInteger(age) || age < 0) return 'age must be a non-negative integer';
  if (typeof status !== 'boolean') return 'status must be a boolean';
}

router.get('/', (req, res) => {
  const { status, q, limit } = req.query;
  let result = users;

  if (status !== undefined) {
    if (status !== 'true' && status !== 'false') {
      return res.status(400).json({ message: 'status must be true or false' });
    }
    const wantedStatus = status === 'true';
    result = result.filter((user) => user.status === wantedStatus);
  }

  if (q) {
    if (typeof q !== 'string') {
      return res.status(400).json({ message: 'q must be a string' });
    }
    const search = q.toLowerCase();
    result = result.filter((user) => user.name.toLowerCase().includes(search));
  }

  if (limit !== undefined) {
    const count = Number(limit);
    if (!limit || !Number.isSafeInteger(count) || count < 0) {
      return res.status(400).json({ message: 'limit must be a non-negative integer' });
    }
    result = result.slice(0, count);
  }

  res.json(result);
});

router.post('/', (req, res) => {
  const { name, age, status } = req.body ?? {};
  const message = validateUser({ name, age, status });
  if (message) return res.status(400).json({ message });

  const user = {
    id: nextId++,
    name: name.trim(),
    age,
    status,
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  res.status(201).json(user);
});

router.get('/:id', (req, res) => {
  const user = findUser(req.params.id);
  if (!user) return res.status(404).json({ message: `User ${req.params.id} not found` });

  res.json(user);
});

router.put('/:id', (req, res) => {
  const user = findUser(req.params.id);
  if (!user) return res.status(404).json({ message: `User ${req.params.id} not found` });

  const { name, age, status } = req.body ?? {};
  const message = validateUser({ name, age, status });
  if (message) return res.status(400).json({ message });

  user.name = name.trim();
  user.age = age;
  user.status = status;
  res.json(user);
});

router.patch('/:id/status', (req, res) => {
  const user = findUser(req.params.id);
  if (!user) return res.status(404).json({ message: `User ${req.params.id} not found` });

  const { status } = req.body ?? {};
  if (typeof status !== 'boolean') {
    return res.status(400).json({ message: 'status must be a boolean' });
  }

  user.status = status;
  res.json(user);
});

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = users.findIndex((user) => user.id === id);
  if (index === -1) return res.status(404).json({ message: `User ${req.params.id} not found` });

  users.splice(index, 1);
  res.sendStatus(204);
});

export default router;
