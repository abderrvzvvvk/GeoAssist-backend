const statisticsService = require("../services/statistics.service");

const getClientStatistics = async (req, res, next) => {
    try {
        const { dateDebut, dateFin } = req.query;

        const statistics = await statisticsService.getClientStatistics(
            req.user._id,
            dateDebut,
            dateFin
        );

        return res.status(200).json({
            success: true,
            data: statistics,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getClientStatistics,
};