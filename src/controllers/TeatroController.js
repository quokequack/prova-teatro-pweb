export class TeatroController {
    constructor(service) {
        this.service = service;
    }

    novo = async (req, res) => {
        const teatro = await this.service.novo(req.body);
        return res.status(201).json(teatro);
    };

    listar = async (req, res) => {
        const teatros = await this.service.listar();
        return res.status(200).json(teatros);
    };
}