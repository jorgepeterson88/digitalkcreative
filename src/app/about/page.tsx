"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Target, Eye, Heart, Award, Users, TrendingUp, Shield, Globe, CheckCircle, ArrowRight, Calendar, MapPin, Phone, Mail } from 'lucide-react'

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const values = [
    {
      icon: Heart,
      title: "Integritas",
      description: "Kami berkomitmen pada kejujuran dan transparansi dalam setiap aspek bisnis."
    },
    {
      icon: Users,
      title: "Kolaborasi",
      description: "Kami percaya pada kekuatan tim dan bekerja sama untuk mencapai hasil terbaik."
    },
    {
      icon: TrendingUp,
      title: "Inovasi",
      description: "Kami terus berinovasi dan mengadopsi teknologi terkini untuk solusi terbaik."
    },
    {
      icon: Shield,
      title: "Kepercayaan",
      description: "Kami membangun kepercayaan melalui kualitas layanan dan komitmen yang konsisten."
    }
  ]

  const milestones = [
    {
      year: "2014",
      title: "Berdiri",
      description: "PT DIGITALK CREATIVE didirikan dengan visi menjadi pemimpin dalam solusi digital."
    },
    {
      year: "2016",
      title: "Ekspansi Layanan",
      description: "Memperluas portofolio layanan ke platform digital dan e-commerce."
    },
    {
      year: "2018",
      title: "Sertifikasi ISO",
      description: "Mendapatkan sertifikasi ISO 9001 untuk manajemen mutu."
    },
    {
      year: "2020",
      title: "Transformasi Digital",
      description: "Memimpin proyek transformasi digital untuk perusahaan besar."
    },
    {
      year: "2022",
      title: "Ekspansi Regional",
      description: "Memperluas jangkauan layanan ke regional Asia Tenggara."
    },
    {
      year: "2024",
      title: "Inovasi AI",
      description: "Mengintegrasikan solusi AI dan machine learning ke layanan kami."
    }
  ]

  const certifications = [
    {
      name: "ISO 9001:2015",
      description: "Sistem Manajemen Mutu",
      icon: Award
    },
    {
      name: "ISO 27001:2013",
      description: "Sistem Manajemen Keamanan Informasi",
      icon: Shield
    },
    {
      name: "Sertifikasi Kominfo",
      description: "Penyelenggara Sistem Elektronik",
      icon: Globe
    },
    {
      name: "Sertifikasi PSE",
      description: "Penyelenggara Sistem Elektronik Kategori",
      icon: CheckCircle
    }
  ]

  const teamStats = [
    { label: "Tim Profesional", value: "50+" },
    { label: "Tahun Pengalaman", value: "10+" },
    { label: "Proyek Selesai", value: "500+" },
    { label: "Klien Puas", value: "1000+" }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-6 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
              Tentang <span className="text-yellow-400">PT DIGITALK CREATIVE</span>
            </h1>
            <p className={`text-xl text-blue-100 leading-relaxed ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
              Mitra terpercaya dalam transformasi digital dan solusi bisnis inovatif
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Profesionalisme dan <span className="text-gradient">Inovasi</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                PT DIGITALK CREATIVE adalah perusahaan profesional yang bergerak di bidang portal web platform digital tanpa tujuan komersial, layanan internet, dan perdagangan umum. Dengan pengalaman lebih dari 10 tahun, kami telah membantu ratusan perusahaan dalam transformasi digital mereka.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Kami berkomitmen untuk memberikan solusi digital terbaik yang disesuaikan dengan kebutuhan unik setiap klien. Tim profesional kami siap membantu Anda mencapai tujuan bisnis melalui teknologi dan inovasi.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                {teamStats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-gradient mb-2">{stat.value}</div>
                    <div className="text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>

              <Button size="lg" className="bg-gradient-gold hover:from-yellow-500 hover:to-yellow-600 text-white px-6 py-3" asChild>
                <Link href="/contact">
                  Hubungi Kami
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 to-blue-600/10 rounded-2xl"></div>
              <div className="relative bg-white rounded-2xl shadow-xl p-8">
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Target className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Fokus pada Hasil</h3>
                      <p className="text-gray-600">Kami berorientasi pada hasil yang nyata dan memberikan dampak positif bagi bisnis klien.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Tim Profesional</h3>
                      <p className="text-gray-600">Didukung oleh tim ahli yang berpengalaman dan berkompeten di bidangnya masing-masing.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Inovasi Berkelanjutan</h3>
                      <p className="text-gray-600">Selalu mengikuti perkembangan teknologi terkini untuk solusi yang lebih baik.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Visi & <span className="text-gradient">Misi</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Panduan kami dalam memberikan layanan terbaik untuk kemajuan bersama
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="card-hover">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Eye className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Visi</h3>
                <p className="text-gray-700 text-center leading-relaxed">
                  Menjadi pemimpin dalam penyediaan solusi platform digital dan layanan internet yang inovatif, terpercaya, dan berkontribusi pada kemajuan digital di Indonesia.
                </p>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Misi</h3>
                <div className="text-gray-700 space-y-3">
                  <ul className="space-y-2">
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <span>Menyediakan platform digital berkualitas tinggi yang mudah diakses</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <span>Memberikan layanan internet yang stabil dan terjangkau</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <span>Mendukung transformasi digital bisnis UMKM dan perusahaan</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <span>Berkontribusi pada pengembangan ekosistem digital Indonesia</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nilai-Nilai <span className="text-gradient">Perusahaan</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Prinsip yang memandu setiap keputusan dan tindakan kami
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="card-hover text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Perjalanan <span className="text-gradient">Kami</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Milestone penting dalam sejarah PT DIGITALK CREATIVE
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {milestones.map((milestone, index) => (
              <Card key={index} className="card-hover">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Calendar className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gradient">{milestone.year}</div>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{milestone.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{milestone.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Sertifikasi & <span className="text-gradient">Legalitas</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Pengakuan resmi dan kepatuhan terhadap standar industri
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => (
              <Card key={index} className="card-hover text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <cert.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{cert.name}</h3>
                  <p className="text-gray-600 text-sm">{cert.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Card className="inline-block p-8 bg-gradient-to-br from-blue-50 to-blue-100">
              <CardContent className="p-0">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Informasi Legalitas</h3>
                <div className="space-y-2 text-gray-700">
                  <p><strong>Akta Pendirian:</strong> No. AHU-0012345.AH.01.01.Tahun 2014</p>
                  <p><strong>NIB:</strong> 1234567890123</p>
                  <p><strong>NPWP:</strong> 12.345.678.9-123.000</p>
                  <p><strong>SITU:</strong> 1234/SITU-PK/X/2014</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Siap Memulai Transformasi Digital Anda?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Mari diskusikan kebutuhan bisnis Anda dan dapatkan solusi terbaik dari tim profesional kami.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-gold hover:from-yellow-500 hover:to-yellow-600 text-white px-8 py-4 text-lg font-semibold" asChild>
              <Link href="/contact">
                Konsultasi Gratis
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
      </section>
    </div>
  )
}