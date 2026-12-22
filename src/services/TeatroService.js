export class TeatroService {
    constructor(repository) {
        this.repository = repository;
    }

    novo(data) {
        return this.repository.criar(data);
    }

    listar() {
        return this.repository.listarTodos();
    }
}