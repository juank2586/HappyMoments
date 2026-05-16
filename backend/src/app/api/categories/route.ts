import { NextResponse } from 'next/server';
import { ProductService } from '@/services/productService';
import { errorHandler } from '@/lib/errorHandler';

export async function GET() {
  try {
    const categories = await ProductService.getCategories();
    return NextResponse.json(categories, { status: 200 });
  } catch (error) {
    const { statusCode, message } = errorHandler(error);
    return NextResponse.json({ error: message }, { status: statusCode });
  }
}