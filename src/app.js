const express =
require('express');

const cors =
require('cors');

const helmet =
require('helmet');

const morgan =
require('morgan');

const app =
express();

app.use(cors());

app.use(helmet());

app.use(morgan('dev'));

app.use(express.json({
  limit: '50mb'
}));

app.use(
  '/api/posts',
  require('./routes/post.routes')
);

module.exports = app;