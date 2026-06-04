import { NextRequest, NextResponse } from 'next/server';
import { complianceExportService, ExportOptions } from '@/lib/compliance/export-service';
import { getCurrentDbUser } from '@/lib/auth';

const ROLES = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  HR_ADMIN: 'HR_ADMIN',
  FINANCE: 'FINANCE',
} as const;

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentDbUser();
    if (!user || !['SUPER_ADMIN', 'HR_ADMIN', 'FINANCE'].includes(user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type') as any;
    const year = parseInt(searchParams.get('year') || '0');
    const month = parseInt(searchParams.get('month') || '0');
    const format = (searchParams.get('format') || 'csv') as 'csv' | 'pdf';

    if (!type || !year || !['PAYE', 'NSSF'].includes(type)) {
      return NextResponse.json({ error: 'Missing/invalid type or year' }, { status: 400 });
    }

    const options: ExportOptions = { type, year, month: month || undefined, format };

    const result = await complianceExportService.exportCompliance(options);

    const headers = new Headers();
    headers.set('Content-Type', result.contentType);
    headers.set('Content-Disposition', `attachment; filename="${result.filename}"`);

    return new NextResponse(result.data as string, { headers, status: 200 });
  } catch (error) {
    console.error('[Compliance Export] Error:', error);
    return NextResponse.json({ error: 'Export failed' }, { status: 500 });
  }
}

