"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowRight, CheckCircle, Globe, Network, ShoppingBag, Users, Zap, Shield, Award, TrendingUp, Star, Quote } from 'lucide-react'

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const features = [
    {
      icon: Globe,
      title: "Portal Web Platform Digital",
      description: "Platform digital tanpa tujuan komersial untuk mendukung transformasi digital bisnis Anda."
    },
    {
      icon: Network,
      title: "Layanan Internet",
      description: "Solusi internet terpercaya dengan kecepatan tinggi dan jaringan stabil."
    },
    {
      icon: ShoppingBag,
      title: "Perdagangan Umum",
      description: "Layanan perdagangan komprehensif untuk berbagai kebutuhan bisnis."
    }
  ]

  const benefits = [
    "Tim profesional berpengalaman",
    "Solusi digital terkini",
    "Harga kompetitif",
    "Layanan pelanggan 24/7",
    "Garansi kepuasan",
    "Teknologi terdepan"
  ]

  const stats = [
    { label: "Tahun Pengalaman", value: "10+" },
    { label: "Proyek Selesai", value: "500+" },
    { label: "Klien Puas", value: "1000+" },
    { label: "Tim Profesional", value: "50+" }
  ]

  const testimonials = [
    {
      name: "Budi Santoso",
      position: "CEO Tech Company",
      content: "PT DIGITALK CREATIVE telah membantu perusahaan kami dalam transformasi digital. Hasilnya sangat memuaskan!",
      rating: 5
    },
    {
      name: "Siti Nurhaliza",
      position: "Director E-Commerce",
      content: "Profesionalisme dan kualitas layanan yang diberikan sangat baik. Highly recommended!",
      rating: 5
    },
    {
      name: "Ahmad Wijaya",
      position: "Startup Founder",
      content: "Tim yang sangat kompeten dan responsif. Mereka memahami kebutuhan bisnis kami dengan sempurna.",
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-pattern">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-blue-800/80 to-blue-900/90"></div>
        
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className={`absolute top-20 left-10 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl animate-pulse ${isVisible ? 'animate-fadeInLeft' : 'opacity-0'}`}></div>
          <div className={`absolute bottom-20 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-pulse ${isVisible ? 'animate-fadeInRight' : 'opacity-0'}`}></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className={`mb-6 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
              <span className="inline-block px-4 py-2 bg-yellow-400 text-blue-900 rounded-full text-sm font-semibold mb-4">
                Portal Web Platform Digital Profesional
              </span>
            </div>
            
            <h1 className={`text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
              Transformasi Digital
              <span className="block text-yellow-400">Untuk Masa Depan</span>
            </h1>
            
            <p className={`text-xl md:text-2xl text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
              PT DIGITALK CREATIVE adalah mitra terpercaya Anda dalam solusi platform digital, layanan internet, dan perdagangan umum yang inovatif.
            </p>
            
            <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
              <Button size="lg" className="bg-gradient-gold hover:from-yellow-500 hover:to-yellow-600 text-white px-8 py-4 text-lg font-semibold shadow-lg" asChild>
                <Link href="/contact">
                  Hubungi Kami
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 text-lg font-semibold" asChild>
                <Link href="/about">
                  Pelajari Lebih Lanjut
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Layanan <span className="text-gradient">Unggulan</span> Kami
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Solusi komprehensif untuk mendukung kesuksesan bisnis Anda di era digital
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="card-hover group">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Mengapa Memilih <span className="text-gradient">PT DIGITALK CREATIVE</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Kami adalah mitra terpercaya yang berkomitmen untuk memberikan solusi digital terbaik dengan standar kualitas tertinggi.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-yellow-500 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Button size="lg" className="bg-gradient-gold hover:from-yellow-500 hover:to-yellow-600 text-white px-6 py-3" asChild>
                  <Link href="/contact">
                    Konsultasi Gratis Sekarang
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center p-6 card-hover">
                  <CardContent className="p-0">
                    <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                    <div className="text-gray-600 text-sm">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Jadikan Ide Anda Menjadi Kenyataan
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Mari diskusikan kebutuhan digital Anda dan dapatkan solusi terbaik dari tim profesional kami.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-gold hover:from-yellow-500 hover:to-yellow-600 text-white px-8 py-4 text-lg font-semibold" asChild>
              <Link href="/contact">
                Ajukan Penawaran Proyek
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 text-lg font-semibold" asChild>
              <Link href="/portfolio">
                Lihat Portfolio Kami
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Apa Kata <span className="text-gradient">Klien Kami</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Kepuasan klien adalah prioritas utama kami
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="card-hover">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-8 w-8 text-blue-200 mb-4" />
                  <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-gray-600 text-sm">{testimonial.position}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}