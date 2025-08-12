import express from 'express';
import usersRoutes from './users';
import toolsRoutes from './tools';
import connectionsRoutes from './connections';
import logsRoutes from './logs';

const router = express.Router();

router.use('/users', usersRoutes);
router.use('/tools', toolsRoutes);
router.use('/connections', connectionsRoutes);
router.use('/logs', logsRoutes);

export default router;