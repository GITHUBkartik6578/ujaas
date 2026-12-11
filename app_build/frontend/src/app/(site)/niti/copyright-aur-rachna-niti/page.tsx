import type { Metadata } from 'next';
import { COPYRIGHT } from '@/content/pages';
import { absUrl } from '@/lib/site';
import { getSubmissionConfig } from '@/lib/submission';
import { PolicyPage } from '@/components/page/PolicyPage';

export const metadata: Metadata = {
  title: 'कॉपीराइट एवं प्रकाशन नीति',
  description: 'मौलिक सृजन का सम्मान, रचनाकारों के अधिकारों का संरक्षण और उत्तरदायी प्रकाशन शब्दलोक की साहित्यिक प्रतिबद्धता के आधार हैं।',
  alternates: { canonical: absUrl('/niti/copyright-aur-rachna-niti') },
};

export default async function CopyrightPage() {
  const { open } = await getSubmissionConfig();
  return (
    <PolicyPage
      policy="copyright" prefix="cp" noun="नीति" submitOpen={open}
      eyebrow="आपकी रचना, आपका अधिकार"
      lead="मौलिक सृजन का सम्मान, रचनाकारों के अधिकारों का संरक्षण और उत्तरदायी प्रकाशन शब्दलोक की साहित्यिक प्रतिबद्धता के आधार हैं।"
      paragraphs={COPYRIGHT.paragraphs} closing={COPYRIGHT.closing}
    />
  );
}
