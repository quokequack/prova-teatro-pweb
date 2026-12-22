export class EspectadorService {
    constructor(repository) {
        this.repository = repository;
    }

    async novo(data) {
        const espectador = await this.repository
            .porEmail(data.email);

        if (espectador) {
            const erro = new Error('Email já cadastrado');
            erro.status = 409;
            throw erro;
        }

        return this.repository.criar(data);
    }
}