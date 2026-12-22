export class EspectadorController {
    constructor(service) {
        this.service = service;
    }

    novo = async (req, res) => {
        const espectador = await this.service.novo(req.body);
        return res.status(201).json(espectador);
    };
}