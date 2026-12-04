require('./util/load-env');
const express = require('express');
const session = require('express-session');
const path = require('path');
const crypto = require('crypto');

const app = express();
const port = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';
const sessionSecret = process.env.SESSION_SECRET;

if (!sessionSecret || sessionSecret.length < 32) {
    throw new Error('SESSION_SECRET must be set in .env and contain at least 32 characters.');
}

app.disable('x-powered-by');
app.use(express.urlencoded({ extended: false, limit: '20kb' }));
app.use(express.json({ limit: '20kb' }));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

if (isProduction) app.set('trust proxy', 1);

app.use(session({
    name: 'cyberspace.sid',
    secret: sessionSecret,
    saveUninitialized: false,
    resave: false,
    cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: isProduction,
        maxAge: 1000 * 60 * 60 * 8
    }
}));

// Synchronizer-token CSRF protection for every form POST handled by this app.
app.use((req, res, next) => {
    if (!req.session.csrfToken) req.session.csrfToken = crypto.randomBytes(32).toString('hex');
    res.locals.csrfToken = req.session.csrfToken;

    if (req.method === 'POST') {
        const submitted = typeof req.body._csrf === 'string' ? req.body._csrf : '';
        const expected = req.session.csrfToken;
        const submittedBuffer = Buffer.from(submitted);
        const expectedBuffer = Buffer.from(expected);
        if (submittedBuffer.length !== expectedBuffer.length || !crypto.timingSafeEqual(submittedBuffer, expectedBuffer)) {
            return res.status(403).send('הבקשה נדחתה. יש לרענן את הדף ולנסות שוב.');
        }
    }
    next();
});

const cyberRoutes = require('./routes/CYBER-MAGAZINE');
const authRoutes = require('./routes/auth');

app.use(express.static(path.join(__dirname, 'public')));
app.use(authRoutes);
app.use(cyberRoutes);

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
