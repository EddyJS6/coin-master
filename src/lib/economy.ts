export function getVillageCoinScale(villageLevel: number): number {
  return Math.pow(Math.max(1, villageLevel), 0.68)
}

export function roundCoinAmount(value: number): number {
  if (value < 10_000) {
    return Math.max(0, Math.round(value / 100) * 100)
  }

  if (value < 1_000_000) {
    return Math.round(value / 1_000) * 1_000
  }

  return Math.round(value / 10_000) * 10_000
}

export function scaleCoinsByVillage(baseCoins: number, villageLevel: number): number {
  return roundCoinAmount(baseCoins * getVillageCoinScale(villageLevel))
}

export function scaleCoinsPerVillageReward(coinsPerVillageLevel: number, villageLevel: number): number {
  const village = Math.max(1, villageLevel)
  const rawReward = coinsPerVillageLevel * getVillageCoinScale(village)
  const softCap = 220_000 * Math.pow(village, 1.22)

  if (rawReward <= softCap) {
    return roundCoinAmount(rawReward)
  }

  return roundCoinAmount(softCap * (1 + Math.log10(rawReward / softCap)))
}
