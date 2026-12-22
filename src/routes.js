import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

import { TeatroRepository } from './repositories/TeatroRepository.js';
import { EspetaculoRepository } from './repositories/EspetaculoRepository.js';
import { EspectadorRepository } from './repositories/EspectadorRepository.js';
import { BilheteRepository } from './repositories/BilheteRepository.js';

import { TeatroService } from './services/TeatroService.js';
import { EspetaculoService } from './services/EspetaculoService.js';
import { EspectadorService } from './services/EspectadorService.js';
import { BilheteService } from './services/BilheteService.js';

import { TeatroController } from './controllers/TeatroController.js';
import { EspetaculoController } from './controllers/EspetaculoController.js';
import { EspectadorController } from './controllers/EspectadorController.js';
import { BilheteController } from './controllers/BilheteController.js';

import {
    validarTeatro,
    validarEspetaculo,
    validarEspectador,
    validarBilhete
} from './middlewares/validacao.js';

const prisma = new PrismaClient();
const router = Router();

const teatroRepo = new TeatroRepository(prisma);
const espetaculoRepo = new EspetaculoRepository(prisma);
const espectadorRepo = new EspectadorRepository(prisma);
const bilheteRepo = new BilheteRepository(prisma);

const teatroService = new TeatroService(teatroRepo);
const espetaculoService = new EspetaculoService(
    espetaculoRepo,
    teatroRepo
);

const espectadorService = new EspectadorService(espectadorRepo);
const bilheteService = new BilheteService(
    bilheteRepo,
    espectadorRepo,
    espetaculoRepo
);

const teatro = new TeatroController(teatroService);
const espetaculo = new EspetaculoController(espetaculoService);
const espectador = new EspectadorController(espectadorService);
const bilhete = new BilheteController(bilheteService);

router.post('/api/teatros', validarTeatro, teatro.novo);
router.get('/api/teatros', teatro.listar);

router.post('/api/espetaculos', validarEspetaculo, espetaculo.novo);
router.get('/api/espetaculos', espetaculo.listar);

router.post('/api/espectadores', validarEspectador, espectador.novo);

router.post('/api/bilhetes', validarBilhete, bilhete.novo);

router.get(
    '/api/espetaculos/:id/espectadores',
    bilhete.listarEspectadores
);

router.get('/', (req, res) => res.redirect('/espetaculos'));
router.get('/espetaculos', espetaculo.render);

export default router;