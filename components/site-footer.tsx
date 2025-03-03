import Link from "next/link"
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react"

const expertiseDomains = [
  { name: "Development", href: "/expertise/development" },
  { name: "Marketing", href: "/expertise/marketing" },
  { name: "Business", href: "/expertise/business" },
  { name: "Design", href: "/expertise/design" },
  { name: "Technology", href: "/expertise/technology" },
  { name: "Management", href: "/expertise/management" },
]

const solutions = [
  { name: "Webinar Software", href: "/solutions/software" },
  { name: "Visibility & Reputation", href: "/solutions/visibility" },
  { name: "Lead Generation", href: "/solutions/leads" },
  { name: "Schedule a Demo", href: "/demo" },
]

const about = [
  { name: "About Us", href: "/about" },
  { name: "Our Solutions", href: "/solutions" },
  { name: "FAQ", href: "/faq" },
  { name: "Blog", href: "/blog" },
  { name: "Careers", href: "/careers" },
]

export function SiteFooter() {
  return (
    <footer className="bg-gradient-to-r from-primary to-secondary dark:from-white dark:to-white/80 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-white">WebinarPlatform</span>
            </Link>
            <div className="mt-4 flex space-x-4">
              <a href="#" className="hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Expertise Domains</h3>
            <ul className="space-y-2">
              {expertiseDomains.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Our Solutions</h3>
            <ul className="space-y-2">
              {solutions.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">About Us</h3>
            <ul className="space-y-2">
              {about.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm">© {new Date().getFullYear()} WebinarPlatform. All rights reserved.</p>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/cookies" className="hover:text-white transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

