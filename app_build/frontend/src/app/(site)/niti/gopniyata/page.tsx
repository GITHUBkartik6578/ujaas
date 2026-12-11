import type { Metadata } from 'next';
import { PRIVACY } from '@/content/pages';
import { absUrl } from '@/lib/site';
import { getSubmissionConfig } from '@/lib/submission';
import { PolicyPage } from '@/components/page/PolicyPage';

export const metadata: Metadata = {
  title: 'गोपनीयता नीति',
  description: 'आपकी निजता हमारे लिए महत्त्वपूर्ण है। शब्दलोक आपकी व्यक्तिगत जानकारी के जिम्मेदार उपयोग एवं संरक्षण के प्रति प्रतिबद्ध है।',
  alternates: { canonical: absUrl('/niti/gopniyata') },
};

export default async function PrivacyPage() {
  const { open } = await getSubmissionConfig();
  return (
    <PolicyPage
      policy="privacy" prefix="pv" noun="नीति" submitOpen={open}
      eyebrow="आपकी जानकारी, हमारी ज़िम्मेदारी"
      lead="आपकी निजता हमारे लिए महत्त्वपूर्ण है। शब्दलोक आपकी व्यक्तिगत जानकारी के जिम्मेदार उपयोग एवं संरक्षण के प्रति प्रतिबद्ध है।"
      paragraphs={PRIVACY.paragraphs} closing={PRIVACY.closing}
    />
  );
}
