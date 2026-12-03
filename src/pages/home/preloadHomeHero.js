import { preload } from 'react-dom'

import { heroPlane } from './heroImages.js'

/**
 * 홈으로 들어왔다면 히어로 비행기(LCP)를 바로 받기 시작한다.
 *
 * 이미지는 홈 화면 모듈을 받고 그린 뒤에야 요청되어, 진입 JS → 화면 모듈 →
 * 렌더를 다 기다렸다. 진입점에서 미리 받으면 화면 모듈을 받는 동안 함께
 * 내려온다. img와 같은 srcset·sizes를 넘겨야 같은 후보를 골라 두 번 받지 않는다.
 * 다른 주소로 들어온 사람에게는 쓰지 않을 이미지라 받지 않는다.
 */
export default function preloadHomeHero(pathname = window.location.pathname) {
  if (pathname.replace(/\/+$/, '') !== '') return
  preload(heroPlane.src, {
    as: 'image',
    imageSrcSet: heroPlane.srcSet,
    imageSizes: heroPlane.sizes,
    fetchPriority: 'high',
  })
}
