export function errorHandler(err, req, res, next) {
    console.error(err);
    const status = err.code === 'P2002'
        ? 409
        : err.status || 500;
        

    return res.status(status).json({
        error: status === 500 ? 'Erro interno' : err.message
    });
}