import { prisma } from '@/lib/prisma';
import { Product, ProductsResponse } from '@/types/product';
import { validatePaginationInput, sanitizeCategory, sanitizeProductId } from '@/lib/validation';
import { generateSkip } from '@/lib/utils';
import { API_CONFIG } from '@/constants/config';
import { unlink } from 'fs/promises';
import path from 'path';

export class ProductService {
  static async getAll(
    page: unknown = 1,
    limit: unknown = 10,
    category?: string
  ): Promise<ProductsResponse> {
    const { page: validatedPage, limit: validatedLimit } = validatePaginationInput(page, limit);
    const sanitizedCategory = sanitizeCategory(category);

    const skip = generateSkip(validatedPage, validatedLimit);
    const take = validatedLimit;
    const where = sanitizedCategory ? { category: sanitizedCategory } : {};

    const [products, totalItems] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.product.count({ where }),
    ]);

    return {
      currentPage: validatedPage,
      sizePage: validatedLimit,
      totalItem: totalItems,
      data: products as Product[],
    };
  }

  static async getCategories(): Promise<string[]> {
    const products = await prisma.product.findMany({
      select: { category: true },
      distinct: ['category'],
    });
    return products
      .map(p => p.category)
      .filter((c): c is string => c !== null);
  }

  static async getById(id: string): Promise<Product | null> {
    const sanitizedId = sanitizeProductId(id);
    if (!sanitizedId) return null;

    const product = await prisma.product.findUnique({
      where: { id: sanitizedId },
    });

    return product as Product | null;
  }

  static buildImageUrl(imagePath: string): string {
    if (!imagePath) return '';
    if (imagePath.startsWith('http')) return imagePath;
    return `${API_CONFIG.DOMAIN}${imagePath}`;
  }

  static async create(data: { name: string; description: string; price: number; image: string; category?: string | null }): Promise<Product> {
    const fullImageUrl = this.buildImageUrl(data.image);
    
    const product = await prisma.product.create({
      data: {
        name: data.name,
        description: data.description,
        price: data.price,
        image: fullImageUrl,
        category: data.category || null,
      },
    });

    return product as Product;
  }

  static async update(id: string, data: { name?: string; description?: string; price?: number; image?: string; category?: string | null }): Promise<Product> {
    const sanitizedId = sanitizeProductId(id);
    if (!sanitizedId) throw new Error('ID inválido');

    const updateData: any = {};
    if (data.name) updateData.name = data.name;
    if (data.description) updateData.description = data.description;
    if (data.price !== undefined) updateData.price = data.price;
    if (data.image) updateData.image = this.buildImageUrl(data.image);
    if (data.category !== undefined) updateData.category = data.category;

    const product = await prisma.product.update({
      where: { id: sanitizedId },
      data: updateData,
    });

    return product as Product;
  }

  static async delete(id: string): Promise<void> {
    const sanitizedId = sanitizeProductId(id);
    if (!sanitizedId) throw new Error('ID inválido');

    const product = await prisma.product.findUnique({ where: { id: sanitizedId } });
    
    if (product?.image) {
      const domain = API_CONFIG.DOMAIN;
      const localPath = product.image.replace(domain, '');
      
      if (!product.image.startsWith('http') || product.image.includes(domain)) {
        const filePath = path.join(process.cwd(), 'public', localPath);
        try {
          await unlink(filePath);
        } catch (err) {
          console.warn('No se pudo eliminar la imagen:', filePath);
        }
      }
    }

    await prisma.product.delete({ where: { id: sanitizedId } });
  }
}