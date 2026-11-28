const express = require('express');
const path = require('path');
const store = require('./lib/store');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const SEED_USERS = [
  { username: 'admin', email: 'admin@bera.com', password: 'hashed_password_1' },
  { username: 'john_doe', email: 'john@example.com', password: 'hashed_password_2' },
  { username: 'jane_doe', email: 'jane@example.com', password: 'hashed_password_3' }
];

const SEED_CATEGORIES = [
  { name: 'Electronics' },
  { name: 'Clothing' },
  { name: 'Books' }
];

const SEED_PRODUCTS = [
  { name: 'Laptop', price: 999.99, categoryId: 1 },
  { name: 'T-Shirt', price: 19.99, categoryId: 2 },
  { name: 'Node.js Guide', price: 29.99, categoryId: 3 }
];

const users = store.collection('users');
const categories = store.collection('categories');
const products = store.collection('products');

async function start() {
  await users.init(SEED_USERS);
  await categories.init(SEED_CATEGORIES);
  await products.init(SEED_PRODUCTS);

  app.get('/api/health', (req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/users', async (req, res) => {
    try {
      const data = await users.list();
      res.json(data);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.post('/api/users', async (req, res) => {
    try {
      const body = req.body;
      const item = await users.create(body);
      res.status(201).json(item);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.get('/api/users/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const item = await users.get(id);
      if (!item) {
        return res.status(404).json({ error: 'not found' });
      }
      res.json(item);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.patch('/api/users/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const body = req.body;
      const item = await users.update(id, body);
      if (!item) {
        return res.status(404).json({ error: 'not found' });
      }
      res.json(item);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.delete('/api/users/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const result = await users.remove(id);
      if (!result) {
        return res.status(404).json({ error: 'not found' });
      }
      res.status(204).send();
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.get('/api/categories', async (req, res) => {
    try {
      const data = await categories.list();
      res.json(data);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.post('/api/categories', async (req, res) => {
    try {
      const body = req.body;
      const item = await categories.create(body);
      res.status(201).json(item);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.get('/api/categories/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const item = await categories.get(id);
      if (!item) {
        return res.status(404).json({ error: 'not found' });
      }
      res.json(item);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.patch('/api/categories/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const body = req.body;
      const item = await categories.update(id, body);
      if (!item) {
        return res.status(404).json({ error: 'not found' });
      }
      res.json(item);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.delete('/api/categories/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const result = await categories.remove(id);
      if (!result) {
        return res.status(404).json({ error: 'not found' });
      }
      res.status(204).send();
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.get('/api/products', async (req, res) => {
    try {
      const data = await products.list();
      res.json(data);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.post('/api/products', async (req, res) => {
    try {
      const body = req.body;
      const item = await products.create(body);
      res.status(201).json(item);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.get('/api/products/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const item = await products.get(id);
      if (!item) {
        return res.status(404).json({ error: 'not found' });
      }
      res.json(item);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.patch('/api/products/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const body = req.body;
      const item = await products.update(id, body);
      if (!item) {
        return res.status(404).json({ error: 'not found' });
      }
      res.json(item);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.delete('/api/products/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const result = await products.remove(id);
      if (!result) {
        return res.status(404).json({ error: 'not found' });
      }
      res.status(204).send();
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.use('/api/*', (req, res) => {
    res.status(404).json({ error: 'not found' });
  });

  app.use((err, req, res, next) => {
    res.status(500).json({ error: 'internal error' });
  });

  app.listen(PORT, () => {
    console.log(`BERAstore API running on port ${PORT}`);
  });
}

start().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

// Safety net added by Agent Bera: a throwing handler must not kill the app.
process.on('unhandledRejection', (e) => { console.error('[unhandledRejection]', e && e.message); });
