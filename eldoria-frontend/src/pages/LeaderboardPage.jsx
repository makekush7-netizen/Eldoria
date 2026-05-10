import PageWrapper from '../components/layout/PageWrapper';
import Leaderboard from '../components/features/Leaderboard';
import { motion } from 'framer-motion';

export default function LeaderboardPage() {
  return (
    <PageWrapper>
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="font-cinzel text-3xl font-black text-guild-dark">🏆 Guild Leaderboard</h1>
        <p className="font-dm text-guild-light mt-2">The top Apprentices of Eldoria — ranked by total Aura earned</p>
      </motion.div>
      <Leaderboard limit={10} />
    </PageWrapper>
  );
}
