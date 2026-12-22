export class EspetaculoRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }

    criar(data) {
        return this.prisma.espetaculo.create({ data });
    }

    listarTodos() {
        return this.prisma.espetaculo.findMany({
            include: { teatro: true }
        });
    }

    porId(id) {
        return this.prisma.espetaculo.findUnique({
            where: { id }
        });
    }
}