import express from 'express';
import washroomRoutes from './routes/washroomRoutes.js';
import areaRoutes from './routes/areaRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';
import frontendRoutes from './routes/frontendRoutes.js';

const app = express();

app.use(express.json());
app.use(express.static('public'));

// frontend routes - this is no versioning
app.use('/', frontendRoutes);

// api routes - versioned at /api/v1
app.use('/api/v1/areas', areaRoutes);
app.use('/api/v1/washrooms', washroomRoutes);
app.use('/api/v1/reviews', reviewRoutes);



// 404 err handler for undefined API routes
app.use('/api', (req, res) => {
    res.status(404).json({
        success: false,
        error: `API route ${req.method} ${req.path} not found`
    });
});

// 404 err handler for undefined frontend routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: `Route ${req.method} ${req.path} not found`
    });
});

const PORT = 3000;
const server = app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});