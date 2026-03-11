const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const cors = require('cors');  // ← add this
require('dotenv').config();

// Import routers
const indexRouter = require('./routes/index.route');
const usersRouter = require('./routes/users.route');
const studentRouter = require('./routes/student.route');
const authRouter = require('./routes/auth.route');
const botRouter = require('./routes/bot.route');
const attendanceRoutes = require('./routes/attendacne.route');
const classRoutes = require('./routes/class.route');
const subjectRoutes = require('./routes/subject.route');
const teacherRoutes = require('./routes/teacher.route');

const app = express();

// View engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

// Middleware
app.use(cors({
  origin: 'http://localhost:4200',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));                                                  
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/students', studentRouter);
app.use('/auth', authRouter);
app.use('/bot', botRouter);
app.use('/attendance', attendanceRoutes);
app.use('/class', classRoutes);
app.use('/subject', subjectRoutes);
app.use('/teacher', teacherRoutes);

// Catch 404
app.use((req, res, next) => {
  next(createError(404));
});

// Error handler
app.use((err, req, res, next) => {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.render('error');
});

// Start server
const PORT = 4000;
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${server.address().port}`);
});

module.exports = app;