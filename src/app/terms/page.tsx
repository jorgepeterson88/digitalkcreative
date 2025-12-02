import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, CheckCircle, AlertCircle, Users, Shield, Scale, Clock, Ban, Link, Mail, Phone, MapPin } from 'lucide-react'

export default function TermsPage() {
  const lastUpdated = "1 Januari 2024"

  const sections = [
    {
      title: "Penerimaan Syarat dan Ketentuan",
      icon: CheckCircle,
      content: [
        "Dengan mengakses dan menggunakan website PT DIGITALK CREATIVE, Anda menyetujui dan terikat oleh Syarat dan Ketentuan ini.",
        "Jika Anda tidak setuju dengan bagian mana pun dari syarat dan ketentuan ini, Anda tidak boleh menggunakan website kami.",
        "Kami berhak mengubah syarat dan ketentuan ini kapan saja tanpa pemberitahuan sebelumnya.",
        "Penggunaan website yang berkelanjutan setelah perubahan constitutes acceptance dari syarat dan ketentuan yang diperbarui."
      ]
    },
    {
      title: "Layanan yang Kami Tawarkan",
      icon: Users,
      content: [
        "Portal Web Platform Digital tanpa tujuan komersial",
        "Layanan Internet dengan berbagai paket dan kecepatan",
        "Layanan Perdagangan Umum untuk berbagai produk",
        "Jasa Konsultasi dan Pengembangan Solusi Digital",
        "Perencanaan dan Implementasi Infrastruktur IT"
      ]
    },
    {
      title: "Kewajiban Pengguna",
      icon: Shield,
      content: [
        "Menyediakan informasi yang akurat dan lengkap saat mendaftar atau menggunakan layanan kami",
        "Tidak menggunakan website untuk tujuan ilegal atau tidak sah",
        "Tidak mencoba mengakses sistem atau data yang tidak berwenang",
        "Menghormati hak kekayaan intelektual dan hak milik lainnya",
        "Tidak mengirimkan virus, malware, atau kode berbahaya lainnya",
        "Tidak melakukan spam atau pengiriman pesan yang tidak diinginkan"
      ]
    },
    {
      title: "Hak dan Kewajiban Perusahaan",
      icon: Scale,
      content: [
        "Hak untuk menolak atau menghentikan layanan kepada pengguna yang melanggar syarat dan ketentuan",
        "Kewajiban untuk menyediakan layanan sesuai dengan standar yang telah ditetapkan",
        "Hak untuk mengubah atau menghentikan layanan kapan saja dengan pemberitahuan yang wajar",
        "Kewajiban untuk melindungi data pribadi pengguna sesuai dengan kebijakan privasi",
        "Hak untuk memperbaiki atau meningkatkan layanan tanpa pemberitahuan sebelumnya",
        "Kewajiban untuk menyediakan dukungan teknis yang memadai"
      ]
    },
    {
      title: "Kekayaan Intelektual",
      icon: FileText,
      content: [
        "Semua konten, desain, grafik, logo, dan materi lainnya di website ini adalah milik PT DIGITALK CREATIVE atau dilisensikan kepada kami",
        "Anda tidak boleh menggunakan, mereproduksi, atau mendistribusikan materi kami tanpa izin tertulis",
        "Merek dagang, logo, dan nama dagang kami dilindungi oleh hukum kekayaan intelektual",
        "Setiap pelanggaran hak kekayaan intelektual akan ditindak sesuai dengan hukum yang berlaku"
      ]
    },
    {
      title: "Batasan Tanggung Jawab",
      icon: AlertCircle,
      content: [
        "Website kami disediakan \"sebagaimana adanya\" tanpa jaminan tersurat maupun tersirat",
        "Kami tidak bertanggung jawab atas kerugian langsung, tidak langsung, insidental, atau konsekuensial yang timbul dari penggunaan website",
        "Kami tidak menjamin bahwa website akan beroperasi tanpa gangguan atau error",
        "Kami tidak bertanggung jawab atas konten dari pihak ketiga yang terhubung dengan website kami",
        "Maksimal tanggung jawab kami terbatas pada jumlah yang Anda bayar untuk layanan kami"
      ]
    },
    {
      title: "Privasi dan Perlindungan Data",
      icon: Shield,
      content: [
        "Penggunaan data pribadi Anda diatur oleh Kebijakan Privasi kami",
        "Kami berkomitmen untuk melindungi data pribadi Anda sesuai dengan standar internasional",
        "Data pribadi akan digunakan sesuai dengan tujuan yang telah disetujui",
        "Kami tidak akan menjual, menyewakan, atau membagi data pribadi Anda kepada pihak ketiga tanpa persetujuan Anda",
        "Anda berhak mengakses, mengoreksi, atau menghapus data pribadi Anda"
      ]
    },
    {
      title: "Pembayaran dan Biaya",
      icon: FileText,
      content: [
        "Semua harga yang tercantum adalah dalam Rupiah dan belum termasuk PPN",
        "Pembayaran harus dilakukan sesuai dengan metode dan jadwal yang telah disepakati",
        "Kami berhak mengubah harga layanan dengan pemberitahuan 30 hari sebelumnya",
        "Pembayaran yang terlambat dapat dikenakan denda sesuai dengan peraturan yang berlaku",
        "Refund akan diproses sesuai dengan kebijakan refund yang berlaku"
      ]
    },
    {
      title: "Durasi dan Terminasi",
      icon: Clock,
      content: [
        "Layanan berlangganan akan berlanjut hingga dihentikan oleh salah satu pihak",
        "Anda dapat menghentikan layanan kapan saja dengan pemberitahuan 30 hari",
        "Kami dapat menghentikan layanan jika Anda melanggar syarat dan ketentuan",
        "Setelah terminasi, Anda tidak lagi memiliki akses ke layanan berbayar",
        "Data pribadi Anda akan dihapus sesuai dengan kebijakan privasi setelah terminasi"
      ]
    },
    {
      title: "Aktivitas yang Dilarang",
      icon: Ban,
      content: [
        "Mencoba meretas atau membobol keamanan website kami",
        "Menggunakan website untuk penipuan atau aktivitas penipuan lainnya",
        "Mengirimkan konten yang melanggar hukum, cabul, atau ofensif",
        "Mengganggu atau mengganggu pengguna lain dalam menggunakan website",
        "Menggunakan automated tools untuk mengakses website tanpa izin",
        "Mencoba meniru identitas orang lain atau entitas"
      ]
    }
  ]

  const legalNotices = [
    {
      title: "Hukum yang Berlaku",
      content: "Syarat dan ketentuan ini diatur oleh dan ditafsirkan sesuai dengan hukum Republik Indonesia."
    },
    {
      title: "Jurisdiksi",
      content: "Setiap sengketa yang timbul dari atau berhubungan dengan syarat dan ketentuan ini akan diselesaikan melalui pengadilan di Tangerang, Indonesia."
    },
    {
      title: "Pemisahan Kelayakan",
      content: "Jika bagian mana pun dari syarat dan ketentuan ini dinyatakan tidak sah atau tidak dapat dilaksanakan, bagian tersebut akan dipisahkan dan sisanya akan tetap berlaku."
    },
    {
      title: "Ketergantungan",
      content: "Kegagalan kami untuk menegakkan hak atau ketentuan apa pun dari syarat dan ketentuan ini tidak akan dianggap sebagai pengabaian hak tersebut."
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
              <Scale className="h-10 w-10 text-blue-900" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Syarat & Ketentuan
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Aturan penggunaan website dan layanan PT DIGITALK CREATIVE
            </p>
            <div className="mt-8 flex items-center justify-center space-x-2 text-blue-200">
              <Clock className="h-5 w-5" />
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
                      Selamat datang di website PT DIGITALK CREATIVE. Syarat dan Ketentuan ini mengatur penggunaan website dan layanan yang kami sediakan. Dengan mengakses atau menggunakan website kami, Anda setuju untuk terikat oleh syarat dan ketentuan ini.
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Website kami menyediakan berbagai layanan digital termasuk portal web platform, layanan internet, perdagangan umum, dan konsultasi teknologi. Kami berkomitmen untuk menyediakan layanan berkualitas tinggi dengan standar profesionalisme tertinggi.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      Harap baca syarat dan ketentuan ini dengan cermat sebelum menggunakan website kami. Jika Anda memiliki pertanyaan, jangan ragu untuk menghubungi kami.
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
                <CardContent>
                  <ul className="space-y-3">
                    {section.content.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}

            {/* Legal Notices */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-blue-600 rounded-full flex items-center justify-center">
                    <Scale className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-2xl">Ketentuan Hukum</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {legalNotices.map((notice, index) => (
                  <div key={index} className="border-l-4 border-blue-200 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">{notice.title}</h4>
                    <p className="text-gray-600 leading-relaxed">{notice.content}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-900 to-blue-600 rounded-full flex items-center justify-center">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-2xl">Hubungi Kami</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Jika Anda memiliki pertanyaan tentang Syarat dan Ketentuan ini atau memerlukan klarifikasi lebih lanjut, silakan hubungi kami:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-blue-600">info@digitalkcreative.com</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-semibold">Telepon</p>
                      <p className="text-blue-600">+6282233059433</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-semibold">Alamat</p>
                      <p className="text-blue-600">BSD, Tangerang, Banten</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Link className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-semibold">Website</p>
                      <p className="text-blue-600">www.digitalkcreative.com</p>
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
                    <h3 className="font-semibold text-gray-900 mb-2">Penting: Pembaruan Syarat dan Ketentuan</h3>
                    <p className="text-gray-700 leading-relaxed">
                      PT DIGITALK CREATIVE berhak mengubah Syarat dan Ketentuan ini kapan saja. Perubahan akan berlaku efektif segera setelah diposting di website. Penggunaan website yang berkelanjutan constitutes acceptance dari syarat dan ketentuan yang diperbarui. Kami menyarankan Anda untuk secara berkala meninjau halaman ini untuk informasi terbaru.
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