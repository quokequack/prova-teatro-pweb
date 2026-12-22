export class EspetaculoService {
    constructor(repository, teatroRepository) {
        this.repository = repository;
        this.teatroRepository = teatroRepository;
    }

    async novo(data) {
        const teatro = await this.teatroRepository
            .porId(data.teatroId);

        if (!teatro) {
            const erro = new Error('Teatro não encontrado');
            erro.status = 404;
            throw erro;
        }

        return this.repository.criar(data);
    }

    listar() {
        return this.repository.listarTodos();
    }
}