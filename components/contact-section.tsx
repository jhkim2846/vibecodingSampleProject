"use client"

import { useState } from "react"
import { MapPin, Phone, Mail, Clock, ArrowRight } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <section id="contact" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Contact
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium mb-6">
            문의하기
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            궁금하신 점이 있으시면 언제든 연락해 주세요.
            <br />
            빠른 시간 내에 답변 드리겠습니다.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-2xl font-medium mb-6">연락처 정보</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 mt-1 text-muted-foreground" />
                  <div>
                    <p className="font-medium">본사 주소</p>
                    <p className="text-muted-foreground">
                      서울특별시 강남구 압구정로 123<br />
                      MAISON 빌딩 5층
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Phone className="h-5 w-5 mt-1 text-muted-foreground" />
                  <div>
                    <p className="font-medium">전화번호</p>
                    <p className="text-muted-foreground">02-1234-5678</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Mail className="h-5 w-5 mt-1 text-muted-foreground" />
                  <div>
                    <p className="font-medium">이메일</p>
                    <p className="text-muted-foreground">contact@maison.co.kr</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Clock className="h-5 w-5 mt-1 text-muted-foreground" />
                  <div>
                    <p className="font-medium">영업 시간</p>
                    <p className="text-muted-foreground">
                      평일 10:00 - 20:00<br />
                      주말 11:00 - 19:00
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div className="p-8 bg-card border border-border">
              <h4 className="font-serif text-xl font-medium mb-3">뉴스레터 구독</h4>
              <p className="text-sm text-muted-foreground mb-4">
                새로운 컬렉션과 특별한 혜택을 가장 먼저 만나보세요.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="이메일 주소"
                  className="flex-1 px-4 py-2.5 bg-background border border-border text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                />
                <button className="px-4 py-2.5 bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
                  구독
                </button>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-8 lg:p-10 bg-card border border-border">
            <h3 className="font-serif text-2xl font-medium mb-6">문의 양식</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">이름</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                    placeholder="홍길동"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">연락처</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                    placeholder="010-1234-5678"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">이메일</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-border text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                  placeholder="example@email.com"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">문의 내용</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 bg-background border border-border text-sm focus:outline-none focus:ring-1 focus:ring-ring resize-none"
                  placeholder="문의하실 내용을 입력해 주세요."
                  required
                />
              </div>

              <button
                type="submit"
                className="group w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
              >
                문의 보내기
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
