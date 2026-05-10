import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Award, Users, Target, Heart, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export function About() {
  return (
    <div className="space-y-24">
      {/* Header */}
      <section className="text-center max-w-3xl mx-auto">
        <h2 className="text-5xl font-black tracking-tight text-stone-900 uppercase mb-6">
          Crafting Strength <span className="text-orange-500">Since 2014</span>
        </h2>
        <p className="text-stone-600 text-lg leading-relaxed">
          Banashree Enterprises is a premier fabrication firm based in Ranebennur, Karnataka. We specialize in transforming raw metal into durable, functional, and aesthetic structures for a wide range of applications.
        </p>
      </section>

      {/* Story Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-3xl font-bold text-stone-900">Our Story</h3>
            <p className="text-stone-600 leading-relaxed">
              Founded by Mallesh Malagi, Banashree Enterprises started as a small workshop with a single mission: to provide the people of Ranebennur with metal works that don't just look good but last for generations. 
            </p>
            <p className="text-stone-600 leading-relaxed">
              Over the last decade, we have grown from a local workshop into a trusted name for industrial and residential fabrication. Our journey has been defined by a relentless focus on quality, precision, and customer satisfaction.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-stone-50 p-6 border-l-4 border-orange-500">
              <h4 className="font-bold text-stone-900 mb-2">Our Mission</h4>
              <p className="text-sm text-stone-500">To deliver superior fabrication solutions that exceed client expectations through innovation and craftsmanship.</p>
            </div>
            <div className="bg-stone-50 p-6 border-l-4 border-stone-900">
              <h4 className="font-bold text-stone-900 mb-2">Our Vision</h4>
              <p className="text-sm text-stone-500">To be the most reliable and sought-after metal fabrication partner in Karnataka, known for our integrity and quality.</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070&auto=format&fit=crop" 
            alt="Workshop" 
            className="w-full h-[500px] object-cover rounded-none shadow-2xl"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-orange-500/10 -z-10" />
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-stone-900 -mx-4 sm:-mx-6 lg:-mx-8 py-24 text-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black tracking-tight uppercase mb-4">
              Why Choose <span className="text-orange-500">Us?</span>
            </h2>
            <p className="text-stone-400 max-w-2xl mx-auto">
              We don't just build structures; we build relationships based on trust and quality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <ValueCard 
              icon={Shield} 
              title="Unmatched Durability" 
              description="Our structures are built to withstand the harshest weather conditions and heavy usage." 
            />
            <ValueCard 
              icon={Award} 
              title="Expert Craftsmanship" 
              description="Our team of skilled welders and designers bring years of experience to every project." 
            />
            <ValueCard 
              icon={Heart} 
              title="Affordable Pricing" 
              description="We provide high-quality solutions at competitive prices without compromising on materials." 
            />
          </div>
        </div>
      </section>

      {/* Team/Founder Section */}
      <section className="max-w-4xl mx-auto text-center space-y-8">
        <div className="inline-block p-2 bg-orange-100 rounded-full mb-4">
          <Users className="h-8 w-8 text-orange-500" />
        </div>
        <h2 className="text-4xl font-black text-stone-900 uppercase">Meet the Founder</h2>
        <div className="bg-stone-50 p-12 border border-stone-200 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-stone-900 rounded-full flex items-center justify-center border-4 border-white">
            <span className="text-orange-500 text-3xl font-black">MM</span>
          </div>
          <div className="pt-8">
            <h3 className="text-2xl font-bold text-stone-900 mb-2">Mallesh Malagi</h3>
            <p className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-6">Proprietor & Chief Fabricator</p>
            <p className="text-stone-600 italic leading-relaxed max-w-2xl mx-auto">
              "At Banashree Enterprises, we believe that every project, whether a small window grill or a massive industrial shed, deserves the same level of attention and precision. Our goal is to provide solutions that make our clients' lives safer and more comfortable."
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function ValueCard({ icon: Icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <div className="space-y-4 text-center">
      <div className="mx-auto w-16 h-16 bg-stone-800 flex items-center justify-center rounded-2xl group-hover:bg-orange-500 transition-colors">
        <Icon className="h-8 w-8 text-orange-500" />
      </div>
      <h4 className="text-xl font-bold">{title}</h4>
      <p className="text-stone-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
