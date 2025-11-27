import * as areaModel from '../models/AreaModel.js';

export const getAreas = async (req, res) => {
    try {
        const areas = areaModel.findAll();
        
        res.status(200).json(areas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

