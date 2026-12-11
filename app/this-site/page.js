import ThisSite from './ThisSite';
import { pageMeta } from '../lib/meta';

export const metadata = pageMeta({
  title: 'abhi.work',
  description: 'My portfolio since 2020, now in its third version, and the two before it.',
  image: '/og/this-site.jpg',
  path: '/this-site',
});

export default ThisSite;
