import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Warehouse, 
  DoorOpen, 
  Fence, 
  Grid, 
  Layers, 
  Layout, 
  Hammer, 
  Construction,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';

export function Services() {
  const services = [
    {
      id: 'sheds',
      title: 'Industrial & Residential Sheds',
      description: 'Custom-designed sheds for factories, warehouses, and residential terrace areas. Built with high-grade steel and weather-resistant roofing.',
      icon: Warehouse,
      priority: true,
      features: ['Factory Sheds', 'Warehouse Roofing', 'Parking Sheds', 'Terrace Sheds']
    },
    {
      id: 'aluminium-interior',
      title: 'Aluminium Interior Designs',
      description: 'Modern and aesthetic aluminium solutions for your interiors. Durable, termite-proof, and highly customizable.',
      icon: Layout,
      priority: true,
      features: ['Kitchen Cabinets', 'Wardrobes', 'Office Partitions', 'Wall Paneling']
    },
    {
      id: 'shutters',
      title: 'Shutters & Rolling Doors',
      description: 'High-security rolling shutters for shops, garages, and industrial units. Smooth operation and robust build.',
      icon: DoorOpen,
      features: ['Rolling Shutters', 'Shop Shutters', 'Automatic Shutters', 'Perforated Shutters']
    },
    {
      id: 'railings',
      title: 'Steel & SS Railings',
      description: 'Elegant and strong railings for balconies, staircases, and terraces. Available in Steel, Stainless Steel, and Designer patterns.',
      icon: Fence,
      features: ['SS 304 Railings', 'Glass Railings', 'Designer Steel Railings', 'Balcony Safety']
    },
    {
      id: 'grills',
      title: 'Safety Grills',
      description: 'Aesthetic yet strong safety grills for windows and doors. Custom designs to match your building architecture.',
      icon: Grid,
      features: ['Window Grills', 'Door Safety Gates', 'Collapsible Gates', 'Ornamental Grills']
    },
    {
      id: 'aluminium-works',
      title: 'Aluminium Works & Partitions',
      description: 'Professional aluminium fabrication for commercial and residential spaces. Lightweight and maintenance-free.',
      icon: Layers,
      features: ['Aluminium Windows', 'Office Partitions', 'Glass Partitions', 'Aluminium Doors']
    },
    {
      id: 'windows',
      title: 'Windows (Aluminium & Metal)',
      description: 'High-quality window fabrication using premium aluminium profiles and metal frames for durability and style.',
      icon: Construction,
      features: ['Sliding Windows', 'Openable Windows', 'Fixed Windows', 'Ventilators']
    },
    {
      id: 'iron-works',
      title: 'Iron Fabrication Works',
      description: 'All types of custom iron fabrication including gates, trusses, and structural supports.',
      icon: Hammer,
      features: ['Main Gates', 'Truss Works', 'Iron Furniture', 'Structural Support']
    }
  ];

  return (
    <div className="space-y-24">
      {/* Header */}
      <section className="text-center max-w-3xl mx-auto">
        <h2 className="text-5xl font-black tracking-tight text-stone-900 uppercase mb-6">
          Our <span className="text-orange-500">Expertise</span>
        </h2>
        <p className="text-stone-600 text-lg leading-relaxed">
          From massive industrial sheds to intricate aluminium interior designs, we provide a comprehensive range of fabrication services tailored to your needs.
        </p>
      </section>

      {/* Priority Services */}
      <section className="space-y-12">
        <div className="flex items-center gap-4">
          <div className="h-1 w-12 bg-orange-500" />
          <h3 className="text-2xl font-black uppercase tracking-widest text-stone-900">Core Specializations</h3>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.filter(s => s.priority).map((service) => (
            <motion.div 
              key={service.id}
              whileHover={{ scale: 1.02 }}
              className="bg-stone-900 text-stone-50 p-10 flex flex-col md:flex-row gap-8 items-start relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700" />
              <div className="bg-orange-500 p-4 rounded-none shrink-0">
                <service.icon className="h-10 w-10 text-white" />
              </div>
              <div className="space-y-6">
                <h4 className="text-3xl font-bold">{service.title}</h4>
                <p className="text-stone-400 leading-relaxed">{service.description}</p>
                <div className="grid grid-cols-2 gap-3">
                  {service.features.map(f => (
                    <div key={f} className="flex items-center gap-2 text-sm text-stone-300">
                      <CheckCircle2 className="h-4 w-4 text-orange-500" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Other Services Grid */}
      <section className="space-y-12">
        <div className="flex items-center gap-4">
          <div className="h-1 w-12 bg-stone-900" />
          <h3 className="text-2xl font-black uppercase tracking-widest text-stone-900">Other Services</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.filter(s => !s.priority).map((service) => (
            <Card key={service.id} className="border-stone-200 hover:border-orange-500 transition-all group rounded-none shadow-sm hover:shadow-xl">
              <CardHeader>
                <div className="bg-stone-100 w-12 h-12 flex items-center justify-center mb-4 group-hover:bg-orange-500 transition-colors">
                  <service.icon className="h-6 w-6 text-stone-900 group-hover:text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-stone-900">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-stone-500 text-sm leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs font-medium text-stone-600">
                      <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                      {f}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-stone-50 p-12 md:p-20 text-center space-y-12">
        <h3 className="text-3xl font-black text-stone-900 uppercase">Our Working Process</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <ProcessStep number="01" title="Consultation" description="We discuss your requirements and site conditions." />
          <ProcessStep number="02" title="Design & Quote" description="We provide custom designs and a transparent estimate." />
          <ProcessStep number="03" title="Fabrication" description="Our experts craft your solution with precision." />
          <ProcessStep number="04" title="Installation" description="Professional setup at your site for a perfect finish." />
        </div>
      </section>
    </div>
  );
}

function ProcessStep({ number, title, description }: { number: string, title: string, description: string }) {
  return (
    <div className="space-y-4 relative">
      <div className="text-6xl font-black text-stone-200 absolute -top-8 left-1/2 -translate-x-1/2 -z-0">{number}</div>
      <div className="relative z-10">
        <h4 className="text-xl font-bold text-stone-900 mb-2">{title}</h4>
        <p className="text-stone-500 text-sm">{description}</p>
      </div>
    </div>
  );
}
