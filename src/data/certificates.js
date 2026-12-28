import { asset } from '@/lib/utils';

// "image" is optional: put the file in public/certificates and use asset('certificates/file.webp').
// "credentialUrl" is optional too: only use links that visitors can open without signing in.
// "category" must be one of the categories in CertificatesPage.

const certificates = [
  {
    title: 'Assistant Web Developer',
    issuer: 'BNSP (Indonesian Professional Certification Authority)',
    date: 'Aug 2026, valid for 3 years',
    category: 'Professional',
    image: asset('certificates/bnsp-assistant-web-developer-thumb.webp'),
    credentialUrl: asset('certificates/bnsp-assistant-web-developer.webp'),
  },
  {
    title: 'JEV: Model yang Memutuskan, Bukan Menulis',
    issuer: 'Bosowa B-Learning',
    date: 'Nov 2026',
    category: 'Professional',
    image: asset('certificates/bosowa-b-learning-jev-thumb.webp'),
    credentialUrl: asset('certificates/bosowa-b-learning-jev.webp'),
  },
];

export default certificates;
