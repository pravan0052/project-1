import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Star,
  Scissors,
  Sparkles,
  Heart,
  Instagram,
  Facebook,
  Twitter,
  Calendar,
  Award,
  Users,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function BeautyParlourWebsite() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-pink-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-8 w-8 text-pink-500" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                Anjali Beauty
              </h1>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="#home" className="text-gray-700 hover:text-pink-500 transition-colors">
                Home
              </Link>
              <Link href="#services" className="text-gray-700 hover:text-pink-500 transition-colors">
                Services
              </Link>
              <Link href="#gallery" className="text-gray-700 hover:text-pink-500 transition-colors">
                Gallery
              </Link>
              <Link href="#about" className="text-gray-700 hover:text-pink-500 transition-colors">
                About
              </Link>
              <Link href="#contact" className="text-gray-700 hover:text-pink-500 transition-colors">
                Contact
              </Link>
            </nav>
            <Button className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
              Book Now
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-pink-100 text-pink-700 hover:bg-pink-200">✨ Premium Beauty Services</Badge>
                <h2 className="text-5xl lg:text-6xl font-bold leading-tight">
                  Discover Your
                  <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent block">
                    Natural Beauty
                  </span>
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Transform yourself with our expert beauty treatments, professional styling, and luxurious spa services
                  in a serene environment.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  Book Appointment
                </Button>
                <Button size="lg" variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50">
                  View Services
                </Button>
              </div>
              <div className="flex items-center space-x-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-pink-600">500+</div>
                  <div className="text-sm text-gray-600">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-pink-600">5+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-pink-600">4.9</div>
                  <div className="text-sm text-gray-600">Rating</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-500 rounded-3xl transform rotate-6"></div>
              <Image
                src="/placeholder.svg?height=600&width=500"
                alt="Beauty treatment"
                width={500}
                height={600}
                className="relative rounded-3xl shadow-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-pink-100 text-pink-700 hover:bg-pink-200 mb-4">Our Services</Badge>
            <h2 className="text-4xl font-bold mb-4">Premium Beauty Treatments</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience our comprehensive range of beauty services designed to enhance your natural radiance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Scissors,
                title: "Hair Styling & Cut",
                description: "Professional haircuts, styling, coloring, and treatments for all hair types",
                price: "From ₹1,800",
                image: "professional hair styling and cutting",
              },
              {
                icon: Sparkles,
                title: "Facial Treatments",
                description: "Deep cleansing, anti-aging, and rejuvenating facial treatments",
                price: "From ₹2,500",
                image: "relaxing facial treatment",
              },
              {
                icon: Heart,
                title: "Makeup & Beauty",
                description: "Professional makeup for special occasions, weddings, and events",
                price: "From ₹2,200",
                image: "professional makeup application",
              },
              {
                icon: Star,
                title: "Nail Care",
                description: "Manicures, pedicures, nail art, and gel polish applications",
                price: "From ₹1,200",
                image: "nail care and manicure",
              },
              {
                icon: Sparkles,
                title: "Spa Treatments",
                description: "Relaxing massages, body treatments, and wellness therapies",
                price: "From ₹3,000",
                image: "spa massage treatment",
              },
              {
                icon: Award,
                title: "Bridal Packages",
                description: "Complete bridal beauty packages for your special day",
                price: "From ₹8,500",
                image: "bridal makeup and styling",
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-pink-100 hover:border-pink-300"
              >
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-3 bg-gradient-to-r from-pink-100 to-purple-100 rounded-full w-fit group-hover:from-pink-200 group-hover:to-purple-200 transition-colors">
                    <service.icon className="h-8 w-8 text-pink-600" />
                  </div>
                  <Image
                    src={`/placeholder.svg?height=200&width=300&query=${service.image}`}
                    alt={service.title}
                    width={300}
                    height={200}
                    className="rounded-lg object-cover mb-4"
                  />
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-gray-600">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-2xl font-bold text-pink-600 mb-4">{service.price}</div>
                  <Button className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
                    Book Service
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-4 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-pink-100 text-pink-700 hover:bg-pink-200 mb-4">Gallery</Badge>
            <h2 className="text-4xl font-bold mb-4">Our Beautiful Work</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See the stunning transformations and happy clients we've had the pleasure to serve
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "beautiful hair transformation",
              "glowing facial treatment result",
              "elegant makeup look",
              "perfect nail art design",
              "bridal makeup transformation",
              "hair coloring result",
              "spa relaxation treatment",
              "professional styling",
            ].map((query, index) => (
              <div key={index} className="relative group overflow-hidden rounded-lg aspect-square">
                <Image
                  src={`/placeholder.svg?height=300&width=300&query=${query}`}
                  alt={`Gallery image ${index + 1}`}
                  width={300}
                  height={300}
                  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-pink-100 text-pink-700 hover:bg-pink-200">About Us</Badge>
              <h2 className="text-4xl font-bold">Your Beauty, Our Passion</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                With over 5 years of experience in the beauty industry, Anjali Beauty has been dedicated to helping our
                clients look and feel their absolute best. Our team of skilled professionals uses only the finest
                products and latest techniques.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Award className="h-6 w-6 text-pink-500" />
                  <span className="text-gray-700">Certified Beauty Professionals</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="h-6 w-6 text-pink-500" />
                  <span className="text-gray-700">500+ Satisfied Clients</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="h-6 w-6 text-pink-500" />
                  <span className="text-gray-700">Premium Quality Products</span>
                </div>
              </div>
              <Button className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
                Learn More About Us
              </Button>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=500"
                alt="Beauty salon interior"
                width={500}
                height={500}
                className="rounded-3xl shadow-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-pink-100 text-pink-700 hover:bg-pink-200 mb-4">Testimonials</Badge>
            <h2 className="text-4xl font-bold mb-4">What Our Clients Say</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                rating: 5,
                text: "Absolutely amazing experience! The staff is so professional and the results exceeded my expectations. I feel like a new person!",
              },
              {
                name: "Emily Davis",
                rating: 5,
                text: "Best beauty parlour in town! The facial treatment was incredible and my skin has never looked better. Highly recommend!",
              },
              {
                name: "Jessica Wilson",
                rating: 5,
                text: "Perfect for my wedding day! The bridal package was worth every penny. I felt like a princess on my special day.",
              },
            ].map((testimonial, index) => (
              <Card key={index} className="border-pink-100">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
                  <div className="font-semibold text-pink-600">- {testimonial.name}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-pink-100 text-pink-700 hover:bg-pink-200 mb-4">Contact Us</Badge>
            <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ready to transform your look? Contact us today to book your appointment
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-pink-100 rounded-full">
                    <Phone className="h-6 w-6 text-pink-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Phone</h3>
                    <p className="text-gray-600">+91 7668231357</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-pink-100 rounded-full">
                    <Mail className="h-6 w-6 text-pink-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <p className="text-gray-600">anjalibharti991197@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-pink-100 rounded-full">
                    <MapPin className="h-6 w-6 text-pink-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Address</h3>
                    <p className="text-gray-600">Shop No 10 Nearby SD Vidya School, Sector 49 Noida 201301</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-pink-100 rounded-full">
                    <Clock className="h-6 w-6 text-pink-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Hours</h3>
                    <p className="text-gray-600">Mon-Sat: 9AM-7PM, Sun: 10AM-5PM</p>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4">
                <Button size="icon" variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50">
                  <Instagram className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50">
                  <Facebook className="h-5 w-5" />
                </Button>
                <Button size="icon" variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50">
                  <Twitter className="h-5 w-5" />
                </Button>
              </div>
            </div>

            <Card className="border-pink-100">
              <CardHeader>
                <CardTitle>Send us a message</CardTitle>
                <CardDescription>We'll get back to you within 24 hours</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="First Name" />
                  <Input placeholder="Last Name" />
                </div>
                <Input placeholder="Email" type="email" />
                <Input placeholder="Phone Number" type="tel" />
                <Textarea placeholder="Message" rows={4} />
                <Button className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
                  Send Message
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Sparkles className="h-8 w-8 text-pink-500" />
                <h3 className="text-2xl font-bold">Anjali Beauty</h3>
              </div>
              <p className="text-gray-400">Your premier destination for beauty and wellness treatments.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Hair Styling</li>
                <li>Facial Treatments</li>
                <li>Makeup</li>
                <li>Nail Care</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="#home">Home</Link>
                </li>
                <li>
                  <Link href="#services">Services</Link>
                </li>
                <li>
                  <Link href="#about">About</Link>
                </li>
                <li>
                  <Link href="#contact">Contact</Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-gray-400">
                <li>+91 7668231357</li>
                <li>anjalibharti991197@gmail.com</li>
                <li>Shop No 10 Nearby SD Vidya School</li>
                <li>Sector 49 Noida 201301</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Anjali Beauty. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
