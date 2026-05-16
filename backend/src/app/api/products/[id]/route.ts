import { NextRequest, NextResponse } from 'next/server';
import { ProductService } from '@/services/productService';
import { errorHandler, NotFoundError, ValidationError } from '@/lib/errorHandler';
import { sanitizeProductId } from '@/lib/validation';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: rawId } = await params;
    const id = sanitizeProductId(rawId);

    if (!id) {
      throw new ValidationError('ID de producto inválido');
    }

    const product = await ProductService.getById(id);

    if (!product) {
      throw new NotFoundError('Producto no encontrado');
    }

    return NextResponse.json(product, {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      },
    });
  } catch (error) {
    const { statusCode, message } = errorHandler(error);
    return NextResponse.json({ error: message }, { status: statusCode });
  }
}