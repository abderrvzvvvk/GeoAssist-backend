const Intervention = require("../src/models/Intervention");
const interventionRepository = require("../src/repositories/intervention.repository");

jest.mock("../src/models/Intervention", () => ({
    findOneAndUpdate: jest.fn(),
}));

describe("interventionRepository.takeCharge", () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    test("doit affecter l'intervention et ajouter une entrée à l'historique", async () => {
        const interventionId = "507f1f77bcf86cd799439011";
        const technicienId = "507f1f77bcf86cd799439012";

        const interventionMock = {
            _id: interventionId,
            statut: "AFFECTEE",
            technicien: technicienId,
            historique: [
                {
                    statut: "AFFECTEE",
                    modifiePar: technicienId,
                },
            ],
        };

        Intervention.findOneAndUpdate.mockResolvedValue(interventionMock);

        const result = await interventionRepository.takeCharge(
            interventionId,
            technicienId
        );

        expect(Intervention.findOneAndUpdate).toHaveBeenCalledWith(
            {
                _id: interventionId,
                statut: "EN_ATTENTE",
                technicien: null,
            },
            {
                $set: {
                    statut: "AFFECTEE",
                    technicien: technicienId,
                },
                $push: {
                    historique: {
                        statut: "AFFECTEE",
                        modifiePar: technicienId,
                    },
                },
            },
            {
                new: true,
                runValidators: true,
            }
        );

        expect(result).toEqual(interventionMock);
    });
});