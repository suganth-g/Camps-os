import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/rbac';
import { asyncHandler } from '../../middleware/errorHandler';
import prisma from '../../config/database';
import { Role } from '@prisma/client';

const router = Router();

// Get all departments
router.get('/', authenticate, asyncHandler(async (req, res) => {
  const departments = await prisma.department.findMany({
    where: { isActive: true },
    include: {
      _count: { select: { students: true, faculty: true, courses: true } },
    },
    orderBy: { name: 'asc' },
  });

  res.json({ success: true, departments });
}));

// Create department
router.post('/', authenticate, authorize(Role.SUPER_ADMIN, Role.ADMIN), asyncHandler(async (req, res) => {
  const { name, code, description, headOfDept, logo, established } = req.body;

  const department = await prisma.department.create({
    data: { name, code: code.toUpperCase(), description, headOfDept, logo, established },
    include: { _count: { select: { students: true, faculty: true, courses: true } } },
  });

  res.status(201).json({ success: true, department });
}));

// Get single department
router.get('/:id', authenticate, asyncHandler(async (req, res) => {
  const department = await prisma.department.findUnique({
    where: { id: req.params.id },
    include: {
      students: {
        include: { user: { select: { id: true, name: true, email: true, avatar: true } } },
        take: 10,
      },
      faculty: {
        include: { user: { select: { id: true, name: true, email: true, avatar: true } } },
      },
      courses: true,
      _count: { select: { students: true, faculty: true, courses: true } },
    },
  });

  if (!department) {
    res.status(404).json({ success: false, error: 'Department not found' });
    return;
  }

  res.json({ success: true, department });
}));

// Update department
router.put('/:id', authenticate, authorize(Role.SUPER_ADMIN, Role.ADMIN), asyncHandler(async (req, res) => {
  const { name, code, description, headOfDept, logo, established, isActive } = req.body;

  const department = await prisma.department.update({
    where: { id: req.params.id },
    data: {
      ...(name && { name }),
      ...(code && { code: code.toUpperCase() }),
      ...(description !== undefined && { description }),
      ...(headOfDept !== undefined && { headOfDept }),
      ...(logo !== undefined && { logo }),
      ...(established !== undefined && { established }),
      ...(isActive !== undefined && { isActive }),
    },
    include: { _count: { select: { students: true, faculty: true, courses: true } } },
  });

  res.json({ success: true, department });
}));

// Delete department
router.delete('/:id', authenticate, authorize(Role.SUPER_ADMIN), asyncHandler(async (req, res) => {
  await prisma.department.delete({ where: { id: req.params.id } });
  res.json({ success: true, message: 'Department deleted' });
}));

export default router;
