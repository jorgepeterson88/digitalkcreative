"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, Users, Calendar, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react'

export default function ContactPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    budget: '',
    timeline: '',
    message: '',
    agreeToTerms: false
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Alamat',
      details: [
        'Gedung EduCenter Lt.2A Unit VO-24088',
        'Jl. Sekolah Foresta.8 BSD',
        'Lengkong Kulon, Pagedangan',
        'Tangerang Regency, Banten 15331'
      ]
    },
    {
      icon: Phone,
      title: 'Telepon',
      details: ['+6282233059433']
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@digitalkcreative.com', 'support@digitalkcreative.com']
    },
    {
      icon: Clock,
      title: 'Jam Operasional',
      details: [
        'Senin - Jumat: 09:00 - 18:00',
        'Sabtu: 09:00 - 15:00',
        'Minggu: Tutup'
      ]
    }
  ]

  const services = [
    'Portal Web Platform Digital',
    'Layanan Internet',
    'Penjualan & Pembelian Produk',
    'Jasa Pengembangan Web',
    'Perencanaan Infrastruktur',
    'Database Management',
    'Lainnya'
  ]

  const budgets = [
    'Dibawah Rp 50 Juta',
    'Rp 50 Juta - Rp 100 Juta',
    'Rp 100 Juta - Rp 500 Juta',
    'Rp 500 Juta - Rp 1 Miliar',
    'Diatas Rp 1 Miliar',
    'Diskusikan'
  ]

  const timelines = [
    'Segera (1 bulan)',
    '2-3 bulan',
    '3-6 bulan',
    '6-12 bulan',
    'Lebih dari 1 tahun',
    'Flexible'
  ]

  const faqs = [
    {
      question: 'Berapa lama waktu yang dibutuhkan untuk memulai proyek?',
      answer: 'Waktu yang dibutuhkan bervariasi tergantung kompleksitas proyek. Untuk proyek sederhana bisa dimulai dalam 1-2 minggu, sedangkan proyek kompleks membutuhkan 2-4 minggu untuk perencanaan.'
    },
    {
      question: 'Apakah ada biaya konsultasi?',
      answer: 'Kami menyediakan konsultasi gratis untuk diskusi awal tentang kebutuhan proyek Anda. Biaya akan dikenakan hanya untuk analisis mendalam dan perencanaan detail.'
    },
    {
      question: 'Bagaimana sistem pembayaran yang ditawarkan?',
      answer: 'Kami menawarkan sistem pembayaran yang fleksibel dengan termin pembayaran bertahap sesuai milestone proyek. Detail pembayaran akan disesuaikan dengan kesepakatan bersama.'
    },
    {
      question: 'Apakah tersedia garansi untuk layanan yang diberikan?',
      answer: 'Ya, kami memberikan garansi untuk semua layanan yang kami berikan. Masa garansi bervariasi tergantung jenis layanan, mulai dari 3 bulan hingga 1 tahun.'
    }
  ]

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          service: '',
          budget: '',
          timeline: '',
          message: '',
          agreeToTerms: false
        })
      } else {
        setSubmitStatus('error')
        console.error('Form submission error:', data.error)
      }
    } catch (error) {
      console.error('Network error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitStatus('idle'), 5000)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-6 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
              Hubungi <span className="text-yellow-400">Kami</span>
            </h1>
            <p className={`text-xl text-blue-100 leading-relaxed mb-8 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
              Mari diskusikan kebutuhan digital Anda dan dapatkan solusi terbaik dari tim profesional kami
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <Card key={index} className="card-hover text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <info.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{info.title}</h3>
                  <div className="space-y-2">
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-gray-600 text-sm">{detail}</p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-gray-900">
                    Kirim Pesan kepada Kami
                  </CardTitle>
                  <p className="text-gray-600">
                    Isi formulir di bawah ini dan tim kami akan segera menghubungi Anda
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Nama Lengkap *</Label>
                        <Input
                          id="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="phone">Telepon *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          placeholder="+628123456789"
                        />
                      </div>
                      <div>
                        <Label htmlFor="company">Perusahaan</Label>
                        <Input
                          id="company"
                          type="text"
                          value={formData.company}
                          onChange={(e) => handleInputChange('company', e.target.value)}
                          placeholder="PT Example"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="service">Layanan yang Dibutuhkan *</Label>
                      <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih layanan" />
                        </SelectTrigger>
                        <SelectContent>
                          {services.map((service) => (
                            <SelectItem key={service} value={service}>
                              {service}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="budget">Estimasi Budget</Label>
                        <Select value={formData.budget} onValueChange={(value) => handleInputChange('budget', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih budget" />
                          </SelectTrigger>
                          <SelectContent>
                            {budgets.map((budget) => (
                              <SelectItem key={budget} value={budget}>
                                {budget}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="timeline">Timeline Proyek</Label>
                        <Select value={formData.timeline} onValueChange={(value) => handleInputChange('timeline', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih timeline" />
                          </SelectTrigger>
                          <SelectContent>
                            {timelines.map((timeline) => (
                              <SelectItem key={timeline} value={timeline}>
                                {timeline}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="message">Pesan *</Label>
                      <Textarea
                        id="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        placeholder="Jelaskan kebutuhan proyek Anda secara detail..."
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="agreeToTerms"
                        checked={formData.agreeToTerms}
                        onCheckedChange={(checked) => handleInputChange('agreeToTerms', checked as boolean)}
                      />
                      <Label htmlFor="agreeToTerms" className="text-sm text-gray-600">
                        Saya setuju dengan <Link href="/terms" className="text-blue-600 hover:underline">Syarat & Ketentuan</Link> dan <Link href="/privacy" className="text-blue-600 hover:underline">Kebijakan Privasi</Link>
                      </Label>
                    </div>

                    {submitStatus === 'success' && (
                      <div className="flex items-center space-x-2 text-green-600 bg-green-50 p-4 rounded-lg">
                        <CheckCircle className="h-5 w-5" />
                        <span>Pesan Anda telah berhasil dikirim. Kami akan segera menghubungi Anda!</span>
                      </div>
                    )}

                    {submitStatus === 'error' && (
                      <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-4 rounded-lg">
                        <AlertCircle className="h-5 w-5" />
                        <span>Terjadi kesalahan. Silakan coba lagi atau hubungi kami langsung.</span>
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={isSubmitting || !formData.agreeToTerms}
                      className="w-full bg-gradient-to-r from-blue-900 to-blue-600 hover:from-blue-800 hover:to-blue-700 text-white"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Mengirim...
                        </>
                      ) : (
                        <>
                          Kirim Pesan
                          <Send className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Map & Quick Contact */}
            <div className="space-y-8">
              {/* Map */}
              <Card className="shadow-lg overflow-hidden">
                <CardContent className="p-0">
                  <div className="h-96 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="h-16 w-16 text-blue-900 mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-blue-900 mb-2">Lokasi Kami</h3>
                      <p className="text-blue-800 mb-4">
                        Gedung EduCenter Lt.2A Unit VO-24088<br />
                        Jl. Sekolah Foresta.8 BSD<br />
                        Tangerang Regency, Banten 15331
                      </p>
                      <Button variant="outline" className="border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white">
                        <MapPin className="h-4 w-4 mr-2" />
                        Buka di Google Maps
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Contact */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900">
                    Butuh Bantuan Segera?
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-semibold">Hotline</p>
                      <p className="text-blue-600">+6282233059433</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-semibold">Email Support</p>
                      <p className="text-blue-600">support@digitalkcreative.com</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MessageSquare className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-semibold">Live Chat</p>
                      <Button variant="link" className="p-0 h-auto text-blue-600">
                        Mulai Chat Sekarang
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Business Hours */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900">
                    Jam Operasional
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span>Senin - Jumat</span>
                    <span className="font-semibold">09:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sabtu</span>
                    <span className="font-semibold">09:00 - 15:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Minggu</span>
                    <span className="font-semibold text-red-600">Tutup</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Pertanyaan yang <span className="text-gradient">Sering Diajukan</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Temukan jawaban untuk pertanyaan umum tentang layanan kami
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <Card key={index} className="card-hover">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-start">
                    <MessageSquare className="h-5 w-5 text-blue-600 mr-2 mt-1 flex-shrink-0" />
                    {faq.question}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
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
              <Link href="/portfolio">
                Lihat Portfolio Kami
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 text-lg font-semibold" asChild>
              <Link href="/services">
                Pelajari Layanan Kami
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}