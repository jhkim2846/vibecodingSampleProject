import { Gem, Leaf, Heart, Sparkles } from "lucide-react"

const values = [
  {
    icon: Gem,
    number: "01",
    title: "품질 우선주의",
    description: "최고급 소재만을 엄선하여 사용하며, 모든 제품은 숙련된 장인의 손길로 완성됩니다. 하나하나의 스티치까지 완벽을 추구합니다."
  },
  {
    icon: Leaf,
    number: "02",
    title: "지속 가능한 패션",
    description: "환경을 생각하는 친환경 소재와 윤리적인 생산 과정을 통해 지구와 함께하는 패션을 만들어갑니다."
  },
  {
    icon: Heart,
    number: "03",
    title: "고객 중심 서비스",
    description: "개인 맞춤 스타일링부터 애프터 서비스까지, 고객의 만족을 최우선으로 생각합니다."
  },
  {
    icon: Sparkles,
    number: "04",
    title: "혁신적인 디자인",
    description: "전통과 현대의 조화, 트렌드를 선도하면서도 시간이 지나도 사랑받는 타임리스 디자인을 추구합니다."
  }
]

export function ValuesSection() {
  return (
    <section id="values" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Our Values
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium">
            핵심 가치
          </h2>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {values.map((value, index) => (
            <div 
              key={index}
              className="group p-8 lg:p-10 border border-border hover:bg-card transition-colors"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <span className="font-serif text-4xl lg:text-5xl font-light text-muted-foreground/50">
                    {value.number}
                  </span>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <value.icon className="h-5 w-5 text-accent" />
                    <h3 className="font-serif text-xl lg:text-2xl font-medium">
                      {value.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
