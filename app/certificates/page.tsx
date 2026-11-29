import type { Metadata } from 'next';
import { CertificatesPageBody } from '@/components/CertificatesPageBody';

export const metadata: Metadata = {
  title: 'rez — certificates',
  description:
    'six records: courses, exams and one competition. the scans, the issuer, the date and what each one actually covered.',
  openGraph: {
    title: 'rez — certificates',
    description: 'six records on one wall: courses, exams and one competition.',
    type: 'website',
  },
};

export default function CertificatesPage() {
  return <CertificatesPageBody />;
}
