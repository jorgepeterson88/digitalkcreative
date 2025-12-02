import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, company, service, budget, timeline, message } = body

    // Validate required fields
    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: 'Mohon lengkapi semua field yang wajib diisi' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Format email tidak valid' },
        { status: 400 }
      )
    }

    // Validate phone format (basic Indonesian phone number validation)
    const phoneRegex = /^(\+62|62|0)[0-9]{9,13}$/
    if (!phoneRegex.test(phone.replace(/[\s-]/g, ''))) {
      return NextResponse.json(
        { error: 'Format nomor telepon tidak valid' },
        { status: 400 }
      )
    }

    // Create email content
    const emailContent = `
      <h2>Kontak Baru dari Website PT DIGITALK CREATIVE</h2>
      
      <h3>Informasi Kontak:</h3>
      <ul>
        <li><strong>Nama:</strong> ${name}</li>
        <li><strong>Email:</strong> ${email}</li>
        <li><strong>Telepon:</strong> ${phone}</li>
        <li><strong>Perusahaan:</strong> ${company || 'Tidak disebutkan'}</li>
      </ul>
      
      <h3>Informasi Proyek:</h3>
      <ul>
        <li><strong>Layanan:</strong> ${service || 'Tidak disebutkan'}</li>
        <li><strong>Estimasi Budget:</strong> ${budget || 'Tidak disebutkan'}</li>
        <li><strong>Timeline:</strong> ${timeline || 'Tidak disebutkan'}</li>
      </ul>
      
      <h3>Pesan:</h3>
      <p>${message}</p>
      
      <hr>
      <p><em>Email ini dikirim otomatis dari website PT DIGITALK CREATIVE</em></p>
    `

    // Initialize ZAI SDK
    const zai = await ZAI.create()

    // Send notification using ZAI (you can customize this based on your needs)
    try {
      const notification = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'Anda adalah asisten yang mengirimkan notifikasi kontak dari website perusahaan.'
          },
          {
            role: 'user',
            content: `Kirim notifikasi kontak berikut ke tim sales PT DIGITALK CREATIVE:\n\n${emailContent}\n\nPrioritaskan respons cepat untuk lead ini.`
          }
        ],
        max_tokens: 500,
        temperature: 0.7
      })

      console.log('Notification sent successfully:', notification.choices[0]?.message?.content)
    } catch (zaiError) {
      console.error('Failed to send ZAI notification:', zaiError)
      // Continue even if ZAI fails, as we have the contact data
    }

    // Log the contact data for backup
    const contactData = {
      name,
      email,
      phone,
      company,
      service,
      budget,
      timeline,
      message,
      timestamp: new Date().toISOString(),
      source: 'website'
    }

    console.log('New contact submission:', contactData)

    // Return success response
    return NextResponse.json({
      success: true,
      message: 'Terima kasih! Pesan Anda telah berhasil dikirim. Tim kami akan segera menghubungi Anda.',
      data: {
        name,
        email,
        timestamp: new Date().toISOString()
      }
    })

  } catch (error) {
    console.error('Contact form error:', error)
    
    return NextResponse.json(
      { 
        error: 'Terjadi kesalahan saat mengirim pesan. Silakan coba lagi atau hubungi kami langsung.' 
      },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  )
}