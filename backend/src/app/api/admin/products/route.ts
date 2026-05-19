import { NextRequest, NextResponse } from 'next/server';
import { ProductService } from '@/services/productService';
import { errorHandler, ValidationError } from '@/lib/errorHandler';
import { writeFile, unlink } from 'fs/promises';
import { existsSync, mkdirSync } from 'fs';
import path from 'path';

const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const UPLOAD_DIR = 'public/images/products';

async function saveImage(file: File): Promise<string> {
  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    throw new ValidationError('Tipo de archivo no permitido. Solo JPEG, PNG, GIF, WebP');
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new ValidationError('El archivo excede el límite de 5MB');
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const uploadDir = path.join(process.cwd(), UPLOAD_DIR);
  if (!existsSync(uploadDir)) {
    mkdirSync(uploadDir, { recursive: true });
  }

  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const uniqueName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${ext}`;
  const filePath = path.join(uploadDir, uniqueName);

  await writeFile(filePath, buffer);

  return `/images/products/${uniqueName}`;
}

async function deleteImage(imagePath: string): Promise<void> {
  if (!imagePath) return;
  
  const domain = process.env.NEXT_PUBLIC_DOMAIN || 'http://localhost:3000';
  if (imagePath.startsWith('http') && !imagePath.includes(domain)) return;
  
  const localPath = imagePath.replace(domain, '');
  const filePath = path.join(process.cwd(), 'public', localPath);
  
  try {
    if (existsSync(filePath)) {
      await unlink(filePath);
    }
  } catch (err) {
    console.warn('No se pudo eliminar la imagen:', filePath);
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    const name = formData.get('name')?.toString();
    const description = formData.get('description')?.toString();
    const priceStr = formData.get('price')?.toString();
    const category = formData.get('category')?.toString() || null;
    const imageFile = formData.get('image') as File | null;

    if (!name || !description || !priceStr || !imageFile) {
      throw new ValidationError('Faltan datos requeridos: name, description, price, image');
    }

    const price = parseFloat(priceStr);
    if (isNaN(price) || price < 0) {
      throw new ValidationError('Precio inválido');
    }

    const imagePath = await saveImage(imageFile);
    const fullImageUrl = ProductService.buildImageUrl(imagePath);

    const product = await ProductService.create({
      name,
      description,
      price,
      image: fullImageUrl,
      category,
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    const { statusCode, message } = errorHandler(error);
    return NextResponse.json({ error: message }, { status: statusCode });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    const id = formData.get('id')?.toString();
    const name = formData.get('name')?.toString();
    const description = formData.get('description')?.toString();
    const priceStr = formData.get('price')?.toString();
    const category = formData.get('category')?.toString();
    const imageFile = formData.get('image') as File | null;
    const previousImage = formData.get('previousImage')?.toString();

    if (!id) {
      throw new ValidationError('ID de producto requerido');
    }

    const updateData: any = {};
    
    if (name) updateData.name = name;
    if (description) updateData.description = description;
    if (priceStr) {
      const price = parseFloat(priceStr);
      if (isNaN(price) || price < 0) {
        throw new ValidationError('Precio inválido');
      }
      updateData.price = price;
    }
    if (category !== undefined) updateData.category = category || null;

    if (imageFile && imageFile.size > 0) {
      if (previousImage) {
        await deleteImage(previousImage);
      }
      
      const imagePath = await saveImage(imageFile);
      updateData.image = ProductService.buildImageUrl(imagePath);
    }

    const product = await ProductService.update(id, updateData);

    return NextResponse.json(product, { status: 200 });
  } catch (error) {
    const { statusCode, message } = errorHandler(error);
    return NextResponse.json({ error: message }, { status: statusCode });
  }
}