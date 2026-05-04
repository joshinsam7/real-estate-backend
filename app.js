import contactRoutes from './src/routes/contact.route.js';
import dotenv from 'dotenv';
import express from 'express';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.use('/api', contactRoutes);

app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.listen(port, () => {
    console.log('Real Estate backend is running at http://localhost:' + port);
    console.log(`Real Estate backend running on port ${port}`);
});

export default app;