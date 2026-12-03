import { beforeEach, describe, expect, test, vi } from 'vitest'

import { heroPlane } from './heroImages.js'
import preloadHomeHero from './preloadHomeHero.js'

const { preload } = vi.hoisted(() => ({ preload: vi.fn() }))

vi.mock('react-dom', () => ({ preload }))

describe('preloadHomeHero', () => {
  beforeEach(() => {
    preload.mockClear()
  })

  test('홈에서는 히어로 비행기를 img와 같은 후보로 먼저 받는다', () => {
    preloadHomeHero('/')

    expect(preload).toHaveBeenCalledOnce()
    expect(preload).toHaveBeenCalledWith(heroPlane.src, {
      as: 'image',
      imageSrcSet: heroPlane.srcSet,
      imageSizes: heroPlane.sizes,
      fetchPriority: 'high',
    })
  })

  test('다른 주소로 들어오면 받지 않는다', () => {
    preloadHomeHero('/products')
    preloadHomeHero('/boarding-pass')

    expect(preload).not.toHaveBeenCalled()
  })
})
