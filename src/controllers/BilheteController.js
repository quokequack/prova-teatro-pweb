export class BilheteController {
    constructor(service) {
        this.service = service;
    }

    novo = async (req, res) => {
        const bilhete = await this.service.novo(req.body);
        return res.status(201).json(bilhete);
    };

    listarEspectadores = async (req, res) => {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0 || id > 2147483647) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const espectadores = await this.service.listarEspectadores(id);
        return res.status(200).json(espectadores);
    };
}