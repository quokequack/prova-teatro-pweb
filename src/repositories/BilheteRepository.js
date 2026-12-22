export class BilheteRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }

    criar(data) {
        return this.prisma.bilhete.create({ data });
    }

    encontrarBilhete(espectadorId, espetaculoId) {
        return this.prisma.bilhete.findUnique({
            where: {
                espectadorId_espetaculoId: {
                    espectadorId,
                    espetaculoId
                }
            }
        });
    }

    contar(espetaculoId) {
        return this.prisma.bilhete.count({
            where: { espetaculoId }
        });
    }

    async listaEspectadores(espetaculoId) {
        const bilhetes = await this.prisma.bilhete.findMany({
            where: { espetaculoId },
            include: { espectador: true }
        });

        return bilhetes.map(b => b.espectador);
    }
}