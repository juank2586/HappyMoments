import { prisma } from '@/lib/prisma';
import { Product, ProductsResponse } from '@/types/product';
import { validatePaginationInput, sanitizeCategory, sanitizeProductId } from '@/lib/validation';
import { generateSkip } from '@/lib/utils';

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
}