import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-rvu-navy border-t border-rvu-gold/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-display font-bold text-rvu-gold mb-4">
              RVU Fest
            </h3>
            <p className="text-rvu-muted-gray text-sm">
              Annual festival of RV University
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-display font-semibold text-rvu-gold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/events" className="text-rvu-muted-gray hover:text-rvu-gold transition-colors text-sm">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-rvu-muted-gray hover:text-rvu-gold transition-colors text-sm">
                  Register
                </Link>
              </li>
              <li>
                <Link href="/tickets" className="text-rvu-muted-gray hover:text-rvu-gold transition-colors text-sm">
                  My Tickets
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-display font-semibold text-rvu-gold mb-4">
              Contact
            </h4>
            <p className="text-rvu-muted-gray text-sm mb-2">
              RV University
            </p>
            <p className="text-rvu-muted-gray text-sm">
              Email: fest@rvu.edu.in
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-rvu-gold/20 text-center">
          <p className="text-rvu-muted-gray text-sm">
            © {new Date().getFullYear()} RV University. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
