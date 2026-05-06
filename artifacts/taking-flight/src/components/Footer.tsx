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
              <li><a href="#about" className="hover:text-primary transition-colors">About</a></li>
              <li><a href="#ventures" className="hover:text-primary transition-colors">Ventures</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#process" className="hover:text-primary transition-colors">Process</a></li>
              <li><a href="#insights" className="hover:text-primary transition-colors">Insights</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-foreground font-medium mb-6">Contact</h4>
            <ul className="flex flex-col gap-4 text-sm text-muted-foreground">
              <li><a href="mailto:hello@takingflight.com.au" className="hover:text-primary transition-colors">hello@takingflight.com.au</a></li>
              <li>Northern Rivers, NSW<br/>Australia</li>
              <li className="mt-2">
                <a href="#" className="text-foreground hover:text-primary font-medium transition-colors underline underline-offset-4 decoration-white/20">
                  LinkedIn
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
