import PDFDropzone from "@/components/PDFDropzone";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  BarChart3, 
  Check, 
  CloudUpload, 
  FileText, 
  History, 
  LayoutDashboard, 
  ShieldCheck, 
  Sparkles, 
  Zap 
} from "lucide-react";
import Link from "next/link";
import React from "react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden bg-gradient-to-b from-blue-50/50 to-white dark:from-gray-900 dark:to-black">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

        <div className="container relative px-4 mx-auto">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6 dark:bg-blue-900/30 dark:text-blue-400">
              <Sparkles className="w-4 h-4 mr-2" />
              AI-Powered Financial Intelligence
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 font-mono">
              Intelligence <span className="text-blue-600">Receipt</span> Scanning
            </h1>
            
            <p className="text-xl text-gray-600 mb-10 max-w-2xl leading-relaxed dark:text-gray-400">
              Scan, analyze, and organize your receipts with AI-powered precision. 
              Save time and gain real-time insights from your business expenses.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <Link href="/receipts">
                <Button size="lg" className="h-12 px-8 text-base bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/25">
                  Get Started Free <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="#how-it-works">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-white/50 backdrop-blur-sm">
                  How it works
                </Button>
              </Link>
            </div>

            {/* Dropzone Container */}
            <div className="w-full max-w-3xl transform transition-all duration-700 ease-out translate-y-0 opacity-100">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative bg-white dark:bg-gray-950 rounded-xl border border-gray-200 dark:border-gray-800 shadow-2xl p-2 md:p-4">
                   <PDFDropzone />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 border-y border-gray-100 bg-gray-50/50 dark:bg-gray-900/50 dark:border-gray-800">
        <div className="container px-4 mx-auto">
          <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-widest mb-8">
            Empowering professionals across the globe
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all">
            <div className="text-2xl font-bold font-mono">FINTECH</div>
            <div className="text-2xl font-bold font-mono">AGENCY</div>
            <div className="text-2xl font-bold font-mono">SOLOPRENEUR</div>
            <div className="text-2xl font-bold font-mono">LOGISTICS</div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-24 bg-white dark:bg-black">
        <div className="container px-4 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-mono">Workflow in Seconds</h2>
            <p className="text-gray-600 dark:text-gray-400">Our seamless process takes the friction out of expense management.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connection Line (Desktop) */}
            <div className="hidden md:block absolute top-24 left-1/4 right-1/4 h-0.5 border-t-2 border-dashed border-gray-200 dark:border-gray-800 -z-0"></div>
            
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center text-white mb-6 shadow-xl">
                <CloudUpload className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">1. Upload</h3>
              <p className="text-gray-600 dark:text-gray-400">Drag and drop your PDF receipts into the secure scanner.</p>
            </div>

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-blue-500 flex items-center justify-center text-white mb-6 shadow-xl">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">2. AI Extract</h3>
              <p className="text-gray-600 dark:text-gray-400">Our neural engine identifies merchants, dates, and amounts instantly.</p>
            </div>

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-blue-400 flex items-center justify-center text-white mb-6 shadow-xl">
                <LayoutDashboard className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">3. Organize</h3>
              <p className="text-gray-600 dark:text-gray-400">View your receipts in a clean dashboard with smart categories.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-gray-50 dark:bg-gray-900/50">
        <div className="container px-4 mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-mono">Built for Precision</h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg">Powerful features designed to automate your financial documentation without errors.</p>
            </div>
            <Link href="/receipts">
              <Button variant="link" className="text-blue-600 p-0 h-auto">View all features <ArrowRight className="ml-2 w-4 h-4" /></Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: FileText, title: "PDF Extraction", desc: "Native support for multi-page PDF documents." },
              { icon: ShieldCheck, title: "Secure Storage", desc: "Enterprise-grade encryption for all your financial data." },
              { icon: BarChart3, title: "Insights", desc: "Visual spending trends and smart categorization." },
              { icon: History, title: "History", desc: "Never lose a receipt with our persistent cloud database." }
            ].map((feature, idx) => (
              <div key={idx} className="p-8 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-blue-500 transition-colors">
                <feature.icon className="w-10 h-10 text-blue-600 mb-6" />
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-500 dark:text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-white dark:bg-black">
        <div className="container px-4 mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 font-mono">Simple, Transparent Pricing</h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { name: "Free", price: "0", scans: "2", features: ["Basic extraction", "7-day history"] },
              { name: "Starter", price: "4.99", scans: "50", features: ["Advanced extraction", "30-day history", "Email support"], popular: false },
              { name: "Pro", price: "9.99", scans: "200", features: ["Unlimited history", "Batch processing", "Priority support"], popular: true }
            ].map((plan, idx) => (
              <div key={idx} className={`relative flex flex-col p-8 rounded-3xl border ${plan.popular ? 'border-blue-600 bg-blue-50/10 scale-105' : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950'}`}>
                {plan.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-blue-600 text-white text-sm font-bold rounded-full">
                    MOST POPULAR
                  </span>
                )}
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  <span className="text-gray-500">/mo</span>
                </div>
                <ul className="space-y-4 mb-8 text-left flex-1">
                  <li className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-blue-600" />
                    <span><strong>{plan.scans}</strong> scans / month</span>
                  </li>
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-blue-600" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/manage-plan">
                  <Button className="w-full h-11" variant={plan.popular ? 'default' : 'outline'}>
                    {plan.price === "0" ? "Get Started" : "Choose Plan"}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 py-16">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <h2 className="text-2xl font-bold mb-4 font-mono">Expensio</h2>
              <p className="text-gray-500 max-w-sm">The world&apos;s most intelligent receipt scanning platform for modern professionals.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4 uppercase text-xs tracking-wider text-gray-400">Product</h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li><Link href="#features" className="hover:text-blue-600 transition">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-blue-600 transition">Pricing</Link></li>
                <li><Link href="/receipts" className="hover:text-blue-600 transition">My Receipts</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 uppercase text-xs tracking-wider text-gray-400">Company</h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li><Link href="/about" className="hover:text-blue-600 transition">About</Link></li>
                <li><Link href="/contact" className="hover:text-blue-600 transition">Contact</Link></li>
                <li><Link href="/privacy" className="hover:text-blue-600 transition">Privacy</Link></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500">
            <p>© {new Date().getFullYear()} Expensio AI. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="#" className="hover:text-blue-600 transition">Twitter</Link>
              <Link href="#" className="hover:text-blue-600 transition">GitHub</Link>
              <Link href="#" className="hover:text-blue-600 transition">LinkedIn</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
