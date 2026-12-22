export class BilheteService {
    constructor(repository, espectadorRepository, espetaculoRepository) {
        this.repository = repository;
        this.espectadorRepository = espectadorRepository;
        this.espetaculoRepository = espetaculoRepository;
    }

    async novo(data) {
        const { espectadorId, espetaculoId } = data;

        const espectador = await this.espectadorRepository
            .porId(espectadorId);

        const espetaculo = await this.espetaculoRepository
            .porId(espetaculoId);

        if (!espectador || !espetaculo) {
            const erro = new Error('Registro não encontrado');
            erro.status = 404;
            throw erro;
        }

        const bilhete = await this.repository
            .encontrarBilhete(espectadorId, espetaculoId);

        if (bilhete) {
            const erro = new Error('Bilhete duplicado');
            erro.status = 409;
            throw erro;
        }

        const quantidade = await this.repository
            .contar(espetaculoId);

        if (quantidade >= espetaculo.lotacao) {
            const erro = new Error('Lotação esgotada');
            erro.status = 422;
            throw erro;
        }

        return this.repository.criar(data);
    }

    buscarEspectadores(id) {
        return this.repository.listaEspectadores(id);
    }
}