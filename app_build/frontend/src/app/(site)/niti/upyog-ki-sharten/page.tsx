import type { Metadata } from 'next';
import { TERMS } from '@/content/pages';
import { absUrl } from '@/lib/site';
import { getSubmissionConfig } from '@/lib/submission';
import { PolicyPage } from '@/components/page/PolicyPage';

export const metadata: Metadata = {
  title: 'उपयोग की शर्तें',
  description: 'शब्दलोक के उपयोग से संबंधित दिशानिर्देश, जो पाठकों, रचनाकारों एवं संपादकीय मंडल के अधिकारों और दायित्वों को स्पष्ट करते हैं।',
  alternates: { canonical: absUrl('/niti/upyog-ki-sharten') },
};

export default async function TermsPage() {
  const { open } = await getSubmissionConfig();
  return (
    <PolicyPage
      policy="terms" prefix="tm" noun="शर्तें" submitOpen={open}
      eyebrow="साफ़ नियम, सुंदर संवाद"
      lead="शब्दलोक के उपयोग से संबंधित दिशानिर्देश, जो पाठकों, रचनाकारों एवं संपादकीय मंडल के अधिकारों और दायित्वों को स्पष्ट करते हैं।"
      paragraphs={TERMS.paragraphs} closing={TERMS.closing}
    />
  );
}
