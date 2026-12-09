import ThisSite from './ThisSite';
import { pageMeta } from '../lib/meta';

export const metadata = pageMeta({
  title: 'How this site was built',
  description: 'The decisions behind abhi.work: how it moves, how it keeps your place, and the tools I built to run it.',
  image: '/og/this-site.jpg',
  path: '/this-site',
});

export default ThisSite;
