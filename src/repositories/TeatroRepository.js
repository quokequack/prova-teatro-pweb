export class TeatroRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }

    criar(data) {
        return this.prisma.teatro.create({ data });
    }

    listarTodos() {
        return this.prisma.teatro.findMany();
    }

    porId(id) {
        return this.prisma.teatro.findUnique({
            where: { id }
        });
    }
}