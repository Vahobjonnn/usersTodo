import express from 'express';
import { categoriesRouter } from './routes/categories.routes.js';
import { productsRouter } from './routes/products.routes.js';
import { httpLogger } from './middleware/httpLogger.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(httpLogger);
app.use(express.json());
app.use('/api/categories', categoriesRouter);
app.use('/api/products', productsRouter);
app.use(notFound);
app.use(errorHandler);

export default app;
