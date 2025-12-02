import Link from 'next/link'
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, Clock } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center">
                <span className="text-blue-900 font-bold text-xl">DC</span>
              </div>
              <div>
                <span className="text-xl font-bold">PT DIGITALK</span>
                <span className="text-xl font-bold text-yellow-400"> CREATIVE</span>
              </div>
            </div>
            <p className="text-blue-100 text-sm leading-relaxed">
              Perusahaan profesional yang bergerak di bidang portal web platform digital, layanan internet, dan perdagangan umum.
            </p>
            <div className="flex space-x-3">
              <Link href="#" className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors">
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link href="#" className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-yellow-400">Link Cepat</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-blue-100 hover:text-yellow-400 transition-colors text-sm">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-blue-100 hover:text-yellow-400 transition-colors text-sm">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-blue-100 hover:text-yellow-400 transition-colors text-sm">
                  Layanan
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-blue-100 hover:text-yellow-400 transition-colors text-sm">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-blue-100 hover:text-yellow-400 transition-colors text-sm">
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-yellow-400">Layanan Kami</h3>
            <ul className="space-y-2">
              <li className="text-blue-100 text-sm">Portal Web Platform Digital</li>
              <li className="text-blue-100 text-sm">Layanan Internet</li>
              <li className="text-blue-100 text-sm">Penjualan & Pembelian Produk</li>
              <li className="text-blue-100 text-sm">Jasa Konsultasi</li>
              <li className="text-blue-100 text-sm">Perencanaan Infrastruktur</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-yellow-400">Kontak Kami</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                <div className="text-blue-100 text-sm">
                  <p>Gedung EduCenter Lt.2A Unit VO-24088</p>
                  <p>Jl. Sekolah Foresta.8 BSD</p>
                  <p>Lengkong Kulon, Pagedangan</p>
                  <p>Tangerang Regency, Banten 15331</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-yellow-400 flex-shrink-0" />
                <span className="text-blue-100 text-sm">+6282233059433</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-yellow-400 flex-shrink-0" />
                <span className="text-blue-100 text-sm">info@digitalkcreative.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-yellow-400 flex-shrink-0" />
                <div className="text-blue-100 text-sm">
                  <p>Senin - Jumat: 09:00 - 18:00</p>
                  <p>Sabtu: 09:00 - 15:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-blue-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-blue-100 text-sm">
              © {currentYear} PT DIGITALK CREATIVE. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy" className="text-blue-100 hover:text-yellow-400 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-blue-100 hover:text-yellow-400 transition-colors">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}