import { NextRequest, NextResponse } from 'next/server';
import { ProductService } from '@/services/productService';
import { errorHandler, NotFoundError } from '@/lib/errorHandler';
import { sanitizeString } from '@/lib/validation';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = sanitizeString(searchParams.get('page'));
    const limit = sanitizeString(searchParams.get('limit'));
    const category = sanitizeString(searchParams.get('category'));

    const products = await ProductService.getAll(page, limit, category);

    if (!products.data || products.data.length === 0) {
      throw new NotFoundError('No se encontraron productos');
    }

    return NextResponse.json(products, {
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