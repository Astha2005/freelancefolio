require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const connectDB = require('./config/db');
const User = require('./models/User');
const Portfolio = require('./models/Portfolio');
const Project = require('./models/Project');
const protect = require('./middleware/auth');
const { notFound, errorHandler } = require('./middleware/error');

const app = express();
const allowedOrigins = (process.env.CLIENT_URL || 'http://127.0.0.1:5173')
  .split(',')
  .map((origin) => origin.trim())
  .concat(['http://localhost:5173', 'http://127.0.0.1:5173']);
app.use(helmet());
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('Origin is not allowed by CORS'));
  },
  credentials: true
}));
app.use(express.json({ limit: '1mb' }));
app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, max: 30, standardHeaders: true, legacyHeaders: false }));

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
  next();
};
const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const serializeUser = (user) => ({ id: user._id, name: user.name, email: user.email });

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.post('/api/auth/register', [
  body('name').trim().isLength({ min: 2, max: 100 }).withMessage('Name must be 2 to 100 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Enter a valid email'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
], validate, async (req, res, next) => {
  try {
    const existing = await User.findOne({ email: req.body.email });
    if (existing) return res.status(409).json({ message: 'An account already uses that email' });
    const passwordHash = await bcrypt.hash(req.body.password, 12);
    const user = await User.create({ name: req.body.name, email: req.body.email, passwordHash });
    const usernameSeed = req.body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 36) || 'freelancer';
    let username = usernameSeed;
    for (let i = 1; await Portfolio.exists({ username }); i++) username = `${usernameSeed}-${i}`;
    await Portfolio.create({ userId: user._id, username, contactEmail: user.email });
    res.status(201).json({ token: signToken(user._id), user: serializeUser(user) });
  } catch (error) { next(error); }
});

app.post('/api/auth/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 1 })
], validate, async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email }).select('+passwordHash');
    if (!user || !(await bcrypt.compare(req.body.password, user.passwordHash))) {
      return res.status(401).json({ message: 'Incorrect email or password' });
    }
    res.json({ token: signToken(user._id), user: serializeUser(user) });
  } catch (error) { next(error); }
});

app.get('/api/auth/me', protect, (req, res) => res.json({ user: serializeUser(req.user) }));

app.route('/api/profile')
  .get(protect, async (req, res, next) => {
    try { res.json({ portfolio: await Portfolio.findOne({ userId: req.user._id }) }); }
    catch (error) { next(error); }
  })
  .put(protect, async (req, res, next) => {
    try {
      const allowed = ['username', 'headline', 'bio', 'profileImage', 'location', 'skills', 'education', 'experience', 'contactEmail', 'socialLinks', 'published'];
      const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
      if (updates.username) {
        updates.username = String(updates.username).toLowerCase().trim();
        if (!/^[a-z0-9-]{3,40}$/.test(updates.username)) return res.status(400).json({ message: 'Username must use 3-40 lowercase letters, numbers or hyphens' });
      }
      if (updates.skills) updates.skills = updates.skills.map((item) => String(item).trim()).filter(Boolean).slice(0, 30);
      const portfolio = await Portfolio.findOneAndUpdate({ userId: req.user._id }, updates, { new: true, runValidators: true });
      res.json({ portfolio });
    } catch (error) { next(error); }
  });

app.route('/api/projects')
  .get(protect, async (req, res, next) => {
    try { res.json({ projects: await Project.find({ userId: req.user._id }).sort({ createdAt: -1 }) }); }
    catch (error) { next(error); }
  })
  .post(protect, [
    body('title').trim().isLength({ min: 2, max: 120 }).withMessage('Title must be 2 to 120 characters')
  ], validate, async (req, res, next) => {
    try {
      const project = await Project.create({
        userId: req.user._id,
        title: req.body.title,
        description: req.body.description || '',
        technologies: Array.isArray(req.body.technologies) ? req.body.technologies : [],
        projectLink: req.body.projectLink || '',
        githubLink: req.body.githubLink || ''
      });
      res.status(201).json({ project });
    } catch (error) { next(error); }
  });

app.route('/api/projects/:id')
  .get(protect, async (req, res, next) => {
    try {
      const project = await Project.findOne({ _id: req.params.id, userId: req.user._id });
      if (!project) return res.status(404).json({ message: 'Project not found' });
      res.json({ project });
    } catch (error) { next(error); }
  })
  .put(protect, async (req, res, next) => {
    try {
      const allowed = ['title', 'description', 'technologies', 'projectLink', 'githubLink'];
      const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
      const project = await Project.findOneAndUpdate({ _id: req.params.id, userId: req.user._id }, updates, { new: true, runValidators: true });
      if (!project) return res.status(404).json({ message: 'Project not found' });
      res.json({ project });
    } catch (error) { next(error); }
  })
  .delete(protect, async (req, res, next) => {
    try {
      const project = await Project.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
      if (!project) return res.status(404).json({ message: 'Project not found' });
      res.status(204).send();
    } catch (error) { next(error); }
  });

app.get('/api/portfolio/me', protect, async (req, res, next) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.user._id });
    const projects = await Project.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ portfolio, projects });
  } catch (error) { next(error); }
});

app.get('/api/portfolio/:username', async (req, res, next) => {
  try {
    const portfolio = await Portfolio.findOne({ username: req.params.username.toLowerCase(), published: true });
    if (!portfolio) return res.status(404).json({ message: 'Published portfolio not found' });
    const user = await User.findById(portfolio.userId).select('name');
    const projects = await Project.find({ userId: portfolio.userId }).sort({ createdAt: -1 });
    res.json({ portfolio, user: user ? { name: user.name } : null, projects });
  } catch (error) { next(error); }
});

app.use(notFound);
app.use(errorHandler);

async function start() {
  await connectDB();
  const port = Number(process.env.PORT) || 5000;
  app.listen(port, () => console.log(`FreelanceFolio API listening on port ${port}`));
}

if (require.main === module) start().catch((error) => {
  console.error(error.message);
  process.exit(1);
});

module.exports = app;
