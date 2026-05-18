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

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: rawId } = await params;
    const id = sanitizeProductId(rawId);

    if (!id) {
      throw new ValidationError('ID de producto inválido');
    }

    const body = await request.json();

    if (!body.name && !body.description && body.price === undefined && !body.image && body.category === undefined) {
      throw new ValidationError('No hay datos para actualizar');
    }

    const product = await ProductService.update(id, body);

    return NextResponse.json(product, { status: 200 });
  } catch (error) {
    const { statusCode, message } = errorHandler(error);
    return NextResponse.json({ error: message }, { status: statusCode });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: rawId } = await params;
    const id = sanitizeProductId(rawId);

    if (!id) {
      throw new ValidationError('ID de producto inválido');
    }

    await ProductService.delete(id);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    const { statusCode, message } = errorHandler(error);
    return NextResponse.json({ error: message }, { status: statusCode });
  }
}