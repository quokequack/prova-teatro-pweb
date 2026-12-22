export class EspectadorRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }

    criar(data) {
        return this.prisma.espectador.create({ data });
    }

    porId(id) {
        return this.prisma.espectador.findUnique({
            where: { id }
        });
    }

    porEmail(email) {
        return this.prisma.espectador.findUnique({
            where: { email }
        });
    }
}