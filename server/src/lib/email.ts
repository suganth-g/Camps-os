import nodemailer from 'nodemailer';
import { env } from '../config/env';

let transporter: nodemailer.Transporter | null = null;

function getTransporter() {
  if (transporter) return transporter;
  
  if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS) {
    console.warn('⚠️  Email not configured. Set SMTP_HOST, SMTP_USER, SMTP_PASS in .env');
    return null;
  }

  transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT || 587,
    secure: env.SMTP_PORT === 465,
    auth: {
      user: env.SMTP_USER,
      pass: env.SMTP_PASS,
    },
  });

  return transporter;
}

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail(options: EmailOptions): Promise<boolean> {
  const transport = getTransporter();
  
  if (!transport) {
    console.log(`📧 [DEV] Email to ${options.to}: ${options.subject}`);
    return true; // Silently succeed in dev without SMTP
  }

  try {
    await transport.sendMail({
      from: env.EMAIL_FROM,
      ...options,
    });
    return true;
  } catch (error) {
    console.error('Email send error:', error);
    return false;
  }
}

export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export function otpEmailTemplate(name: string, otp: string): string {
  return `
    <div style="font-family: 'Inter', sans-serif; max-width: 480px; margin: 0 auto; padding: 40px 24px; background: #ffffff;">
      <div style="text-align: center; margin-bottom: 32px;">
        <div style="display: inline-flex; align-items: center; gap: 8px;">
          <div style="width: 36px; height: 36px; background: linear-gradient(135deg, #6366f1, #8b5cf6); border-radius: 10px; display: flex; align-items: center; justify-content: center;">
            <span style="color: white; font-weight: 900; font-size: 16px;">⚡</span>
          </div>
          <span style="font-size: 20px; font-weight: 800; color: #0f172a;">Campus<span style="color: #6366f1;">OS</span></span>
        </div>
      </div>
      <h1 style="font-size: 24px; font-weight: 700; color: #0f172a; margin-bottom: 8px;">Verify your email</h1>
      <p style="color: #64748b; font-size: 14px; line-height: 1.6; margin-bottom: 24px;">
        Hi ${name}, use the code below to verify your email address. This code expires in 10 minutes.
      </p>
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; text-align: center; margin-bottom: 24px;">
        <span style="font-size: 36px; font-weight: 800; letter-spacing: 8px; color: #6366f1;">${otp}</span>
      </div>
      <p style="color: #94a3b8; font-size: 12px; text-align: center;">
        If you didn't request this, you can safely ignore this email.
      </p>
    </div>
  `;
}

export function welcomeEmailTemplate(name: string): string {
  return `
    <div style="font-family: 'Inter', sans-serif; max-width: 480px; margin: 0 auto; padding: 40px 24px; background: #ffffff;">
      <div style="text-align: center; margin-bottom: 32px;">
        <div style="display: inline-flex; align-items: center; gap: 8px;">
          <div style="width: 36px; height: 36px; background: linear-gradient(135deg, #6366f1, #8b5cf6); border-radius: 10px; display: flex; align-items: center; justify-content: center;">
            <span style="color: white; font-weight: 900; font-size: 16px;">⚡</span>
          </div>
          <span style="font-size: 20px; font-weight: 800; color: #0f172a;">Campus<span style="color: #6366f1;">OS</span></span>
        </div>
      </div>
      <h1 style="font-size: 24px; font-weight: 700; color: #0f172a; margin-bottom: 8px;">Welcome to CampusOS! 🎉</h1>
      <p style="color: #64748b; font-size: 14px; line-height: 1.6;">
        Hi ${name}, your account has been created successfully. Your account is currently pending admin approval.
        You'll be notified once your account is activated.
      </p>
    </div>
  `;
}
