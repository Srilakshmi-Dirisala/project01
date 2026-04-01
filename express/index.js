const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { endpoint } = require('../config');
const authRoutes = require('../src/routes/auth.routes');
const profileDataRoutes = require('../src/routes/profileData.routes');
const complianceDocument = require('../src/routes/complianeDocus.routes');
const dashBoardRoutes = require('../src/routes/dashBoard.routes');
const wasteLogRoutes = require('../src/routes/wasteLog.routes');
const vendorManagementRoutes = require('../src/routes/vendorManagement.routes');
module.exports = () => {
    const app = express();

    app.use(cors());
    app.use(bodyParser.urlencoded({ extended: false }));
    app.use(bodyParser.json());
app.use("/uploads", express.static("uploads"));

    app.use((error, req, res, next) => {
        if (error) {
            return res.status(400).json({
                message: "Invalid JSON format"
            });
        }
        next();
    });

    //  API KEY MIDDLEWARE (GLOBAL)
    app.use((req, res, next) => {
        const apiKey = req.headers.apikey || req.query.apikey;

        if (!apiKey) {
            return res.status(401).json({
                message: "API key is required"
            });
        }

        if (apiKey !== process.env.API_KEY) {
            return res.status(401).json({
                message: "Invalid API key"
            });
        }

        next();
    });

    app.use(endpoint, authRoutes);
    app.use(endpoint,profileDataRoutes);
    app.use(endpoint,complianceDocument);
    app.use(endpoint,dashBoardRoutes);
    app.use(endpoint,wasteLogRoutes);
    app.use(endpoint,vendorManagementRoutes);
    return app;
};
