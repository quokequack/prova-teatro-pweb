import express from 'express';
import router from './src/routes.js';
import { errorHandler } from './src/middlewares/errorHandler.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', './src/views');

app.use(router);
app.use(errorHandler);

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});