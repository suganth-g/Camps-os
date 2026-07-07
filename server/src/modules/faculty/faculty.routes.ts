import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/rbac';
import { asyncHandler } from '../../middleware/errorHandler';
import prisma from '../../config/database';
import { Role } from '@prisma/client';

const router = Router();

// Get all faculty
router.get('/', authenticate, authorize(Role.SUPER_ADMIN, Role.ADMIN), asyncHandler(async (req, res) => {
  const { page = '1', limit = '20', department, search } = req.query;
  const skip = (Number(page) - 1) * Number(limit);

  const where: any = {};
  if (department) where.departmentId = department;
  if (search) {
    where.OR = [
      { user: { name: { contains: search as string, mode: 'insensitive' } } },
      { user: { email: { contains: search as string, mode: 'insensitive' } } },
      { employeeId: { contains: search as string, mode: 'insensitive' } },
    ];
  }

  const [faculty, total] = await Promise.all([
    prisma.faculty.findMany({
      where,
      include: {
        user: { select: { id: true, name: true, email: true, avatar: true, phone: true, status: true, createdAt: true } },
        department: { select: { id: true, name: true, code: true } },
        courses: { select: { id: true, name: true, code: true } },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: Number(limit),
    }),
    prisma.faculty.count({ where }),
  ]);

  res.json({
    success: true,
    faculty,
    pagination: { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) },
  });
}));

// Get single faculty
router.get('/:id', authenticate, asyncHandler(async (req, res) => {
  const faculty = await prisma.faculty.findUnique({
    where: { id: req.params.id },
    include: {
      user: { select: { id: true, name: true, email: true, avatar: true, phone: true, status: true, createdAt: true } },
      department: true,
      courses: true,
    },
  });

  if (!faculty) {
    res.status(404).json({ success: false, error: 'Faculty not found' });
    return;
  }

  res.json({ success: true, faculty });
}));

// Update faculty profile
router.put('/:id', authenticate, asyncHandler(async (req, res) => {
  const { employeeId, departmentId, designation, qualification, specialization, experience, officeHours, bio, researchAreas, publications } = req.body;

  const faculty = await prisma.faculty.update({
    where: { id: req.params.id },
    data: {
      ...(employeeId && { employeeId }),
      ...(departmentId && { departmentId }),
      ...(designation && { designation }),
      ...(qualification && { qualification }),
      ...(specialization && { specialization }),
      ...(experience !== undefined && { experience }),
      ...(officeHours && { officeHours }),
      ...(bio && { bio }),
      ...(researchAreas && { researchAreas }),
      ...(publications && { publications }),
    },
    include: {
      user: { select: { id: true, name: true, email: true, avatar: true } },
      department: true,
      courses: true,
    },
  });

  res.json({ success: true, faculty });
}));

export default router;
