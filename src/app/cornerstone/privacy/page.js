import { pageMetadata } from '@/lib/seo';
import { getBrand } from '@/config';
import PrivacyPolicy from '@/components/shared/PrivacyPolicy';

export const metadata = pageMetadata('cornerstone', '/privacy');
export default function Page() {
  return <PrivacyPolicy brand={getBrand('cornerstone')} />;
}
