import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          {/* Tagline */}
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-6">
            Since 2026
          </p>
          
          {/* Main Heading */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-tight tracking-tight text-balance">
            시간을 초월한
            <br />
            우아함을 담다
          </h1>
          
          {/* Subtitle */}
          <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
            SIHWAN은 현대적인 감각과 클래식한 우아함을 결합하여,
            <br className="hidden md:block" />
            당신만의 특별한 스타일을 완성합니다.
          </p>
          
          {/* CTA Buttons */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="#about"
              className="group inline-flex items-center gap-2 text-sm tracking-wide"
            >
              <span className="border-b border-foreground pb-0.5">브랜드 스토리 보기</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="#values"
              className="inline-flex items-center justify-center px-8 py-3 text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              쇼핑몰 방문하기
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs tracking-widest uppercase text-muted-foreground">Scroll</span>
        <div className="w-px h-12 bg-border" />
      </div>
    </section>
  )
}
