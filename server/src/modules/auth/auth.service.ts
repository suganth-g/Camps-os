import bcrypt from 'bcryptjs';
import prisma from '../../config/database';
import { generateTokenPair, TokenPayload } from '../../lib/jwt';
import { sendEmail, generateOTP, otpEmailTemplate, welcomeEmailTemplate } from '../../lib/email';
import { AppError } from '../../middleware/errorHandler';
import type { RegisterInput, LoginInput, VerifyOTPInput, ForgotPasswordInput, ResetPasswordInput } from './auth.schema';

const BCRYPT_ROUNDS = 12;
const OTP_EXPIRY_MINUTES = 10;

export class AuthService {
  
  async register(input: RegisterInput) {
    const existingUser = await prisma.user.findUnique({
      where: { email: input.email.toLowerCase() },
    });

    if (existingUser) {
      throw new AppError('An account with this email already exists', 409, 'EMAIL_EXISTS');
    }

    const hashedPassword = await bcrypt.hash(input.password, BCRYPT_ROUNDS);
    const otp = generateOTP();
    const otpExpiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);

    const user = await prisma.user.create({
      data: {
        name: input.name,
        email: input.email.toLowerCase(),
        password: hashedPassword,
        role: input.role as any,
        phone: input.phone,
        otpCode: otp,
        otpExpiresAt,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(input.name)}&background=6366f1&color=fff&size=128&bold=true`,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true,
        avatar: true,
        createdAt: true,
      },
    });

    // Create role-specific profile
    if (input.role === 'STUDENT') {
      await prisma.student.create({ data: { userId: user.id } });
    } else if (input.role === 'FACULTY') {
      await prisma.faculty.create({ data: { userId: user.id } });
    }

    // Create wallet
    await prisma.wallet.create({ data: { userId: user.id } });

    // Send OTP email
    await sendEmail({
      to: user.email,
      subject: 'Verify your CampusOS account',
      html: otpEmailTemplate(user.name, otp),
    });

    return {
      user,
      message: 'Registration successful. Please verify your email with the OTP sent.',
    };
  }

  async verifyOTP(input: VerifyOTPInput) {
    const user = await prisma.user.findUnique({
      where: { email: input.email.toLowerCase() },
    });

    if (!user) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND');
    }

    if (user.emailVerified) {
      throw new AppError('Email already verified', 400, 'ALREADY_VERIFIED');
    }

    if (!user.otpCode || !user.otpExpiresAt) {
      throw new AppError('No OTP found. Please request a new one.', 400, 'NO_OTP');
    }

    if (new Date() > user.otpExpiresAt) {
      throw new AppError('OTP has expired. Please request a new one.', 400, 'OTP_EXPIRED');
    }

    if (user.otpCode !== input.otp) {
      throw new AppError('Invalid OTP', 400, 'INVALID_OTP');
    }

    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: {
        emailVerified: true,
        otpCode: null,
        otpExpiresAt: null,
        status: 'PENDING', // Still needs admin approval
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true,
        avatar: true,
      },
    });

    // Send welcome email
    await sendEmail({
      to: user.email,
      subject: 'Welcome to CampusOS!',
      html: welcomeEmailTemplate(user.name),
    });

    return {
      user: updatedUser,
      message: 'Email verified successfully. Your account is pending admin approval.',
    };
  }

  async login(input: LoginInput) {
    const user = await prisma.user.findUnique({
      where: { email: input.email.toLowerCase() },
      include: {
        student: { include: { department: true } },
        faculty: { include: { department: true } },
      },
    });

    if (!user) {
      throw new AppError('Invalid email or password', 401, 'INVALID_CREDENTIALS');
    }

    if (!user.password) {
      throw new AppError('This account uses Google login. Please sign in with Google.', 400, 'GOOGLE_ACCOUNT');
    }

    const isValidPassword = await bcrypt.compare(input.password, user.password);
    if (!isValidPassword) {
      throw new AppError('Invalid email or password', 401, 'INVALID_CREDENTIALS');
    }

    if (!user.emailVerified) {
      // Resend OTP
      const otp = generateOTP();
      await prisma.user.update({
        where: { id: user.id },
        data: {
          otpCode: otp,
          otpExpiresAt: new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000),
        },
      });
      await sendEmail({
        to: user.email,
        subject: 'Verify your CampusOS account',
        html: otpEmailTemplate(user.name, otp),
      });

      throw new AppError('Email not verified. A new OTP has been sent.', 403, 'EMAIL_NOT_VERIFIED');
    }

    if (user.status === 'PENDING') {
      throw new AppError('Your account is pending admin approval.', 403, 'ACCOUNT_PENDING');
    }

    if (user.status === 'SUSPENDED') {
      throw new AppError('Your account has been suspended. Contact admin.', 403, 'ACCOUNT_SUSPENDED');
    }

    if (user.status === 'DEACTIVATED') {
      throw new AppError('Your account has been deactivated.', 403, 'ACCOUNT_DEACTIVATED');
    }

    // Update last login
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    const payload: TokenPayload = {
      userId: user.id,
      role: user.role,
      email: user.email,
    };

    const tokens = generateTokenPair(payload);
    const { password: _, otpCode: __, otpExpiresAt: ___, ...safeUser } = user;

    return {
      user: safeUser,
      ...tokens,
    };
  }

  async forgotPassword(input: ForgotPasswordInput) {
    const user = await prisma.user.findUnique({
      where: { email: input.email.toLowerCase() },
    });

    if (!user) {
      // Don't reveal whether email exists
      return { message: 'If an account exists with this email, an OTP has been sent.' };
    }

    const otp = generateOTP();
    await prisma.user.update({
      where: { id: user.id },
      data: {
        otpCode: otp,
        otpExpiresAt: new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000),
      },
    });

    await sendEmail({
      to: user.email,
      subject: 'Reset your CampusOS password',
      html: otpEmailTemplate(user.name, otp),
    });

    return { message: 'If an account exists with this email, an OTP has been sent.' };
  }

  async resetPassword(input: ResetPasswordInput) {
    const user = await prisma.user.findUnique({
      where: { email: input.email.toLowerCase() },
    });

    if (!user) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND');
    }

    if (!user.otpCode || !user.otpExpiresAt) {
      throw new AppError('No password reset was requested', 400, 'NO_RESET_REQUEST');
    }

    if (new Date() > user.otpExpiresAt) {
      throw new AppError('OTP has expired. Please request a new one.', 400, 'OTP_EXPIRED');
    }

    if (user.otpCode !== input.otp) {
      throw new AppError('Invalid OTP', 400, 'INVALID_OTP');
    }

    const hashedPassword = await bcrypt.hash(input.newPassword, BCRYPT_ROUNDS);
    await prisma.user.update({
      where: { id: user.id },
      data: {
        password: hashedPassword,
        otpCode: null,
        otpExpiresAt: null,
      },
    });

    return { message: 'Password reset successfully. You can now log in with your new password.' };
  }

  async getMe(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        avatar: true,
        phone: true,
        role: true,
        status: true,
        emailVerified: true,
        lastLoginAt: true,
        createdAt: true,
        student: {
          include: { department: true },
        },
        faculty: {
          include: { department: true },
        },
      },
    });

    if (!user) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND');
    }

    return user;
  }

  async resendOTP(email: string) {
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (!user) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND');
    }

    const otp = generateOTP();
    await prisma.user.update({
      where: { id: user.id },
      data: {
        otpCode: otp,
        otpExpiresAt: new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000),
      },
    });

    await sendEmail({
      to: user.email,
      subject: 'Your CampusOS verification code',
      html: otpEmailTemplate(user.name, otp),
    });

    return { message: 'A new OTP has been sent to your email.' };
  }
}

export const authService = new AuthService();
