import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Hammer, Shield, Clock, Award, ArrowRight, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeProps {
  onViewChange: (view: string) => void;
}

export function Home({ onViewChange }: HomeProps) {
  return (
    <div className="space-y-24 -mt-8">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden -mx-4 sm:-mx-6 lg:-mx-8">
        <div className="absolute inset-0 z-0">
          <img
            src="/gallery/shed_industrial.webp"
            alt="Fabrication Work"
            className="w-full h-full object-cover brightness-[0.3]"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070&auto=format&fit=crop";
            }}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950 to-transparent opacity-80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-stone-50">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <Badge className="bg-orange-500 text-white mb-6 px-4 py-1 text-sm font-bold uppercase tracking-widest border-none">
              Expert Metal Fabrication
            </Badge>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 leading-[0.9]">
              FABRICATIONS &<br />
              <span className="text-orange-500">ENGINEERING WORKS.</span>
            </h1>
            <p className="text-lg md:text-xl text-stone-300 mb-10 leading-relaxed font-medium">
              Banashree Enterprises specializes in high-quality fabrication and engineering works for residential, commercial, and industrial clients in Ranebennur and across Karnataka.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                onClick={() => onViewChange('services')}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-6 text-lg font-bold rounded-none transition-all hover:translate-x-1"
              >
                Our Services <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                onClick={() => onViewChange('contact')}
                variant="outline"
                className="border-stone-50 text-stone-50 hover:bg-stone-50 hover:text-stone-950 px-8 py-6 text-lg font-bold rounded-none"
              >
                Get a Quote
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-orange-500 -z-10" />
            <img 
              src="/gallery/Fabrication&Interior.webp" 
              alt="About Banashree" 
              className="w-full h-[500px] object-cover shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1513828583688-c52646db42da?q=80&w=2070&auto=format&fit=crop";
              }}
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -right-8 bg-stone-900 text-stone-50 p-8 hidden md:block">
              <p className="text-4xl font-black text-orange-500">10+</p>
              <p className="text-xs uppercase tracking-widest font-bold">Years of Excellence</p>
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-4xl font-black tracking-tight text-stone-900 uppercase">
              Precision in Every <span className="text-orange-500">Weld</span>
            </h2>
            <p className="text-stone-600 text-lg leading-relaxed">
              Founded by Mallesh Malagi, Banashree Enterprises has built a reputation for durability and excellence in Ranebennur. We combine traditional craftsmanship with modern technology to deliver metal solutions that stand the test of time.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="flex gap-4">
                <div className="bg-stone-100 p-3 h-fit rounded-lg">
                  <Shield className="h-6 w-6 text-orange-500" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900">Quality Guaranteed</h4>
                  <p className="text-sm text-stone-500">We use only high-grade materials for all projects.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-stone-100 p-3 h-fit rounded-lg">
                  <Clock className="h-6 w-6 text-orange-500" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900">Timely Delivery</h4>
                  <p className="text-sm text-stone-500">We respect your timelines and project deadlines.</p>
                </div>
              </div>
            </div>
            <Button 
              variant="link" 
              onClick={() => onViewChange('about')}
              className="text-orange-500 font-bold p-0 flex items-center gap-2 hover:gap-3 transition-all"
            >
              LEARN MORE ABOUT US <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Priority Services Preview */}
      <section className="bg-stone-100 -mx-4 sm:-mx-6 lg:-mx-8 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black tracking-tight text-stone-900 uppercase mb-4">
              Our <span className="text-orange-500">Specializations</span>
            </h2>
            <p className="text-stone-500 max-w-2xl mx-auto">
              While we handle all types of metal works, we take pride in our industry-leading expertise in aluminium interiors and industrial shed works.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white p-8 shadow-xl border-t-4 border-orange-500"
            >
              <div className="bg-stone-900 w-16 h-16 flex items-center justify-center mb-6">
                <Hammer className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Aluminium Interior Designs</h3>
              <p className="text-stone-600 mb-6">
                Modern, lightweight, and durable aluminium partitions, windows, and custom interior solutions for homes and offices.
              </p>
              <Button 
                onClick={() => onViewChange('services')}
                variant="outline" 
                className="border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white rounded-none font-bold"
              >
                View Details
              </Button>
            </motion.div>

            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white p-8 shadow-xl border-t-4 border-stone-900"
            >
              <div className="bg-orange-500 w-16 h-16 flex items-center justify-center mb-6">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Industrial & Residential Sheds</h3>
              <p className="text-stone-600 mb-6">
                Robust and weather-resistant shed fabrication for factories, warehouses, and residential parking or terrace areas.
              </p>
              <Button 
                onClick={() => onViewChange('services')}
                variant="outline" 
                className="border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white rounded-none font-bold"
              >
                View Details
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="bg-stone-900 rounded-none p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500 opacity-10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <h2 className="text-4xl font-black text-stone-50 mb-6 relative z-10">READY TO START YOUR PROJECT?</h2>
          <p className="text-stone-400 mb-10 max-w-2xl mx-auto relative z-10">
            Get in touch with us today for a free consultation and quote. We provide customized metal solutions tailored to your specific needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4 relative z-10">
            <Button 
              onClick={() => onViewChange('contact')}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-6 text-lg font-bold rounded-none"
            >
              Contact Us Now
            </Button>
            <a 
              href="https://wa.me/917019785008" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg font-bold rounded-none flex items-center gap-2"
            >
              <MessageCircle className="h-5 w-5" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
