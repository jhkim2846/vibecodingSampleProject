import Image from "next/image"

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
            About Us
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium">
            우리의 이야기
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative aspect-[4/5] bg-muted overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=1000&fit=crop"
              alt="SIHWAN 매장 인테리어"
              fill
              className="object-cover"
            />
          </div>

          {/* Text Content */}
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-2xl lg:text-3xl font-medium mb-4">
                창의성, 품질, 그리고 지속가능성
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                2026년 시작된 SIHWAN은 시간이 지나도 변치 않는 가치를 추구합니다. 
                우리는 단순한 옷이 아닌, 당신의 삶에 우아함을 더하는 경험을 선사합니다.
              </p>
            </div>

            <div>
              <p className="text-muted-foreground leading-relaxed">
                최고급 소재와 숙련된 장인의 손길이 만나 탄생하는 MAISON의 제품들은 
                현대적인 실루엣과 클래식한 디테일의 완벽한 조화를 이룹니다. 
                지속 가능한 패션을 위해 환경친화적인 소재 선택과 윤리적인 생산 과정을 고수합니다.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              <div>
                <p className="font-serif text-3xl lg:text-4xl font-semibold">15+</p>
                <p className="text-sm text-muted-foreground mt-1">Years of Excellence</p>
              </div>
              <div>
                <p className="font-serif text-3xl lg:text-4xl font-semibold">50K+</p>
                <p className="text-sm text-muted-foreground mt-1">Happy Customers</p>
              </div>
              <div>
                <p className="font-serif text-3xl lg:text-4xl font-semibold">12</p>
                <p className="text-sm text-muted-foreground mt-1">Store Locations</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
