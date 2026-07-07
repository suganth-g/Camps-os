import { Request, Response, NextFunction } from 'express';
import { Role } from '@prisma/client';

/**
 * Role-Based Access Control middleware.
 * Usage: authorize(Role.ADMIN, Role.SUPER_ADMIN)
 */
export function authorize(...allowedRoles: Role[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: 'Authentication required',
        code: 'AUTH_REQUIRED',
      });
      return;
    }

    if (!allowedRoles.includes(req.user.role as Role)) {
      res.status(403).json({
        success: false,
        error: 'Insufficient permissions',
        code: 'FORBIDDEN',
        required: allowedRoles,
        current: req.user.role,
      });
      return;
    }

    next();
  };
}

/**
 * Check if user is accessing their own resource or is admin.
 * Looks for :userId param in route.
 */
export function authorizeOwnerOrAdmin(req: Request, res: Response, next: NextFunction): void {
  if (!req.user) {
    res.status(401).json({ success: false, error: 'Authentication required' });
    return;
  }

  const targetUserId = req.params.userId || req.params.id;
  const isOwner = req.user.userId === targetUserId;
  const isAdmin = ['SUPER_ADMIN', 'ADMIN'].includes(req.user.role);

  if (!isOwner && !isAdmin) {
    res.status(403).json({
      success: false,
      error: 'You can only access your own resources',
      code: 'FORBIDDEN',
    });
    return;
  }

  next();
}
