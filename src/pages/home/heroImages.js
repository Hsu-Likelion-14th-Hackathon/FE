import heroPlane512 from '@/assets/images/home/hero-plane-512.webp'
import heroPlane768 from '@/assets/images/home/hero-plane-768.webp'
import heroPlane1024 from '@/assets/images/home/hero-plane.webp'
import heroSuitcase512 from '@/assets/images/home/hero-suitcase-512.webp'
import heroSuitcase768 from '@/assets/images/home/hero-suitcase-768.webp'
import heroSuitcase1024 from '@/assets/images/home/hero-suitcase.webp'
import heroWatch512 from '@/assets/images/home/hero-watch-512.webp'
import heroWatch768 from '@/assets/images/home/hero-watch-768.webp'
import heroWatch1024 from '@/assets/images/home/hero-watch.webp'

/*
 * 홈 히어로 이미지의 해상도별 사본.
 *
 * 원본(1024px)은 태블릿에서 2.4배로 키워도 뭉개지지 않게 둔 크기라, 휴대폰은
 * 필요한 것보다 2~4배 큰 파일을 받았다. 같은 원본을 512·768px로 줄인 사본
 * (WebP, 원본과 같은 품질 90)을 두고 브라우저가 화면 크기와 DPR에 맞춰 고른다.
 * 가장 큰 후보는 원본 그대로라 고해상도 기기와 태블릿은 지금과 같다.
 *
 * sizes는 히어로 배율(useScaleToFit)이 가장 커지는 경우의 표시 폭이다.
 * 배율은 min(2.4, 폭/390, 높이/703)이라 폭/390 이하이므로, 설계 폭 × 100vw/390
 * 과 설계 폭 × 2.4 중 작은 값이면 실제보다 작게 잡는 일이 없다.
 * 이미지는 object-fit: fill로 늘여 그리므로, 세로로 더 늘어나는 가방·시계는
 * 세로에 필요한 해상도를 폭으로 바꾼 값을 쓴다.
 * - 비행기: 357×280 → 357px
 * - 가방: 132×229(정사각 원본) → 229px
 * - 시계: 141.6×116.2(1024×559 원본) → 116.2 × 1024/559 ≈ 213px
 */
export const heroPlane = {
  src: heroPlane1024,
  srcSet: `${heroPlane512} 512w, ${heroPlane768} 768w, ${heroPlane1024} 1024w`,
  sizes: 'min(91.54vw, 857px)',
}

export const heroSuitcase = {
  src: heroSuitcase1024,
  srcSet: `${heroSuitcase512} 512w, ${heroSuitcase768} 768w, ${heroSuitcase1024} 1024w`,
  sizes: 'min(58.72vw, 550px)',
}

export const heroWatch = {
  src: heroWatch1024,
  srcSet: `${heroWatch512} 512w, ${heroWatch768} 768w, ${heroWatch1024} 1024w`,
  sizes: 'min(54.6vw, 511px)',
}
