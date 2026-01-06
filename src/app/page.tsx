'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Calendar as CalendarIcon,
  Clock,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  XCircle,
  ChevronRight,
  Zap,
  Award,
  Users,
  Menu,
  X as CloseIcon,
  Scissors,
  Shirt,
  Volleyball,
  Circle,
  Wifi,
  Car,
  ShieldCheck,
  Sparkles,
  Trophy,
  Flame
} from 'lucide-react'

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [pricingType, setPricingType] = useState<'weekday' | 'weekend'>('weekday')
  const [selectedSlot, setSelectedSlot] = useState<{ court: string; time: string } | null>(null)
  const [bookingData, setBookingData] = useState({
    teamName: '',
    whatsapp: '',
    court: '',
    date: '',
    time: '',
    equipment: [] as string[]
  })
  const [activeFieldTab, setActiveFieldTab] = useState('A')
  const fadeElementsRef = useRef<HTMLElement[]>([])

  // Scroll handler for glassmorphism header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Intersection Observer for fade-up animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    const fadeElements = document.querySelectorAll('.fade-up')
    fadeElements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  // Mock schedule data
  const timeSlots = ['18:00', '19:00', '20:00', '21:00', '22:00', '23:00']
  const courts = ['A', 'B', 'C']

  const getSlotStatus = (court: string, time: string): 'available' | 'booked' => {
    // Mock data: some slots are booked
    const bookedSlots = ['A-19:00', 'B-20:00', 'C-21:00', 'A-22:00', 'B-19:00']
    return bookedSlots.includes(`${court}-${time}`) ? 'booked' : 'available'
  }

  const getBookedBy = (court: string, time: string): string => {
    const bookings: Record<string, string> = {
      'A-19:00': 'Tim Budi',
      'B-20:00': 'Tim Surya',
      'C-21:00': 'Full',
      'A-22:00': 'Kantor ABC',
      'B-19:00': 'Tim Garuda'
    }
    return bookings[`${court}-${time}`] || ''
  }

  const handleSlotClick = (court: string, time: string) => {
    if (getSlotStatus(court, time) === 'available') {
      setSelectedSlot({ court, time })
      setBookingData({ ...bookingData, court, time })
      document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleSendToWhatsApp = () => {
    const equipmentList = bookingData.equipment.length > 0
      ? bookingData.equipment.join(', ')
      : 'Tidak ada'

    const message = `Halo Admin, saya mau booking lapangan:

*Nama Tim:* ${bookingData.teamName}
*Lapangan:* ${bookingData.court}
*Tanggal:* ${bookingData.date}
*Jam:* ${bookingData.time}
*Sewa Perlengkapan:* ${equipmentList}

Mohon infonya ya. Terima kasih.`

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/6281234567890?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
  }

  const pricingData = {
    weekday: {
      futsal: { hour1: 150000, hour2: 280000, hour3: 400000 },
      badminton: { hour1: 100000, hour2: 180000, hour3: 250000 }
    },
    weekend: {
      futsal: { hour1: 200000, hour2: 380000, hour3: 540000 },
      badminton: { hour1: 150000, hour2: 280000, hour3: 390000 }
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID').format(price)
  }

  const equipment = [
    { id: 'sepatu', name: 'Sepatu Bola', price: 15000, icon: Scissors },
    { id: 'kaoskaki', name: 'Kaos Kaki', price: 5000, icon: Shirt },
    { id: 'raket', name: 'Raket Badminton', price: 20000, icon: Circle },
    { id: 'shuttlecock', name: 'Shuttlecock (Slop)', price: 50000, icon: Volleyball }
  ]

  const facilities = [
    { id: 1, name: 'Lantai Vinyl Pro', description: 'Lantai vinyl kualitas tinggi', icon: Sparkles },
    { id: 2, name: 'Lampu LED 1000 Watt', description: 'Penerangan terang dan merata', icon: Zap },
    { id: 3, name: 'Toilet Bersih', description: 'Toilet yang selalu bersih', icon: ShieldCheck },
    { id: 4, name: 'Ruang Ganti Exclusive', description: 'Ruang ganti yang nyaman', icon: Users },
    { id: 5, name: 'Musholla', description: 'Tempat ibadah yang nyaman', icon: Award },
    { id: 6, name: 'Parkir Luas', description: 'Parkir yang aman dan luas', icon: Car }
  ]

  const galleryImages = [
    { id: 1, alt: 'Lapangan Futsal Vinyl Profesional Jakarta', height: 'h-64', src: '/images/futsal-vinyl.png' },
    { id: 2, alt: 'Pemain Futsal Bertanding Seru', height: 'h-80', src: '/images/futsal-action.png' },
    { id: 3, alt: 'Atmosfer Lapangan Futsal Champion', height: 'h-64', src: '/images/futsal-night.png' },
    { id: 4, alt: 'Smash Badminton Tajam', height: 'h-72', src: '/images/badminton-smash.png' },
    { id: 5, alt: 'Lapangan Badminton Profesional', height: 'h-64', src: '/images/badminton-court.png' },
    { id: 6, alt: 'Tim Futsal Juara', height: 'h-80', src: '/images/futsal-team.png' }
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header & Navigasi Sticky */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'glass shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Volleyball className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold font-heading text-primary">GOR Champion</h1>
                <p className="text-xs text-muted-foreground font-body">Futsal & Badminton</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-sm font-medium hover:text-primary transition-colors font-body">Beranda</a>
              <a href="#pricing" className="text-sm font-medium hover:text-primary transition-colors font-body">Harga</a>
              <a href="#facilities" className="text-sm font-medium hover:text-primary transition-colors font-body">Fasilitas</a>
              <a href="#schedule" className="text-sm font-medium hover:text-primary transition-colors font-body">Jadwal</a>
              <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors font-body">Kontak</a>
            </nav>

            {/* Booking Button */}
            <Button
              className="hidden md:flex items-center gap-2 bg-cta hover:bg-cta text-cta-foreground animate-pulse-slow px-6 rounded-full font-medium font-body"
              onClick={() => document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Booking Sekarang
              <ChevronRight className="w-4 h-4" />
            </Button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <CloseIcon className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
              <a href="#home" className="text-sm font-medium hover:text-primary transition-colors font-body">Beranda</a>
              <a href="#pricing" className="text-sm font-medium hover:text-primary transition-colors font-body">Harga</a>
              <a href="#facilities" className="text-sm font-medium hover:text-primary transition-colors font-body">Fasilitas</a>
              <a href="#schedule" className="text-sm font-medium hover:text-primary transition-colors font-body">Jadwal</a>
              <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors font-body">Kontak</a>
              <Button
                className="w-full items-center gap-2 bg-cta hover:bg-cta text-cta-foreground font-medium font-body"
                onClick={() => {
                  document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' })
                  setIsMobileMenuOpen(false)
                }}
              >
                Booking Sekarang
                <ChevronRight className="w-4 h-4" />
              </Button>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20">
        {/* Background with overlay */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-futsal.png"
            alt="Lapangan Futsal Profesional dengan lampu terang dan lantai vinyl hijau"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-background/95 to-background" />
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cta/10 rounded-full blur-3xl" />

        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 animate-slide-up">
              <Flame className="w-4 h-4" />
              <span className="font-body">Lapangan Terbaik di Kota</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading text-foreground mb-6 animate-slide-up delay-100">
              Main Futsal & Badminton{' '}
              <span className="text-primary">Tanpa Antri</span> di GOR Champion
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-slide-up delay-200 font-body">
              Lapangan Profesional, Vinyl Terbaru, Lampu Terang. Booking via WA, Cepat & Mudah.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up delay-300">
              <Button
                size="lg"
                className="bg-cta hover:bg-cta text-cta-foreground px-8 py-6 text-lg font-medium font-body rounded-full"
                onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Cek Harga
              </Button>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary text-primary-foreground px-8 py-6 text-lg font-medium font-body rounded-full"
                onClick={() => document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Booking Lapangan
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-border animate-slide-up delay-400">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary font-heading">3</div>
                <div className="text-sm text-muted-foreground font-body">Lapangan</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary font-heading">24/7</div>
                <div className="text-sm text-muted-foreground font-body">Booking Online</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary font-heading">1000+</div>
                <div className="text-sm text-muted-foreground font-body">Pemain Puas</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Pricing Section */}
      <section id="pricing" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 fade-up">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Harga Jam Dinamis
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-body">
              Harga fleksibel sesuai kebutuhanmu. Hemat di hari kerja, nikmati di akhir pekan!
            </p>
          </div>

          {/* Pricing Toggle */}
          <div className="flex justify-center mb-12 fade-up">
            <div className="bg-background rounded-full p-1.5 inline-flex items-center gap-2 shadow-md">
              <Button
                variant={pricingType === 'weekday' ? 'default' : 'ghost'}
                onClick={() => setPricingType('weekday')}
                className={`rounded-full px-6 py-2 font-body ${
                  pricingType === 'weekday'
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground'
                }`}
              >
                Senin - Kamis (Hemat)
              </Button>
              <Button
                variant={pricingType === 'weekend' ? 'default' : 'ghost'}
                onClick={() => setPricingType('weekend')}
                className={`rounded-full px-6 py-2 font-body ${
                  pricingType === 'weekend'
                    ? 'bg-cta text-cta-foreground'
                    : 'text-muted-foreground'
                }`}
              >
                Jumat - Minggu (Peak)
              </Button>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Futsal Pricing */}
            <Card className="border-2 border-primary/20 hover:border-primary/50 transition-all duration-300 fade-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 font-heading">
                  <Volleyball className="w-8 h-8 text-primary" />
                  Futsal
                </CardTitle>
                <CardDescription className="font-body">
                  {pricingType === 'weekday' ? 'Harga hemat untuk hari kerja' : 'Harga weekend khusus'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 price-transition">
                    <div>
                      <div className="font-medium font-body">1 Jam</div>
                      <div className="text-sm text-muted-foreground font-body">Sewa reguler</div>
                    </div>
                    <div className="text-2xl font-bold text-primary font-heading price-transition">
                      Rp {formatPrice(pricingData[pricingType].futsal.hour1)}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 price-transition">
                    <div>
                      <div className="font-medium font-body">2 Jam</div>
                      <div className="text-sm text-success font-body">Hemat Rp {formatPrice(pricingData[pricingType].futsal.hour1 * 2 - pricingData[pricingType].futsal.hour2)}</div>
                    </div>
                    <div className="text-2xl font-bold text-primary font-heading price-transition">
                      Rp {formatPrice(pricingData[pricingType].futsal.hour2)}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-lg bg-primary/10 price-transition">
                    <div>
                      <div className="font-medium font-body">3 Jam</div>
                      <div className="text-sm text-success font-body">Hemat Rp {formatPrice(pricingData[pricingType].futsal.hour1 * 3 - pricingData[pricingType].futsal.hour3)}</div>
                    </div>
                    <div className="text-2xl font-bold text-primary font-heading price-transition">
                      Rp {formatPrice(pricingData[pricingType].futsal.hour3)}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Badminton Pricing */}
            <Card className="border-2 border-primary/20 hover:border-primary/50 transition-all duration-300 fade-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 font-heading">
                  <Circle className="w-8 h-8 text-primary" />
                  Badminton
                </CardTitle>
                <CardDescription className="font-body">
                  {pricingType === 'weekday' ? 'Harga hemat untuk hari kerja' : 'Harga weekend khusus'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 price-transition">
                    <div>
                      <div className="font-medium font-body">1 Jam</div>
                      <div className="text-sm text-muted-foreground font-body">Sewa reguler</div>
                    </div>
                    <div className="text-2xl font-bold text-primary font-heading price-transition">
                      Rp {formatPrice(pricingData[pricingType].badminton.hour1)}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 price-transition">
                    <div>
                      <div className="font-medium font-body">2 Jam</div>
                      <div className="text-sm text-success font-body">Hemat Rp {formatPrice(pricingData[pricingType].badminton.hour1 * 2 - pricingData[pricingType].badminton.hour2)}</div>
                    </div>
                    <div className="text-2xl font-bold text-primary font-heading price-transition">
                      Rp {formatPrice(pricingData[pricingType].badminton.hour2)}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-lg bg-primary/10 price-transition">
                    <div>
                      <div className="font-medium font-body">3 Jam</div>
                      <div className="text-sm text-success font-body">Hemat Rp {formatPrice(pricingData[pricingType].badminton.hour1 * 3 - pricingData[pricingType].badminton.hour3)}</div>
                    </div>
                    <div className="text-2xl font-bold text-primary font-heading price-transition">
                      Rp {formatPrice(pricingData[pricingType].badminton.hour3)}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Visual Schedule Section */}
      <section id="schedule" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 fade-up">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Jadwal Lapangan
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-body">
              Lihat ketersediaan lapangan real-time. Klik slot kosong untuk booking langsung!
            </p>
          </div>

          {/* Field Tabs (Mobile) */}
          <div className="flex md:hidden justify-center gap-2 mb-6 fade-up">
            {courts.map((court) => (
              <Button
                key={court}
                variant={activeFieldTab === court ? 'default' : 'outline'}
                onClick={() => setActiveFieldTab(court)}
                className="rounded-full font-body"
              >
                Lapangan {court}
              </Button>
            ))}
          </div>

          {/* Schedule Grid */}
          <div className="bg-card rounded-2xl shadow-lg border border-border overflow-hidden fade-up">
            {/* Header Row */}
            <div className="hidden md:grid md:grid-cols-4 bg-secondary/50 font-medium font-body">
              <div className="p-4 border-b border-border">Jam</div>
              <div className="p-4 border-b border-border text-center">Lapangan A</div>
              <div className="p-4 border-b border-border text-center">Lapangan B</div>
              <div className="p-4 border-b border-border text-center">Lapangan C</div>
            </div>

            {/* Time Slots */}
            {timeSlots.map((time) => (
              <div key={time} className="hidden md:grid md:grid-cols-4 border-b border-border last:border-b-0">
                {/* Time Label */}
                <div className="p-4 flex items-center font-medium font-body">
                  <Clock className="w-4 h-4 mr-2 text-muted-foreground" />
                  {time}
                </div>

                {/* Courts */}
                {courts.map((court) => {
                  const status = getSlotStatus(court, time)
                  const bookedBy = getBookedBy(court, time)
                  const isAvailable = status === 'available'

                  return (
                    <div key={court} className="p-2 border-l border-border">
                      <button
                        onClick={() => handleSlotClick(court, time)}
                        className={`w-full p-4 rounded-xl transition-all duration-300 ${
                          isAvailable
                            ? 'bg-success/20 hover:bg-success/30 hover:scale-105 cursor-pointer'
                            : 'bg-error/20 cursor-not-allowed'
                        }`}
                        disabled={!isAvailable}
                      >
                        {isAvailable ? (
                          <div className="flex items-center justify-center gap-2 text-success">
                            <CheckCircle2 className="w-5 h-5" />
                            <span className="font-medium font-body">Tersedia</span>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center gap-1 text-error">
                            <XCircle className="w-5 h-5" />
                            <span className="font-medium font-body text-sm">{bookedBy}</span>
                          </div>
                        )}
                      </button>
                    </div>
                  )
                })}
              </div>
            ))}

            {/* Mobile View - Single Field */}
            <div className="md:hidden">
              {timeSlots.map((time) => {
                const status = getSlotStatus(activeFieldTab, time)
                const bookedBy = getBookedBy(activeFieldTab, time)
                const isAvailable = status === 'available'

                return (
                  <div key={time} className="border-b border-border last:border-b-0">
                    <button
                      onClick={() => handleSlotClick(activeFieldTab, time)}
                      className={`w-full p-4 rounded-xl m-2 transition-all duration-300 ${
                        isAvailable
                          ? 'bg-success/20 hover:bg-success/30'
                          : 'bg-error/20'
                      }`}
                      disabled={!isAvailable}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <span className="font-medium font-body">{time}</span>
                        </div>
                        {isAvailable ? (
                          <div className="flex items-center gap-2 text-success">
                            <CheckCircle2 className="w-5 h-5" />
                            <span className="font-medium font-body">Tersedia</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-error">
                            <XCircle className="w-5 h-5" />
                            <span className="font-medium font-body">{bookedBy}</span>
                          </div>
                        )}
                      </div>
                    </button>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 mt-6 text-sm font-body fade-up">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-success/20 border-2 border-success" />
              <span>Tersedia</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-error/20 border-2 border-error" />
              <span>Terisi</span>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities & Equipment Rental Section */}
      <section id="facilities" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 fade-up">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Fasilitas & Sewa Perlengkapan
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-body">
              Fasilitas lengkap dan perlengkapan siap sewa untuk kenyamanan bermainmu!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Facilities Grid */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold font-heading text-primary mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Fasilitas Umum
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {facilities.map((facility) => {
                  const Icon = facility.icon
                  return (
                    <Card key={facility.id} className="hover:shadow-lg transition-all duration-300 fade-up group">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                            <Icon className="w-6 h-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold font-heading">{facility.name}</h4>
                            <p className="text-sm text-muted-foreground font-body">{facility.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>

            {/* Equipment Rental */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold font-heading text-primary mb-4 flex items-center gap-2">
                <Award className="w-5 h-5" />
                Sewa Perlengkapan
              </h3>
              <div className="grid gap-4">
                {equipment.map((item) => {
                  const Icon = item.icon
                  const isChecked = bookingData.equipment.includes(item.id)

                  return (
                    <Card
                      key={item.id}
                      className={`hover:shadow-lg transition-all duration-300 cursor-pointer fade-up group relative overflow-hidden ${
                        isChecked ? 'ring-2 ring-primary' : ''
                      }`}
                      onClick={() => {
                        const newEquipment = isChecked
                          ? bookingData.equipment.filter((e) => e !== item.id)
                          : [...bookingData.equipment, item.id]
                        setBookingData({ ...bookingData, equipment: newEquipment })
                      }}
                    >
                      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors" />
                      <CardContent className="p-6 relative">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-cta/10 flex items-center justify-center group-hover:bg-cta/20 transition-colors">
                              <Icon className="w-6 h-6 text-cta" />
                            </div>
                            <div>
                              <h4 className="font-semibold font-heading">{item.name}</h4>
                              <p className="text-sm text-muted-foreground font-body">Rp {formatPrice(item.price)} / item</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground font-body">Bisa Sewa di Lokasi</span>
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                              isChecked ? 'bg-primary border-primary' : 'border-border'
                            }`}>
                              {isChecked && <CheckCircle2 className="w-4 h-4 text-primary-foreground" />}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 fade-up">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Seru kan Main di Sini!
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-body">
              Lihat sendiri atmosfer seru di GOR Champion
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((image, index) => (
              <div
                key={image.id}
                className={`relative overflow-hidden rounded-xl cursor-pointer group fade-up ${image.height}`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white font-bold text-lg font-heading px-4 text-center">
                    Seru kan Main di Sini!
                  </span>
                </div>
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tournament Packages Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 fade-up">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
              Paket Turnamen & Komunitas
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-body">
              Khusus untuk komunitas dan kantor yang ingin mengadakan turnamen!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Corporate Tournament */}
            <Card className="rainbow-border fade-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 font-heading">
                  <Trophy className="w-6 h-6 text-primary" />
                  Turnamen Mini Corporate
                </CardTitle>
                <CardDescription className="font-body">
                  Paket lengkap untuk turnamen kantor/komunitas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2 font-body text-sm">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    Lapangan exclusive 6 jam
                  </li>
                  <li className="flex items-center gap-2 font-body text-sm">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    Wasit profesional
                  </li>
                  <li className="flex items-center gap-2 font-body text-sm">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    Piala dan medali
                  </li>
                  <li className="flex items-center gap-2 font-body text-sm">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    Dokumentasi foto
                  </li>
                </ul>
                <Button className="w-full bg-cta hover:bg-cta text-cta-foreground font-body" onClick={() => {
                  setBookingData({ ...bookingData, teamName: bookingData.teamName + ' - Paket Corporate' })
                  document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' })
                }}>
                  Pesan Sekarang
                </Button>
              </CardContent>
            </Card>

            {/* Cupid Tournament */}
            <Card className="rainbow-border fade-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 font-heading">
                  <Flame className="w-6 h-6 text-cta" />
                  Cupid Futsal Tournament
                </CardTitle>
                <CardDescription className="font-body">
                  Turnamen valentine spesial untuk pasangan
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2 font-body text-sm">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    Format 2v2 couple futsal
                  </li>
                  <li className="flex items-center gap-2 font-body text-sm">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    Hadiah menarik
                  </li>
                  <li className="flex items-center gap-2 font-body text-sm">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    Snack & minuman
                  </li>
                  <li className="flex items-center gap-2 font-body text-sm">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    Foto dokumentasi
                  </li>
                </ul>
                <Button className="w-full bg-primary hover:bg-primary text-primary-foreground font-body" onClick={() => {
                  setBookingData({ ...bookingData, teamName: bookingData.teamName + ' - Paket Cupid' })
                  document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' })
                }}>
                  Pesan Sekarang
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section id="booking-form" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto fade-up">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-4">
                Booking Cepat
              </h2>
              <p className="text-muted-foreground font-body">
                Isi form di bawah ini dan kirim langsung via WhatsApp!
              </p>
            </div>

            <Card className="border-2 border-primary/20">
              <CardHeader>
                <CardTitle className="font-heading">Formulir Booking</CardTitle>
                <CardDescription className="font-body">
                  {selectedSlot
                    ? `Lapangan ${selectedSlot.court} - ${selectedSlot.time}`
                    : 'Lapangannya kosong, silakan pilih di jadwal'
                  }
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="teamName" className="font-body">Nama Tim / Penyewa</Label>
                  <Input
                    id="teamName"
                    placeholder="Contoh: Tim Garuda"
                    value={bookingData.teamName}
                    onChange={(e) => setBookingData({ ...bookingData, teamName: e.target.value })}
                    className="font-body"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="whatsapp" className="font-body">Nomor WhatsApp</Label>
                  <Input
                    id="whatsapp"
                    placeholder="Contoh: 081234567890"
                    value={bookingData.whatsapp}
                    onChange={(e) => setBookingData({ ...bookingData, whatsapp: e.target.value })}
                    className="font-body"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="court" className="font-body">Pilih Lapangan</Label>
                    <Select
                      value={bookingData.court}
                      onValueChange={(value) => setBookingData({ ...bookingData, court: value })}
                    >
                      <SelectTrigger id="court" className="font-body">
                        <SelectValue placeholder="Pilih lapangan" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="A" className="font-body">Lapangan A</SelectItem>
                        <SelectItem value="B" className="font-body">Lapangan B</SelectItem>
                        <SelectItem value="C" className="font-body">Lapangan C</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="time" className="font-body">Pilih Jam</Label>
                    <Input
                      id="time"
                      type="time"
                      value={bookingData.time}
                      onChange={(e) => setBookingData({ ...bookingData, time: e.target.value })}
                      className="font-body"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date" className="font-body">Tanggal Main</Label>
                  <Input
                    id="date"
                    type="date"
                    value={bookingData.date}
                    onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                    className="font-body"
                  />
                </div>

                <div className="space-y-3">
                  <Label className="font-body">Sewa Perlengkapan</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {equipment.map((item) => {
                      const isChecked = bookingData.equipment.includes(item.id)
                      return (
                        <div key={item.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={item.id}
                            checked={isChecked}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setBookingData({
                                  ...bookingData,
                                  equipment: [...bookingData.equipment, item.id]
                                })
                              } else {
                                setBookingData({
                                  ...bookingData,
                                  equipment: bookingData.equipment.filter((e) => e !== item.id)
                                })
                              }
                            }}
                          />
                          <label
                            htmlFor={item.id}
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 font-body cursor-pointer"
                          >
                            {item.name}
                          </label>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <Button
                  onClick={handleSendToWhatsApp}
                  className="w-full bg-cta hover:bg-cta text-cta-foreground py-6 text-lg font-medium font-body"
                  size="lg"
                >
                  Kirim ke WhatsApp
                  <Phone className="w-5 h-5 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-secondary/50 border-t border-border mt-auto">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            {/* About */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <Volleyball className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-heading text-primary">GOR Champion</h3>
                  <p className="text-xs text-muted-foreground font-body">Futsal & Badminton</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground font-body">
                Lapangan Futsal & Badminton profesional dengan fasilitas lengkap. Booking mudah via WhatsApp!
              </p>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-bold font-heading mb-4">Kontak</h3>
              <div className="space-y-3">
                <a href="tel:+6281234567890" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-body">
                  <Phone className="w-4 h-4" />
                  +62 812-3456-7890
                </a>
                <a href="mailto:info@gorchampion.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-body">
                  <Mail className="w-4 h-4" />
                  info@gorchampion.com
                </a>
                <div className="flex items-center gap-2 text-sm text-muted-foreground font-body">
                  <MapPin className="w-4 h-4" />
                  Jl. Olahraga No. 123, Jakarta
                </div>
              </div>
            </div>

            {/* Operating Hours */}
            <div>
              <h3 className="text-lg font-bold font-heading mb-4">Jam Operasional</h3>
              <div className="space-y-2 text-sm font-body">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Senin - Kamis</span>
                  <span>08:00 - 23:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Jumat - Minggu</span>
                  <span>08:00 - 24:00</span>
                </div>
                <div className="flex justify-between text-success">
                  <span className="font-medium">Status</span>
                  <span className="font-medium">Buka</span>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="mt-8 rounded-xl overflow-hidden border border-border">
            <div className="w-full h-64 bg-secondary/50 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground font-body">Google Maps Embed Area</p>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground font-body">
            <p>© 2025 GOR Champion. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating Action Button */}
      <a
        href="https://wa.me/6281234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#128C7E] text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse-slow"
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  )
}
