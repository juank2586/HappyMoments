import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';

export class AuthService {
  static async validateUser(email: string, password: string): Promise<{ id: string; email: string; name: string | null } | null> {
    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, email: true, password: true, name: true },
    });

    if (!user) return null;

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return null;

    return { id: user.id, email: user.email, name: user.name };
  }

  static async createUser(email: string, password: string, name?: string): Promise<{ id: string; email: string; name: string | null }> {
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const user = await prisma.user.create({
      data: { email, password: hashedPassword, name },
      select: { id: true, email: true, name: true },
    });

    return user;
  }

  static async getUserById(id: string): Promise<{ id: string; email: string; name: string | null } | null> {
    const user = await prisma.user.findUnique({
      where: { id },
      select: { id: true, email: true, name: true },
    });

    return user;
  }
}