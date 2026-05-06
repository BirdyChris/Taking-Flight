import logoImg from "@assets/TF_Website_header_footer_image_1778033942968.png";

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8 mb-16">
          <div className="md:col-span-2">
            <a href="#" className="inline-block mb-6">
              <img
                src={logoImg}
                alt="Taking Flight"
                className="h-20 w-auto mix-blend-screen"
              />
            </a>
            <p className="text-muted-foreground max-w-sm leading-relaxed text-sm">
              Boutique founder advisory studio providing strategic clarity and hands-on support for ventures scaling what's next.
            </p>
          </div>
          
          <div>
            <h4 className="text-foreground font-medium mb-6">Navigation</h4>
            <ul className="flex flex-col gap-4 text-sm text-muted-foreground">
              <li><a href="/#about" className="hover:text-primary transition-colors">About</a></li>
              <li><a href="/#ventures" className="hover:text-primary transition-colors">Ventures</a></li>
              <li><a href="/#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="/#process" className="hover:text-primary transition-colors">Process</a></li>
              <li><a href="/#insights" className="hover:text-primary transition-colors">Insights</a></li>
              <li><a href="/contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-foreground font-medium mb-6">Contact</h4>
            <ul className="flex flex-col gap-4 text-sm text-muted-foreground">
              <li><a href="mailto:hello@takingflight.com.au" className="hover:text-primary transition-colors">hello@takingflight.com.au</a></li>
              <li>Lennox Head NSW 2478<br/>Australia</li>
              <li className="mt-2">
                <a
                  href="https://www.linkedin.com/company/taking-flight-australia/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors font-medium"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  Taking Flight
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Taking Flight. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
