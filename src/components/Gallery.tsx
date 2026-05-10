import React, { useState, useEffect } from 'react';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'motion/react';
import { Hammer } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
}

export function Gallery() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const sampleProjects: Project[] = [
    {
      id: '1',
      title: 'Industrial Warehouse Shed',
      description: 'Large-scale industrial shed fabrication with heavy-duty structural steel and ventilated roofing.',
      category: 'Shed Work',
      imageUrl: '/gallery/shed_industrial.webp'
    },
    {
      id: '2',
      title: 'Modern Modular Kitchen (Green)',
      description: 'Premium aluminium modular kitchen with a sleek green finish. Termite-proof and water-resistant.',
      category: 'Aluminium Interior',
      imageUrl: '/gallery/kitchen_green.webp'
    },
    {
      id: '3',
      title: 'Designer Wardrobe & Loft',
      description: 'Custom aluminium wardrobe with integrated loft storage, finished in a rich wood-grain texture.',
      category: 'Aluminium Interior',
      imageUrl: '/gallery/wardrobe_loft.webp'
    },
    {
      id: '4',
      title: 'Wooden Finish Sliding Gate',
      description: 'Heavy-duty metal sliding gate with a premium wood-finish paneling for a modern aesthetic.',
      category: 'Gates & Grills',
      imageUrl: '/gallery/gate_sliding.webp'
    },
    {
      id: '5',
      title: 'SS Balcony Railing',
      description: 'High-grade SS 304 balcony railings with horizontal bars for safety and a clean look.',
      category: 'Railings',
      imageUrl: '/gallery/railing_balcony.webp'
    },
    {
      id: '6',
      title: 'Blue Terrace Roofing',
      description: 'Durable blue-coated metal roofing for residential terrace protection and car parking.',
      category: 'Shed Work',
      imageUrl: '/gallery/shed_blue_roof.webp'
    },
    {
      id: '7',
      title: 'SS Temple Railing',
      description: 'Intricate stainless steel railing work for religious spaces, ensuring durability and shine.',
      category: 'Railings',
      imageUrl: '/gallery/railing_temple.webp'
    },
    {
      id: '8',
      title: 'SS Safety Grill Gate',
      description: 'Robust stainless steel safety grill gate for enhanced security with a decorative touch.',
      category: 'Gates & Grills',
      imageUrl: '/gallery/grill_gate.webp'
    },
    {
      id: '9',
      title: 'Blue Modular Kitchen',
      description: 'Vibrant blue aluminium kitchen cabinets with high-gloss finish and soft-close hardware.',
      category: 'Aluminium Interior',
      imageUrl: '/gallery/kitchen_blue.webp'
    },
    {
      id: '10',
      title: 'Modern Blue Wardrobe',
      description: 'Contemporary deep blue wardrobe design with custom handles and ample storage space.',
      category: 'Aluminium Interior',
      imageUrl: '/gallery/wardrobe_blue.webp'
    },
    {
      id: '11',
      title: 'Factory Shed Interior',
      description: 'Internal structural view of a large-span industrial shed showing trusses and purlins.',
      category: 'Shed Work',
      imageUrl: '/gallery/shed_interior.webp'
    },
    {
      id: '12',
      title: 'Shed Entrance Construction',
      description: 'Heavy-duty structural framework for a commercial building entrance.',
      category: 'Shed Work',
      imageUrl: '/gallery/shed_entrance.webp'
    },
    {
      id: '13',
      title: 'SS Staircase Railing',
      description: 'Elegant stainless steel railing for internal staircases, combining safety with modern design.',
      category: 'Railings',
      imageUrl: '/gallery/railing_stairs.webp'
    },
    {
      id: '14',
      title: 'Red Terrace Shed',
      description: 'Protective roofing solutions for residential terraces with durable powder-coated sheets.',
      category: 'Shed Work',
      imageUrl: '/gallery/shed_terrace.webp'
    },
    {
      id: '15',
      title: 'Modern Minimalist Kitchen',
      description: 'Sleek, minimalist aluminium kitchen design in a modern blue-grey palette.',
      category: 'Aluminium Interior',
      imageUrl: '/gallery/kitchen_modern.webp'
    },
    {
      id: '16',
      title: 'Compact Utility Shed',
      description: 'Specialized small-scale roofing and shed work for utility areas.',
      category: 'Shed Work',
      imageUrl: '/gallery/shed_small.webp'
    }
  ];

  useEffect(() => {
    const q = query(collection(db, 'projects'), orderBy('title', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const projectsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as any[];
      
      const formattedData = projectsData.map(p => ({
        id: p.id,
        title: p.title,
        description: p.description,
        category: p.category,
        imageUrl: p.images?.[0] || `https://picsum.photos/seed/${p.id}/800/600`
      }));

      setProjects(formattedData.length > 0 ? formattedData : sampleProjects);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'projects');
      setProjects(sampleProjects);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-16">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-5xl font-black tracking-tight text-stone-900 uppercase mb-6">
          Our <span className="text-orange-500">Portfolio</span>
        </h2>
        <p className="text-stone-600 text-lg leading-relaxed">
          Explore our completed projects across Karnataka. We take pride in our precision and the durability of our fabrication work.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="overflow-hidden border-stone-200 hover:border-orange-500 transition-all group rounded-none h-full flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-orange-500 text-white border-none font-bold uppercase tracking-widest text-[10px]">
                    {project.category}
                  </Badge>
                </div>
              </div>
              <CardHeader className="bg-white">
                <CardTitle className="text-xl font-black uppercase tracking-tight text-stone-900">{project.title}</CardTitle>
              </CardHeader>
              <CardContent className="bg-white flex-grow">
                <p className="text-stone-500 text-sm leading-relaxed">{project.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Featured Section */}
      <section className="bg-stone-900 -mx-4 sm:-mx-6 lg:-mx-8 py-24 text-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <Badge className="bg-orange-500 text-white border-none px-4 py-1 text-xs font-bold uppercase tracking-widest">
                Why Our Work Stands Out
              </Badge>
              <h3 className="text-4xl font-black tracking-tight uppercase">
                Built for <span className="text-orange-500">Strength</span>,<br />
                Designed for <span className="text-orange-500">Life</span>.
              </h3>
              <div className="space-y-6">
                <FeatureItem 
                  title="Premium Materials" 
                  description="We source only the highest grade aluminium and steel for our projects." 
                />
                <FeatureItem 
                  title="Precision Fabrication" 
                  description="Our welding and cutting processes follow strict quality standards." 
                />
                <FeatureItem 
                  title="Custom Solutions" 
                  description="Every project is tailored to the specific needs and site conditions of our clients." 
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070&auto=format&fit=crop" 
                alt="Work 1" 
                className="w-full h-64 object-cover grayscale hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              <img 
                src='/gallery/kitchen_modern.webp' 
                alt="Work 2" 
                className="w-full h-64 object-cover grayscale hover:grayscale-0 transition-all duration-500 mt-8"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureItem({ title, description }: { title: string, description: string }) {
  return (
    <div className="flex gap-4">
      <div className="bg-orange-500/10 p-2 h-fit">
        <div className="w-2 h-2 bg-orange-500 rounded-full" />
      </div>
      <div>
        <h4 className="font-bold text-stone-50 uppercase text-sm tracking-widest mb-1">{title}</h4>
        <p className="text-stone-400 text-sm">{description}</p>
      </div>
    </div>
  );
}
