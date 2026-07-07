import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import { asyncHandler } from '../../middleware/errorHandler';
import prisma from '../../config/database';

const router = Router();

// Get notifications for current user
router.get('/', authenticate, asyncHandler(async (req, res) => {
  const { page = '1', limit = '20', unread } = req.query;
  const skip = (Number(page) - 1) * Number(limit);

  const where: any = { userId: req.user!.userId };
  if (unread === 'true') where.isRead = false;

  const [notifications, total, unreadCount] = await Promise.all([
    prisma.notification.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip,
      take: Number(limit),
    }),
    prisma.notification.count({ where }),
    prisma.notification.count({ where: { userId: req.user!.userId, isRead: false } }),
  ]);

  res.json({
    success: true,
    notifications,
    unreadCount,
    pagination: { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) },
  });
}));

// Mark notification as read
router.put('/:id/read', authenticate, asyncHandler(async (req, res) => {
  await prisma.notification.update({
    where: { id: req.params.id, userId: req.user!.userId },
    data: { isRead: true },
  });
  res.json({ success: true });
}));

// Mark all as read
router.put('/read-all', authenticate, asyncHandler(async (req, res) => {
  await prisma.notification.updateMany({
    where: { userId: req.user!.userId, isRead: false },
    data: { isRead: true },
  });
  res.json({ success: true, message: 'All notifications marked as read' });
}));

// Delete notification
router.delete('/:id', authenticate, asyncHandler(async (req, res) => {
  await prisma.notification.delete({
    where: { id: req.params.id, userId: req.user!.userId },
  });
  res.json({ success: true });
}));

export default router;
