export function calculateTradeMetrics(inputs) {
  const {
    accountBalance,
    riskPercentage,
    entryPrice,
    exitPrice,
    leverage,
    positionType
  } = inputs

  // Validate inputs
  if (!accountBalance || !riskPercentage || !entryPrice || !exitPrice || !leverage) {
    throw new Error('All fields are required')
  }

  if (accountBalance <= 0) {
    throw new Error('Account balance must be positive')
  }

  if (riskPercentage <= 0 || riskPercentage > 100) {
    throw new Error('Risk percentage must be between 0-100%')
  }

  if (entryPrice <= 0 || exitPrice <= 0) {
    throw new Error('Entry and exit prices must be positive')
  }

  if (leverage < 1 || leverage > 200) {
    throw new Error('Leverage must be between 1-200x')
  }

  // Check if position direction makes sense
  if (positionType === 'long' && exitPrice >= entryPrice) {
    throw new Error('For long positions, stop loss must be below entry price')
  }

  if (positionType === 'short' && exitPrice <= entryPrice) {
    throw new Error('For short positions, take profit must be above entry price')
  }

  // Calculate risk amount
  const riskAmount = (accountBalance * riskPercentage) / 100

  // Calculate price difference
  const priceDifference = Math.abs(entryPrice - exitPrice)
  const priceChangePercent = (priceDifference / entryPrice) * 100

  // Calculate position size based on risk
  const positionSize = riskAmount / (priceDifference / entryPrice)

  // Calculate notional value
  const notionalValue = positionSize * leverage

  // Calculate margin required
  const marginRequired = positionSize

  // Calculate liquidation price
  // For long: liquidation = entry - (margin / position_size)
  // For short: liquidation = entry + (margin / position_size)
  const liquidationBuffer = 0.02 // 2% buffer for fees and slippage
  const effectiveMarginRatio = (1 / leverage) - liquidationBuffer
  
  let liquidationPrice
  if (positionType === 'long') {
    liquidationPrice = entryPrice * (1 - effectiveMarginRatio)
  } else {
    liquidationPrice = entryPrice * (1 + effectiveMarginRatio)
  }

  // Calculate distance to liquidation
  const liquidationDistance = Math.abs(entryPrice - liquidationPrice) / entryPrice * 100

  // Calculate potential P&L
  const potentialPnL = positionType === 'long' 
    ? (exitPrice - entryPrice) * (positionSize / entryPrice)
    : (entryPrice - exitPrice) * (positionSize / entryPrice)

  // Calculate risk/reward ratio
  const rewardAmount = Math.abs(potentialPnL)
  const riskRewardRatio = (rewardAmount / riskAmount).toFixed(2)

  return {
    positionSize: Math.round(positionSize),
    notionalValue: Math.round(notionalValue),
    marginRequired: Math.round(marginRequired),
    liquidationPrice: Math.round(liquidationPrice * 100) / 100,
    riskAmount: Math.round(riskAmount),
    potentialPnL: Math.round(potentialPnL),
    liquidationDistance: Math.round(liquidationDistance * 100) / 100,
    riskRewardRatio: parseFloat(riskRewardRatio),
    priceChangePercent: Math.round(priceChangePercent * 100) / 100
  }
}