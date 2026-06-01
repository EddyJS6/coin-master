import { motion } from 'framer-motion'
import {
  getBossCurrentHp,
  getBossDefeatReward,
  getBossForVillage,
  isBossDefeated,
} from '../lib/bosses'
import { getRewardLabel } from '../lib/rewards'
import { useGameStore } from '../store/gameStore'
import GameIcon from './ui/GameIcon'
import ProgressBar from './ui/ProgressBar'

export default function BossPanel() {
  const villageLevel = useGameStore((state) => state.villageLevel)
  const bossHp = useGameStore((state) => state.bossHp)
  const defeatedBosses = useGameStore((state) => state.defeatedBosses)
  const boss = getBossForVillage(villageLevel)

  if (!boss) {
    return null
  }

  const defeated = isBossDefeated(defeatedBosses, boss.id)
  const currentHp = defeated ? 0 : getBossCurrentHp(bossHp, boss)
  const reward = getBossDefeatReward(villageLevel)

  return (
    <motion.section
      className={`boss-panel ${boss.backdropClass} ${defeated ? 'is-defeated' : ''}`}
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
    >
      <div className="boss-arena">
        <span className="boss-orbit boss-orbit-one" />
        <span className="boss-orbit boss-orbit-two" />
        <motion.div
          className="boss-avatar"
          animate={defeated ? { rotate: -8, scale: 0.88, opacity: 0.62 } : { y: [0, -8, 0] }}
          transition={defeated ? undefined : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        >
          <span>{boss.icon}</span>
        </motion.div>
      </div>

      <div className="boss-content">
        <div className="boss-kicker">
          <GameIcon variant="boss" size="sm" />
          Boss du village {boss.villageLevel}
        </div>
        <h3>{boss.name}</h3>
        <p>{defeated ? 'Vaincu. La route vers le prochain monde est ouverte.' : boss.title}</p>

        <div className="boss-health-row">
          <strong>{currentHp.toLocaleString('fr-FR')} PV</strong>
          <span>/ {boss.maxHp.toLocaleString('fr-FR')}</span>
        </div>
        <ProgressBar value={currentHp} max={boss.maxHp} label={`PV ${boss.name}`} />

        <div className="boss-reward">
          <span>Butin de victoire</span>
          <strong>{getRewardLabel(reward)}</strong>
        </div>
      </div>

      <div className="boss-actions">
        <div className="boss-tip">
          <strong>Symbole de boss</strong>
          <span>Quand ce boss est vivant, une couronne apparaît sur la machine : 1 couronne inflige des dégâts mineurs, 2 des dégâts modérés, 3 des dégâts majeurs.</span>
        </div>
        <div className="boss-symbol-rule">
          <GameIcon variant="boss" size="sm" />
          <span>Dégâts amplifiés par le multiplicateur de mise.</span>
        </div>
      </div>
    </motion.section>
  )
}
