/**
 * behavior-tree
 */

let debug = false

export function setDebug(_debug: boolean) {
  debug = _debug
}

type BehaviorFunction = () => boolean | null | undefined
type BehaviorArray = BehaviorFunction[]

function some(name: string, cond: boolean, arr: BehaviorArray): BehaviorFunction {
  let i = 0
  const len = arr.length
  let ret: boolean | null | undefined
  let fn: BehaviorFunction

  return function next(): boolean | null {
    fn = arr[i]
    try {
      ret = fn.call(this)
      if (ret === undefined) ret = true
      if (ret !== cond) return ret !== null && (i = 0), ret
      if (++i === len) return i = 0, cond
    }
    finally {
      debug && (fn.name !== 'next' || (cond === false && ret === false))
        && console.log(`${name}: ${ret ? '✓' : '𐄂'} ${fn.name}`)
    }
    return next.call(this)
  }
}

export function sequence(name: string, arr: BehaviorArray): BehaviorFunction {
  return some(name, true, arr)
}

export function select(name: string, arr: BehaviorArray): BehaviorFunction {
  return some(name, false, arr)
}

export function not(fn: BehaviorFunction): BehaviorFunction {
  const _fn = function(): boolean {
    return !fn.call(this)
  }
  Object.defineProperty(_fn, 'name', {
    value: `!${fn.name}`,
  })
  return _fn
}

export function repeat(fn: BehaviorFunction): BehaviorFunction {
  return function(): boolean | null {
    if (fn.call(this)) return null
    else return true
  }
}

export function all(name: string, arr: BehaviorArray): () => void {
  return function(): void {
    debug && console.log(`${name} all`)
    arr.forEach(fn => fn.call(this))
  }
}
