import Image from "next/image"

const team = [
  {
    name: "김서연",
    role: "CEO & Creative Director",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop&crop=face",
    description: "파리에서 패션 디자인을 전공, 15년간 글로벌 럭셔리 브랜드 경험"
  },
  {
    name: "이준호",
    role: "Head of Design",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face",
    description: "밀라노 IED 졸업, 미니멀리즘과 기능성의 조화를 추구"
  },
  {
    name: "박지민",
    role: "Marketing Director",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop&crop=face",
    description: "브랜드 스토리텔링 전문가, 고객 경험 혁신을 리드"
  },
  {
    name: "최현우",
    role: "Production Manager",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=face",
    description: "지속 가능한 생산 시스템 구축, 품질 관리 총괄"
  }
]

export function TeamSection() {
  return (
    <section id="team" className="py-20 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Our Team
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium mb-6">
            팀 소개
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            열정과 전문성을 갖춘 MAISON의 핵심 멤버들이 
            최고의 패션 경험을 만들어갑니다.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div key={index} className="group">
              {/* Image */}
              <div className="relative aspect-[4/5] mb-6 overflow-hidden bg-muted">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              
              {/* Info */}
              <div className="space-y-2">
                <h3 className="font-serif text-xl font-medium">{member.name}</h3>
                <p className="text-sm text-accent font-medium">{member.role}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {member.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
