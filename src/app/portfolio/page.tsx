"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ExternalLink, Calendar, Users, TrendingUp, Award, Globe, Smartphone, Database, Cloud, Code, BarChart, ShoppingCart, Shield, Zap, ArrowRight, Search, Filter } from 'lucide-react'

export default function PortfolioPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const categories = [
    { id: 'all', name: 'Semua Proyek', count: 12 },
    { id: 'web-platform', name: 'Web Platform', count: 4 },
    { id: 'mobile-app', name: 'Mobile App', count: 3 },
    { id: 'infrastructure', name: 'Infrastructure', count: 2 },
    { id: 'e-commerce', name: 'E-Commerce', count: 3 }
  ]

  const projects = [
    {
      id: 1,
      category: 'web-platform',
      title: 'Portal Pendidikan Digital',
      description: 'Platform pembelajaran online terintegrasi dengan sistem manajemen sekolah yang komprehensif.',
      image: '/api/placeholder/600/400',
      client: 'Yayasan Pendidikan Maju',
      date: '2024',
      duration: '6 bulan',
      team: '8 orang',
      technologies: ['React', 'Node.js', 'MongoDB', 'AWS'],
      features: ['Online Learning', 'Assessment System', 'Progress Tracking', 'Video Conference'],
      challenges: 'Integrasi sistem legacy dengan teknologi modern',
      results: 'Meningkatkan engagement siswa 85%',
      status: 'completed',
      badge: 'Featured'
    },
    {
      id: 2,
      category: 'e-commerce',
      title: 'Marketplace UMKM',
      description: 'Platform e-commerce untuk mendukung UMKM lokal dengan fitur pembayaran terintegrasi.',
      image: '/api/placeholder/600/400',
      client: 'Kementerian Koperasi',
      date: '2023',
      duration: '8 bulan',
      team: '12 orang',
      technologies: ['Next.js', 'PostgreSQL', 'Redis', 'Docker'],
      features: ['Multi-vendor', 'Payment Gateway', 'Logistics Integration', 'Analytics Dashboard'],
      challenges: 'Menghandle 10,000+ transaksi per hari',
      results: 'Meningkatkan penjualan UMKM 200%',
      status: 'completed',
      badge: 'Success Story'
    },
    {
      id: 3,
      category: 'mobile-app',
      title: 'Banking Mobile App',
      description: 'Aplikasi mobile banking dengan fitur transfer, pembayaran, dan investasi terintegrasi.',
      image: '/api/placeholder/600/400',
      client: 'Bank Digital Nusantara',
      date: '2023',
      duration: '10 bulan',
      team: '15 orang',
      technologies: ['React Native', 'Java', 'Microservices', 'Kubernetes'],
      features: ['Secure Login', 'Fund Transfer', 'Bill Payment', 'Investment'],
      challenges: 'Keamanan data transaksi financial',
      results: '500,000+ active users',
      status: 'completed',
      badge: 'Award Winning'
    },
    {
      id: 4,
      category: 'infrastructure',
      title: 'Cloud Infrastructure Migration',
      description: 'Migrasi infrastruktur on-premise ke cloud untuk meningkatkan skalabilitas dan efisiensi.',
      image: '/api/placeholder/600/400',
      client: 'PT Teknologi Maju',
      date: '2024',
      duration: '4 bulan',
      team: '6 orang',
      technologies: ['AWS', 'Terraform', 'Jenkins', 'Monitoring'],
      features: ['Auto-scaling', 'Load Balancing', 'Backup System', 'Disaster Recovery'],
      challenges: 'Zero downtime migration',
      results: 'Menghemat biaya operational 40%',
      status: 'completed',
      badge: 'Innovation'
    },
    {
      id: 5,
      category: 'web-platform',
      title: 'Healthcare Management System',
      description: 'Sistem manajemen rumah sakit terintegrasi dengan Electronic Health Record (EHR).',
      image: '/api/placeholder/600/400',
      client: 'Rumah Sakit Sehat',
      date: '2023',
      duration: '12 bulan',
      team: '10 orang',
      technologies: ['Vue.js', 'Python', 'PostgreSQL', 'Docker'],
      features: ['Patient Management', 'Appointment System', 'Medical Records', 'Billing'],
      challenges: 'Compliance dengan regulasi kesehatan',
      results: 'Meningkatkan efisiensi operational 60%',
      status: 'completed',
      badge: 'Healthcare'
    },
    {
      id: 6,
      category: 'mobile-app',
      title: 'Food Delivery App',
      description: 'Aplikasi pesan antar makanan dengan fitur real-time tracking dan payment integration.',
      image: '/api/placeholder/600/400',
      client: 'QuickFood Indonesia',
      date: '2022',
      duration: '6 bulan',
      team: '8 orang',
      technologies: ['Flutter', 'Node.js', 'MongoDB', 'Google Maps API'],
      features: ['Real-time Tracking', 'Payment Gateway', 'Rating System', 'Promo Management'],
      challenges: 'Real-time coordination driver-customer',
      results: '100,000+ downloads',
      status: 'completed',
      badge: 'Popular'
    },
    {
      id: 7,
      category: 'e-commerce',
      title: 'B2B Procurement Platform',
      description: 'Platform procurement B2B untuk mengelola pembelian barang dan jasa perusahaan.',
      image: '/api/placeholder/600/400',
      client: 'PT Industri Nasional',
      date: '2023',
      duration: '9 bulan',
      team: '11 orang',
      technologies: ['Angular', 'Spring Boot', 'Oracle', 'Kafka'],
      features: ['Supplier Management', 'Purchase Order', 'Invoice Processing', 'Analytics'],
      challenges: 'Integrasi dengan ERP system existing',
      results: 'Menghemat biaya procurement 25%',
      status: 'completed',
      badge: 'Enterprise'
    },
    {
      id: 8,
      category: 'infrastructure',
      title: 'Network Security Implementation',
      description: 'Implementasi keamanan jaringan komprehensif untuk melindungi infrastruktur IT.',
      image: '/api/placeholder/600/400',
      client: 'Bank Syariah Indonesia',
      date: '2024',
      duration: '3 bulan',
      team: '5 orang',
      technologies: ['Firewall', 'IDS/IPS', 'SIEM', 'VPN'],
      features: ['Threat Detection', 'Access Control', 'Security Monitoring', 'Compliance Reporting'],
      challenges: 'Balance security dengan usability',
      results: 'Zero security incidents',
      status: 'completed',
      badge: 'Security'
    },
    {
      id: 9,
      category: 'web-platform',
      title: 'HR Management System',
      description: 'Sistem manajemen HR terintegrasi dengan payroll, recruitment, dan performance management.',
      image: '/api/placeholder/600/400',
      client: 'PT Sumber Daya Manusia',
      date: '2022',
      duration: '7 bulan',
      team: '7 orang',
      technologies: ['React', 'Express.js', 'MySQL', 'Redis'],
      features: ['Employee Database', 'Payroll System', 'Performance Review', 'Leave Management'],
      challenges: 'Complex payroll calculations',
      results: 'Meningkatkan efisiensi HR 70%',
      status: 'completed',
      badge: 'HR Tech'
    },
    {
      id: 10,
      category: 'mobile-app',
      title: 'Fitness Tracking App',
      description: 'Aplikasi fitness dengan workout tracking, nutrition planning, dan social features.',
      image: '/api/placeholder/600/400',
      client: 'FitLife Indonesia',
      date: '2023',
      duration: '5 bulan',
      team: '6 orang',
      technologies: ['React Native', 'GraphQL', 'PostgreSQL', 'AWS'],
      features: ['Workout Plans', 'Nutrition Tracking', 'Social Community', 'Progress Analytics'],
      challenges: 'Battery optimization untuk tracking',
      results: '50,000+ active users',
      status: 'completed',
      badge: 'Lifestyle'
    },
    {
      id: 11,
      category: 'e-commerce',
      title: 'Travel Booking Platform',
      description: 'Platform booking travel dengan flight, hotel, dan package terintegrasi.',
      image: '/api/placeholder/600/400',
      client: 'Wanderlust Travel',
      date: '2024',
      duration: '8 bulan',
      team: '9 orang',
      technologies: ['Next.js', 'Python', 'PostgreSQL', 'RabbitMQ'],
      features: ['Flight Search', 'Hotel Booking', 'Package Deals', 'Payment Gateway'],
      challenges: 'Real-time price updates dari multiple suppliers',
      results: 'Processing 1M+ searches per month',
      status: 'completed',
      badge: 'Travel'
    },
    {
      id: 12,
      category: 'web-platform',
      title: 'IoT Dashboard Platform',
      description: 'Dashboard untuk monitoring dan managing IoT devices di smart building.',
      image: '/api/placeholder/600/400',
      client: 'Smart Building Tech',
      date: '2024',
      duration: '6 bulan',
      team: '8 orang',
      technologies: ['Vue.js', 'Node.js', 'InfluxDB', 'MQTT'],
      features: ['Real-time Monitoring', 'Device Management', 'Analytics', 'Alert System'],
      challenges: 'Processing high-frequency IoT data',
      results: 'Managing 10,000+ IoT devices',
      status: 'completed',
      badge: 'IoT'
    }
  ]

  const filteredProjects = projects.filter(project => {
    const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.client.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const stats = [
    { label: 'Proyek Selesai', value: '500+' },
    { label: 'Klien Puas', value: '200+' },
    { label: 'Tahun Pengalaman', value: '10+' },
    { label: 'Tim Profesional', value: '50+' }
  ]

  const testimonials = [
    {
      name: 'Budi Santoso',
      position: 'CEO Tech Company',
      content: 'PT DIGITALK CREATIVE telah membantu perusahaan kami dalam transformasi digital. Hasilnya sangat memuaskan!',
      project: 'Portal Pendidikan Digital'
    },
    {
      name: 'Siti Nurhaliza',
      position: 'Director E-Commerce',
      content: 'Profesionalisme dan kualitas layanan yang diberikan sangat baik. Highly recommended!',
      project: 'Marketplace UMKM'
    },
    {
      name: 'Ahmad Wijaya',
      position: 'CTO Financial Institution',
      content: 'Tim yang sangat kompeten dan responsif. Mereka memahami kebutuhan bisnis kami dengan sempurna.',
      project: 'Banking Mobile App'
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
              Portfolio <span className="text-yellow-400">Proyek</span>
            </h1>
            <p className={`text-xl text-blue-100 leading-relaxed mb-8 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
              Koleksi proyek-proyek sukses yang telah kami kerjakan untuk klien dari berbagai industri
            </p>
            
            {/* Search Bar */}
            <div className={`max-w-2xl mx-auto mb-8 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Cari proyek berdasarkan nama, klien, atau deskripsi..."
                  className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className={`flex flex-col sm:flex-row gap-4 justify-center ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
              <Button size="lg" className="bg-gradient-gold hover:from-yellow-500 hover:to-yellow-600 text-white px-8 py-4 text-lg font-semibold" asChild>
                <Link href="/contact">
                  Diskusikan Proyek Anda
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 text-lg font-semibold" asChild>
                <Link href="/services">
                  Lihat Layanan Kami
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b sticky top-16 z-40">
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
                <Badge variant="secondary" className="ml-2 bg-blue-100 text-blue-800">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="text-gray-600">
              Menampilkan <span className="font-semibold">{filteredProjects.length}</span> proyek
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Card key={project.id} className="card-hover group overflow-hidden">
                {project.badge && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-gradient-gold hover:from-yellow-500 hover:to-yellow-600 text-white">
                      {project.badge}
                    </Badge>
                  </div>
                )}
                
                {/* Project Image Placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-2">
                      {project.category === 'web-platform' && <Globe className="h-8 w-8 text-blue-900" />}
                      {project.category === 'mobile-app' && <Smartphone className="h-8 w-8 text-blue-900" />}
                      {project.category === 'infrastructure' && <Database className="h-8 w-8 text-blue-900" />}
                      {project.category === 'e-commerce' && <ShoppingCart className="h-8 w-8 text-blue-900" />}
                    </div>
                    <p className="text-sm text-blue-900 font-medium">{project.title}</p>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-900 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{project.description}</p>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="h-4 w-4 mr-2 text-blue-600" />
                      <span>{project.client}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="h-4 w-4 mr-2 text-blue-600" />
                      <span>{project.date} • {project.duration}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <TrendingUp className="h-4 w-4 mr-2 text-green-600" />
                      <span className="font-medium text-green-600">{project.results}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 3).map((tech, techIndex) => (
                        <Badge key={techIndex} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{project.technologies.length - 3}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-blue-900 to-blue-600 hover:from-blue-800 hover:to-blue-700 text-white group-hover:bg-gradient-gold group-hover:text-blue-900 transition-all">
                    Lihat Detail Proyek
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Apa Kata <span className="text-gradient">Klien Kami</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Kepuasan klien adalah bukti kualitas layanan kami
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="card-hover">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Award key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 italic leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  <div className="border-t pt-4">
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-gray-600 text-sm">{testimonial.position}</div>
                    <div className="text-blue-600 text-sm font-medium mt-1">Proyek: {testimonial.project}</div>
                  </div>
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
            Siap Memulai Proyek Anda?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Mari wujudkan ide Anda menjadi proyek sukses bersama tim profesional kami.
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