import { NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { put } from '@vercel/blob';
import prisma from '@/lib/prisma';
import { requireAuth } from '@/lib/api-guard';
import { validateMagicBytes } from '@/lib/magic-bytes';
import { uploadCategorySchema } from '@/lib/validations';

export async function POST(request: Request) {
  const auth = await requireAuth();
  if (!auth.authorized) return auth.response;

  try {
    const data = await request.formData();
    const file: File | null = data.get('file') as unknown as File;
    const rawCategory = (data.get('category') as string) || 'GENERAL';

    // Validate category
    const catParsed = uploadCategorySchema.safeParse(rawCategory);
    const category = catParsed.success ? catParsed.data : 'GENERAL';

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    // Strict MIME whitelist
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    if (!validTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type. Allowed: JPG, PNG, WebP, PDF' },
        { status: 400 }
      );
    }

    // Size limit: 15MB
    if (file.size > 15 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'File size must be under 15MB' },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();

    // Magic byte validation — prevents MIME spoofing
    if (!validateMagicBytes(bytes, file.type)) {
      return NextResponse.json(
        { error: 'File content does not match the declared type. Upload rejected.' },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(bytes);

    // Sanitize filename
    const ext = path.extname(file.name).toLowerCase() || '.jpg';
    const cleanName = path
      .basename(file.name, ext)
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 30);
    const filename = `${cleanName}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}${ext}`;

    // Prevent path traversal
    if (filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
      return NextResponse.json({ error: 'Invalid filename' }, { status: 400 });
    }

    let url: string;
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      // Production (Vercel): the serverless filesystem is read-only, so store in Vercel Blob.
      const blob = await put(`uploads/${filename}`, buffer, { access: 'public', contentType: file.type });
      url = blob.url;
    } else {
      // Local development: write into public/uploads.
      try {
        const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
        await mkdir(uploadsDir, { recursive: true });
        await writeFile(path.join(uploadsDir, filename), buffer);
        url = `/uploads/${filename}`;
      } catch {
        return NextResponse.json(
          { error: 'File storage is not configured. Connect a Vercel Blob store (BLOB_READ_WRITE_TOKEN).' },
          { status: 503 }
        );
      }
    }

    // Index into MediaAsset
    const mediaAsset = await prisma.mediaAsset.create({
      data: {
        filename: file.name,
        url,
        mimeType: file.type,
        size: file.size,
        category,
        alt: cleanName.replace(/-/g, ' '),
      },
    });

    return NextResponse.json({
      success: true,
      url,
      assetId: mediaAsset.id,
      filename: file.name,
      size: file.size,
      type: file.type,
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Failed to upload file' }, { status: 500 });
  }
}
