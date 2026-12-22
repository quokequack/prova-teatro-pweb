const texto = v => typeof v === 'string' && v.trim() !== '';

const inteiro = v =>
    (typeof v === 'number' ||
    (typeof v === 'string' && /^\d+$/.test(v))) &&
    Number.isSafeInteger(Number(v)) &&
    Number(v) > 0 &&
    Number(v) <= 2147483647;

const dataValida = v => {
    if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) {
        return false;
    }

    const data = new Date(v);

    return !isNaN(data.getTime()) &&
        data.toISOString().slice(0, 10) === v;
};

const erro = res => res.status(400).json({
    error: 'Campos inválidos'
});

export function validarTeatro(req, res, next) {
    const { nome, cidade } = req.body ?? {};

    if (!texto(nome) || !texto(cidade)) {
        return erro(res);
    }

    req.body = { nome: nome.trim(), cidade: cidade.trim() };
    next();
}

export function validarEspetaculo(req, res, next) {
    const { titulo, data, lotacao, teatroId } = req.body ?? {};

    if (!texto(titulo) || !dataValida(data) ||
        !inteiro(lotacao) || !inteiro(teatroId)) {
        return erro(res);
    }

    req.body = {
        titulo: titulo.trim(),
        data,
        lotacao: Number(lotacao),
        teatroId: Number(teatroId)
    };

    next();
}

export function validarEspectador(req, res, next) {
    const { nome, email } = req.body ?? {};

    if (!texto(nome) || !texto(email) ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return erro(res);
    }

    req.body = { nome: nome.trim(), email: email.trim() };
    next();
}

export function validarBilhete(req, res, next) {
    const { espectadorId, espetaculoId } = req.body ?? {};

    if (!inteiro(espectadorId) || !inteiro(espetaculoId)) {
        return erro(res);
    }

    req.body = {
        espectadorId: Number(espectadorId),
        espetaculoId: Number(espetaculoId)
    };

    next();
}