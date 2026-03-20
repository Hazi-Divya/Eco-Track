import { Leaf, Twitter, Github, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Leaf className="text-primary h-6 w-6" />
              </div>
              <span className="text-xl font-heading font-bold text-text-dark">EcoTrack</span>
            </div>
            <p className="text-text-light text-sm">
              Empowering individuals to monitor and reduce their carbon footprint for a sustainable future.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-text-dark mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-text-light">
              <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">How it works</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-text-dark mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-text-light">
              <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-text-dark mb-4">Connect</h4>
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-text-light">
          <p>© {new Date().getFullYear()} EcoTrack. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-text-dark">Privacy Policy</a>
            <a href="#" className="hover:text-text-dark">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
