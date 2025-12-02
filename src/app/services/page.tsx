"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Globe, Network, ShoppingBag, Cog, Zap, Users, ArrowRight, CheckCircle, Star, Clock, Shield, TrendingUp, BarChart, Code, Database, Cloud, Smartphone, Laptop, Server, Wrench } from 'lucide-react'

export default function ServicesPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('all')

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const categories = [
    { id: 'all', name: 'Semua Layanan' },
    { id: 'platform', name: 'Platform Digital' },
    { id: 'internet', name: 'Layanan Internet' },
    { id: 'trading', name: 'Perdagangan' },
    { id: 'infrastructure', name: 'Infrastruktur' }
  ]

  const services = [
    {
      id: 1,
      category: 'platform',
      icon: Globe,
      title: 'Portal Web Platform Digital',
      description: 'Pengembangan platform web komprehensif tanpa tujuan komersial untuk mendukung transformasi digital bisnis.',
      features: [
        'Desain responsif dan modern',
        'User interface yang intuitif',
        'Integrasi sistem yang mudah',
        'Keamanan data terjamin',
        'Performa optimal',
        'Maintenance berkala'
      ],
      price: 'Konsultasi',
      badge: 'Populer',
      rating: 4.9
    },
    {
      id: 2,
      category: 'internet',
      icon: Network,
      title: 'Layanan Internet',
      description: 'Solusi internet terpercaya dengan kecepatan tinggi dan jaringan stabil untuk kebutuhan bisnis.',
      features: [
        'Koneksi internet berkecepatan tinggi',
        'Jaringan stabil 99.9% uptime',
        'Dukungan teknis 24/7',
        'Monitoring real-time',
        'Backup connection',
        'Skalabilitas fleksibel'
      ],
      price: 'Mulai dari Rp 500K/bulan',
      badge: 'Terlaris',
      rating: 4.8
    },
    {
      id: 3,
      category: 'trading',
      icon: ShoppingBag,
      title: 'Penjualan & Pembelian Produk',
      description: 'Layanan perdagangan umum yang menyediakan berbagai produk dengan kualitas terbaik.',
      features: [
        'Produk berkualitas tinggi',
        'Harga kompetitif',
        'Pengiriman cepat',
        'Garansi produk',
        'Customer service',
        'Tracking pesanan real-time'
      ],
      price: 'Variatif',
      badge: 'Best Value',
      rating: 4.7
    },
    {
      id: 4,
      category: 'platform',
      icon: Code,
      title: 'Jasa Pengembangan Web',
      description: 'Layanan pengembangan website custom sesuai kebutuhan bisnis Anda dengan teknologi terkini.',
      features: [
        'Website custom design',
        'SEO friendly',
        'Mobile responsive',
        'CMS integration',
        'E-commerce functionality',
        'Analytics integration'
      ],
      price: 'Mulai dari Rp 10 Juta',
      badge: 'Premium',
      rating: 4.9
    },
    {
      id: 5,
      category: 'infrastructure',
      icon: Server,
      title: 'Perencanaan Infrastruktur',
      description: 'Perencanaan dan implementasi infrastruktur IT yang optimal untuk mendukung operasional bisnis.',
      features: [
        'Network design & planning',
        'Server setup & configuration',
        'Cloud infrastructure',
        'Security implementation',
        'Disaster recovery',
        'Performance optimization'
      ],
      price: 'Konsultasi',
      badge: 'Enterprise',
      rating: 4.8
    },
    {
      id: 6,
      category: 'platform',
      icon: Database,
      title: 'Database Management',
      description: 'Layanan manajemen database untuk menyimpan dan mengelola data bisnis secara aman dan efisien.',
      features: [
        'Database design & optimization',
        'Data migration',
        'Backup & recovery',
        'Security implementation',
        'Performance tuning',
        '24/7 monitoring'
      ],
      price: 'Mulai dari Rp 2 Juta/bulan',
      badge: 'Professional',
      rating: 4.7
    }
  ]

  const filteredServices = selectedCategory === 'all' 
    ? services 
    : services.filter(service => service.category === selectedCategory)

  const processSteps = [
    {
      step: 1,
      title: 'Konsultasi',
      description: 'Diskusikan kebutuhan dan tujuan bisnis Anda dengan tim ahli kami.',
      icon: Users
    },
    {
      step: 2,
      title: 'Perencanaan',
      description: 'Kami buatkan solusi yang disesuaikan dengan kebutuhan spesifik Anda.',
      icon: Wrench
    },
    {
      step: 3,
      title: 'Implementasi',
      description: 'Tim profesional kami mengimplementasikan solusi dengan standar tertinggi.',
      icon: Cog
    },
    {
      step: 4,
      title: 'Dukungan',
      description: 'Kami menyediakan dukungan berkelanjutan untuk kesuksesan Anda.',
      icon: Shield
    }
  ]

  const benefits = [
    {
      icon: TrendingUp,
      title: 'Meningkatkan Efisiensi',
      description: 'Solusi kami dirancang untuk meningkatkan produktivitas dan efisiensi operasional.'
    },
    {
      icon: Shield,
      title: 'Keamanan Terjamin',
      description: 'Keamanan data dan sistem adalah prioritas utama dalam setiap layanan kami.'
    },
    {
      icon: Zap,
      title: 'Performa Optimal',
      description: 'Teknologi terkini dan infrastruktur modern untuk performa terbaik.'
    },
    {
      icon: Clock,
      title: 'Dukungan 24/7',
      description: 'Tim support kami siap membantu kapan saja Anda membutuhkan bantuan.'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-6 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
              Layanan <span className="text-yellow-400">Unggulan</span>
            </h1>
            <p className={`text-xl text-blue-100 leading-relaxed mb-8 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
              Solusi digital komprehensif untuk mendukung transformasi dan kesuksesan bisnis Anda
            </p>
            <div className={`flex flex-col sm:flex-row gap-4 justify-center ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
              <Button size="lg" className="bg-gradient-gold hover:from-yellow-500 hover:to-yellow-600 text-white px-8 py-4 text-lg font-semibold" asChild>
                <Link href="/contact">
                  Konsultasi Gratis
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 text-lg font-semibold" asChild>
                <Link href="/portfolio">
                  Lihat Portfolio
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-gray-50 sticky top-16 z-40 border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                className={`px-6 py-2 ${
                  selectedCategory === category.id
                    ? "bg-gradient-to-r from-blue-900 to-blue-600 text-white"
                    : "hover:bg-blue-50"
                }`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => (
              <Card key={service.id} className="card-hover group relative overflow-hidden">
                {service.badge && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-gradient-gold hover:from-yellow-500 hover:to-yellow-600 text-white">
                      {service.badge}
                    </Badge>
                  </div>
                )}
                <CardHeader className="pb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-900 transition-colors">
                    {service.title}
                  </CardTitle>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-4 w-4 ${i < Math.floor(service.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">({service.rating})</span>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-3 mb-6">
                    {service.features.slice(0, 3).map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                    {service.features.length > 3 && (
                      <span className="text-sm text-blue-600 font-medium">
                        +{service.features.length - 3} fitur lainnya
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <span className="text-sm text-gray-500">Mulai dari</span>
                      <div className="text-lg font-bold text-blue-900">{service.price}</div>
                    </div>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-blue-900 to-blue-600 hover:from-blue-800 hover:to-blue-700 text-white group-hover:bg-gradient-gold group-hover:text-blue-900 transition-all">
                    Pelajari Lebih Lanjut
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Proses <span className="text-gradient">Kerja Kami</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Langkah-langkah sistematis untuk memberikan solusi terbaik bagi bisnis Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-900 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <step.icon className="h-10 w-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 text-blue-900 rounded-full flex items-center justify-center font-bold text-sm">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Mengapa Memilih <span className="text-gradient">Layanan Kami</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Keunggulan yang membuat kami menjadi pilihan terbaik untuk kebutuhan digital Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="card-hover text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <benefit.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Siap Meningkatkan Bisnis Anda?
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
              <Link href="/about">
                Pelajari Lebih Lanjut
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}