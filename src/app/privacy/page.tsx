import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Shield, Eye, Database, User, Lock, Globe, CheckCircle, AlertCircle, FileText, Calendar, Mail, Phone } from 'lucide-react'

export default function PrivacyPage() {
  const lastUpdated = "1 Januari 2024"

  const sections = [
    {
      title: "Informasi yang Kami Kumpulkan",
      icon: Database,
      content: [
        {
          type: "Informasi Pribadi",
          description: "Nama, alamat email, nomor telepon, alamat perusahaan, dan informasi kontak lainnya yang Anda berikan secara sukarela."
        },
        {
          type: "Informasi Penggunaan",
          description: "Data tentang bagaimana Anda berinteraksi dengan website kami, termasuk halaman yang dikunjungi, waktu yang dihabiskan, dan tindakan yang dilakukan."
        },
        {
          type: "Informasi Teknis",
          description: "Alamat IP, tipe browser, sistem operasi, dan informasi teknis lainnya untuk keamanan dan analisis."
        },
        {
          type: "Informasi Cookies",
          description: "Data yang disimpan melalui cookies untuk meningkatkan pengalaman pengguna dan fungsionalitas website."
        }
      ]
    },
    {
      title: "Bagaimana Kami Menggunakan Informasi Anda",
      icon: Eye,
      content: [
        {
          type: "Layanan Pelanggan",
          description: "Untuk merespons pertanyaan Anda, memberikan dukungan teknis, dan memproses permintaan layanan."
        },
        {
          type: "Pemasaran dan Komunikasi",
          description: "Untuk mengirimkan informasi tentang layanan kami, newsletter, dan penawaran khusus (dengan persetujuan Anda)."
        },
        {
          type: "Analisis dan Peningkatan",
          description: "Untuk menganalisis penggunaan website dan meningkatkan kualitas layanan yang kami berikan."
        },
        {
          type: "Keamanan",
          description: "Untuk melindungi website kami dan mencegah aktivitas yang tidak sah atau penipuan."
        }
      ]
    },
    {
      title: "Berbagi Informasi dengan Pihak Ketiga",
      icon: Globe,
      content: [
        {
          type: "Layanan Hosting",
          description: "Kami berbagi informasi dengan penyedia layanan hosting untuk menjalankan website kami."
        },
        {
          type: "Layanan Analitik",
          description: "Kami menggunakan layanan analitik seperti Google Analytics untuk memahami penggunaan website."
        },
        {
          type: "Penyedia Layanan",
          description: "Kami dapat berbagi informasi dengan penyedia layanan pihak ketiga yang membantu kami menyediakan layanan."
        },
        {
          type: "Kewajiban Hukum",
          description: "Kami dapat mengungkapkan informasi jika diwajibkan oleh hukum atau untuk melindungi hak-hak kami."
        }
      ]
    },
    {
      title: "Keamanan Data",
      icon: Lock,
      content: [
        {
          type: "Enkripsi Data",
          description: "Semua data pribadi dienkripsi menggunakan teknologi SSL/TLS saat transmisi."
        },
        {
          type: "Akses Terbatas",
          description: "Hanya personel yang berwenang yang memiliki akses ke data pribadi Anda."
        },
        {
          type: "Keamanan Server",
          description: "Server kami dilindungi dengan firewall, antivirus, dan sistem deteksi intrusi."
        },
        {
          type: "Backup Rutin",
          description: "Data kami backup secara rutin untuk mencegah kehilangan data."
        }
      ]
    },
    {
      title: "Hak Anda sebagai Pengguna",
      icon: User,
      content: [
        {
          type: "Akses Data",
          description: "Anda berhak meminta salinan data pribadi yang kami simpan tentang Anda."
        },
        {
          type: "Koreksi Data",
          description: "Anda berhak memperbaiki data pribadi yang tidak akurat atau tidak lengkap."
        },
        {
          type: "Penghapusan Data",
          description: "Anda berhak meminta penghapusan data pribadi Anda dalam keadaan tertentu."
        },
        {
          type: "Pembatasan Pengolahan",
          description: "Anda berhak membatasi pengolahan data pribadi Anda dalam keadaan tertentu."
        }
      ]
    }
  ]

  const gdprRights = [
    {
      right: "Hak untuk Diberitahu",
      description: "Hak untuk diberitahu tentang pengumpulan dan penggunaan data pribadi Anda."
    },
    {
      right: "Hak Akses",
      description: "Hak untuk mengakses data pribadi yang kami simpan tentang Anda."
    },
    {
      right: "Hak Koreksi",
      description: "Hak untuk memperbaiki data pribadi yang tidak akurat."
    },
    {
      right: "Hak Penghapusan",
      description: "Hak untuk meminta penghapusan data pribadi Anda."
    },
    {
      right: "Hak Pembatasan",
      description: "Hak untuk membatasi pengolahan data pribadi Anda."
    },
    {
      right: "Hak Portabilitas Data",
      description: "Hak untuk mentransfer data pribadi Anda ke penyedia layanan lain."
    },
    {
      right: "Hak untuk Menolak",
      description: "Hak untuk menolak pengolahan data pribadi Anda."
    },
    {
      right: "Hak Terkait Profil Otomatis",
      description: "Hak untuk tidak menjadi subjek keputusan otomatis."
    }
  ]

  const cookieTypes = [
    {
      name: "Cookies Esensial",
      description: "Cookies yang diperlukan untuk website berfungsi dengan baik.",
      required: true
    },
    {
      name: "Cookies Performa",
      description: "Cookies yang membantu kami memahami bagaimana website digunakan.",
      required: false
    },
    {
      name: "Cookies Fungsional",
      description: "Cookies yang meningkatkan fungsionalitas dan personalisasi.",
      required: false
    },
    {
      name: "Cookies Targeting",
      description: "Cookies yang digunakan untuk mengirimkan iklan yang relevan.",
      required: false
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="h-10 w-10 text-blue-900" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Kebijakan Privasi
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Komitmen kami untuk melindungi data pribadi Anda sesuai standar internasional
            </p>
            <div className="mt-8 flex items-center justify-center space-x-2 text-blue-200">
              <Calendar className="h-5 w-5" />
              <span>Terakhir diperbarui: {lastUpdated}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-12">
            
            {/* Introduction */}
            <Card>
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <FileText className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Pendahuluan</h2>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      PT DIGITALK CREATIVE ("kami") berkomitmen untuk melindungi privasi dan keamanan data pribadi Anda. Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, melindungi, dan membagi informasi pribadi Anda saat Anda menggunakan website kami.
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Dengan menggunakan website kami, Anda menyetujui praktik-praktik yang dijelaskan dalam kebijakan ini. Kami mendorong Anda untuk membaca kebijakan ini dengan cermat untuk memahami bagaimana kami menangani data pribadi Anda.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      Kebijakan Privasi ini telah disusun sesuai dengan General Data Protection Regulation (GDPR) dan peraturan perlindungan data lainnya yang berlaku di Indonesia.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Main Sections */}
            {sections.map((section, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-blue-600 rounded-full flex items-center justify-center">
                      <section.icon className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-2xl">{section.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {section.content.map((item, itemIndex) => (
                    <div key={itemIndex} className="border-l-4 border-blue-200 pl-4">
                      <h4 className="font-semibold text-gray-900 mb-2">{item.type}</h4>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}

            {/* GDPR Rights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-blue-600 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-2xl">Hak Anda di bawah GDPR</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {gdprRights.map((right, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">{right.right}</h4>
                        <p className="text-gray-600 text-sm">{right.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Cookies Policy */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-blue-600 rounded-full flex items-center justify-center">
                    <Database className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-2xl">Kebijakan Cookies</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  Website kami menggunakan cookies untuk meningkatkan pengalaman pengguna dan menyediakan fungsionalitas tertentu. Cookies adalah file teks kecil yang disimpan di browser Anda.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {cookieTypes.map((cookie, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-900">{cookie.name}</h4>
                        {cookie.required && (
                          <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">Wajib</span>
                        )}
                      </div>
                      <p className="text-gray-600 text-sm">{cookie.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-blue-600 rounded-full flex items-center justify-center">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-2xl">Hubungi Kami untuk Privasi</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini atau ingin menggunakan hak-hak Anda di bawah GDPR, silakan hubungi kami:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-semibold">Email Privasi</p>
                      <p className="text-blue-600">privacy@digitalkcreative.com</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-semibold">Telepon</p>
                      <p className="text-blue-600">+6282233059433</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Important Notice */}
            <Card className="border-yellow-200 bg-yellow-50">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-6 w-6 text-yellow-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Penting: Perubahan Kebijakan</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu untuk mencerminkan perubahan dalam praktik kami atau perubahan peraturan yang berlaku. Perubahan akan diposting di halaman ini dan tanggal "Terakhir Diperbarui" akan diperbarui sesuai.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}