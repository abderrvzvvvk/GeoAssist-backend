const interventionRepository = require("../repositories/intervention.repository");

const getClientStatistics = async (clientId, dateDebut, dateFin) => {
    const startDate = new Date(dateDebut);
    const endDate = new Date(dateFin);

    console.log({
    dateDebut,
    dateFin,
    startDate,
    endDate,
    startValid: !Number.isNaN(startDate.getTime()),
    endValid: !Number.isNaN(endDate.getTime()),
});
    if (
        Number.isNaN(startDate.getTime()) ||
        Number.isNaN(endDate.getTime())
    ) {
        const error = new Error("Bornes de période invalides");
        error.statusCode = 400;
        throw error;
    }

    if (startDate > endDate) {
        const error = new Error(
            "La date de début doit être antérieure ou égale à la date de fin"
        );
        error.statusCode = 400;
        throw error;
    }

    endDate.setHours(23, 59, 59, 999);

    return await interventionRepository.getStatisticsByClient(
        clientId,
        startDate,
        endDate
    );
};

module.exports = {
    getClientStatistics,
};