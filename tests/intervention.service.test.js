const interventionRepository = require("../src/repositories/intervention.repository");
const userRepository = require("../src/repositories/user.repository");

jest.mock("../src/repositories/intervention.repository");
jest.mock("../src/repositories/user.repository");

const interventionService = require("../src/services/intervention.service");

describe("interventionService.takeCharge", () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    test("doit refuser un technicien indisponible ou déjà occupé", async () => {
        const interventionId = "507f1f77bcf86cd799439011";
        const technicienId = "507f1f77bcf86cd799439012";

        userRepository.findById.mockResolvedValue({
            _id: technicienId,
            role: "technicien",
            availability: false,
            lastPosition: {
                type: "Point",
                coordinates: [-7.5, 33.5],
            },
        });

        await expect(
            interventionService.takeCharge(interventionId, technicienId)
        ).rejects.toMatchObject({
            statusCode: 403,
        });

        userRepository.findById.mockResolvedValue({
            _id: technicienId,
            role: "technicien",
            availability: true,
            lastPosition: {
                type: "Point",
                coordinates: [-7.5, 33.5],
            },
        });

        interventionRepository.findActiveByTechnicien.mockResolvedValue({
            statut: "EN_COURS",
        });

        await expect(
            interventionService.takeCharge(interventionId, technicienId)
        ).rejects.toMatchObject({
            statusCode: 409,
        });

        expect(interventionRepository.takeCharge).not.toHaveBeenCalled();
    });

    test("ne doit pas clôturer une intervention encore affectée", async () => {
        const interventionId = "507f1f77bcf86cd799439011";
        const technicienId = "507f1f77bcf86cd799439012";

        interventionRepository.finish.mockResolvedValue(null);

        await expect(
            interventionService.finish(interventionId, technicienId)
        ).rejects.toMatchObject({
            statusCode: 409,
        });

        expect(interventionRepository.finish).toHaveBeenCalledWith(
            interventionId,
            technicienId
        );
    });

});