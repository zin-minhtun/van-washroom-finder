import * as washroomModel from '../models/WashroomModel.js';

export const getWashrooms = async (req, res) => {
    try {
        const filters = {
            wheelchair: req.query.wheelchair,
            area: req.query.area,
            search: req.query.search
        };

        const washrooms = washroomModel.findAll(filters);
        
        res.status(200).json(washrooms);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

