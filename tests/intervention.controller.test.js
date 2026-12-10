const interventionService = require("../src/services/intervention.service");

jest.mock("../src/services/intervention.service");

const interventionController = require("../src/controllers/intervention.controller");

describe("interventionController.start", () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    test("doit démarrer une intervention avec succès", async () => {
        const interventionId = "507f1f77bcf86cd799439011";
        const technicienId = "507f1f77bcf86cd799439012";

        const interventionMock = {
            _id: interventionId,
            statut: "EN_COURS",
            technicien: technicienId,
        };

        const req = {
            params: { id: interventionId },
            user: { _id: technicienId },
        };

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };

        const next = jest.fn();

        interventionService.start.mockResolvedValue(interventionMock);

        await interventionController.start(req, res, next);

        expect(interventionService.start).toHaveBeenCalledWith(
            interventionId,
            technicienId
        );

        expect(res.status).toHaveBeenCalledWith(200);

        expect(res.json).toHaveBeenCalledWith({
            success: true,
            message: "Intervention démarrée avec succès",
            data: interventionMock,
        });

        expect(next).not.toHaveBeenCalled();
    });
});