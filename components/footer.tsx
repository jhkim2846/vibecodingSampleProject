import Link from "next/link"
import { Instagram, Facebook, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 lg:py-20 grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="font-serif text-3xl font-semibold tracking-wider">
              SIHWAN
            </Link>
            <p className="mt-4 text-sm text-primary-foreground/70 leading-relaxed">
              시간을 초월한 우아함,
              <br />
              당신만의 스타일을 완성하세요.
            </p>
            {/* Social Links */}
            <div className="mt-6 flex items-center gap-4">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 border border-primary-foreground/20 hover:bg-primary-foreground/10 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 border border-primary-foreground/20 hover:bg-primary-foreground/10 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 border border-primary-foreground/20 hover:bg-primary-foreground/10 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-medium mb-4">Quick Links</h4>
            <nav className="space-y-3">
              <Link href="#about" className="block text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                브랜드 소개
              </Link>
              <Link href="#values" className="block text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                핵심 가치
              </Link>
            </nav>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-medium mb-4">고객 서비스</h4>
            <nav className="space-y-3">
              <Link href="#" className="block text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                배송 안내
              </Link>
              <Link href="#" className="block text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                교환/반품
              </Link>
              <Link href="#" className="block text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                자주 묻는 질문
              </Link>
              <Link href="#" className="block text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                사이즈 가이드
              </Link>
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/50">
            © 2026 SIHWAN. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-primary-foreground/50">
            <Link href="#" className="hover:text-primary-foreground transition-colors">
              이용약관
            </Link>
            <Link href="#" className="hover:text-primary-foreground transition-colors">
              개인정보처리방침
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
