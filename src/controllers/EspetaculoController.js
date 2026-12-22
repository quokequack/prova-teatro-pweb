export class EspetaculoController {
    constructor(service) {
        this.service = service;
    }

    novo = async (req, res) => {
        const espetaculo = await this.service.novo(req.body);
        return res.status(201).json(espetaculo);
    };

    listar = async (req, res) => {
        const espetaculos = await this.service.listar();
        return res.status(200).json(espetaculos);
    };

    render = async (req, res) => {
        const espetaculos = await this.service.listar();
        return res.render('espetaculos', { espetaculos });
    };
}