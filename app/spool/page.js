import Spool from './Spool';
import { pageMeta } from '../lib/meta';

export const metadata = pageMeta({
  title: 'Spool',
  description: 'A self-hosted viewer for browsing film photo archives roll by roll.',
  image: '/og/spool.jpg',
  path: '/spool',
});

export default Spool;
