import { not, select, sequence, setDebug } from './index.ts'

const context = {
  ammo: 10,
  health: 100,
  enemyVisible: false,
}
const checkHealth = () => context.health > 50
const findCover = () => context.enemyVisible
const heal = () => {
  context.health += 10
  return true
}
const shoot = () => {
  context.ammo -= 1
  context.health -= 25
  return true
}

const run = select('ai', [
  sequence('attack', [checkHealth, shoot]),
  sequence('defend', [not(checkHealth), findCover, heal]),
])

setDebug(true)
console.log(context)
run()
console.log(context)
run()
console.log(context)
context.enemyVisible = true
run()
console.log(context)
