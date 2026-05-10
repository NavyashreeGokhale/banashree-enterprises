import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';

export function Contact() {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      toast.success('Message sent successfully! We will get back to you soon.');
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="space-y-24">
      {/* Header */}
      <section className="text-center max-w-3xl mx-auto">
        <h2 className="text-5xl font-black tracking-tight text-stone-900 uppercase mb-6">
          Get In <span className="text-orange-500">Touch</span>
        </h2>
        <p className="text-stone-600 text-lg leading-relaxed">
          Have a project in mind? Or need a quote for fabrication work? Contact us today and let's build something strong together.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Info & Map */}
        <div className="space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <ContactInfoItem 
              icon={Phone} 
              title="Call Us" 
              detail="7019785008 | 9353749873" 
              subDetail="Mon-Sat, 9am - 7pm"
            />
            <ContactInfoItem 
              icon={Mail} 
              title="Email Us" 
              detail="ebanashreesite@gmail.com" 
              subDetail="We reply within 24h"
            />
            <ContactInfoItem 
              icon={MapPin} 
              title="Visit Us" 
              detail="Ranebennur, Karnataka" 
              subDetail="Near Main Market Area"
            />
            <ContactInfoItem 
              icon={Clock} 
              title="Working Hours" 
              detail="9:00 AM - 7:00 PM" 
              subDetail="Sunday Closed"
            />
          </div>

           {/* Real Google Maps Integration */}
          <div className="bg-stone-200 h-[450px] w-full relative overflow-hidden shadow-xl border border-stone-200">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3860.49675881189!2d75.6295593!3d14.627719899999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb97fbf4cc13f67%3A0xaadbd43eedbea05a!2sBanashree%20enterprises!5e0!3m2!1sen!2sin!4v1776541831410!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Banashree Enterprises Location"
              className="grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </div>

        {/* Contact Form */}
        <Card className="border-stone-200 shadow-2xl rounded-none">
          <CardHeader className="bg-stone-900 text-stone-50 p-8">
            <CardTitle className="text-2xl font-black uppercase tracking-tight">Send a Message</CardTitle>
            <p className="text-stone-400 text-sm mt-2">Fill out the form below and we'll get back to you shortly.</p>
          </CardHeader>
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="font-bold uppercase text-xs tracking-widest">Full Name</Label>
                  <Input id="name" placeholder="John Doe" required className="rounded-none border-stone-200 focus:ring-orange-500" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="font-bold uppercase text-xs tracking-widest">Phone Number</Label>
                  <Input id="phone" placeholder="+91 00000 00000" required className="rounded-none border-stone-200 focus:ring-orange-500" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="font-bold uppercase text-xs tracking-widest">Email Address</Label>
                <Input id="email" type="email" placeholder="john@example.com" required className="rounded-none border-stone-200 focus:ring-orange-500" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="service" className="font-bold uppercase text-xs tracking-widest">Service Required</Label>
                <select id="service" className="w-full h-10 px-3 py-2 bg-white border border-stone-200 rounded-none text-sm focus:outline-none focus:ring-2 focus:ring-orange-500">
                  <option>Industrial Shed</option>
                  <option>Aluminium Interior</option>
                  <option>Steel Railing</option>
                  <option>Safety Grill</option>
                  <option>Other Fabrication</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message" className="font-bold uppercase text-xs tracking-widest">Your Message</Label>
                <textarea 
                  id="message" 
                  placeholder="Tell us about your project..." 
                  className="w-full min-h-[120px] p-3 border border-stone-200 rounded-none text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>
              <Button 
                type="submit" 
                disabled={submitting}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-6 text-lg font-black rounded-none transition-all"
              >
                {submitting ? 'SENDING...' : 'SEND MESSAGE'} <Send className="ml-2 h-5 w-5" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/917019785008" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all hover:scale-110 group"
      >
        <MessageCircle className="h-8 w-8" />
        <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-stone-900 text-white px-4 py-2 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
}

function ContactInfoItem({ icon: Icon, title, detail, subDetail }: { icon: any, title: string, detail: string, subDetail: string }) {
  return (
    <div className="flex gap-4 p-6 bg-stone-50 border border-stone-100 hover:border-orange-500 transition-colors">
      <div className="bg-stone-900 p-3 h-fit rounded-none">
        <Icon className="h-6 w-6 text-orange-500" />
      </div>
      <div>
        <h4 className="font-bold text-stone-900 uppercase text-xs tracking-widest mb-1">{title}</h4>
        <p className="text-lg font-black text-stone-900">{detail}</p>
        <p className="text-xs text-stone-500">{subDetail}</p>
      </div>
    </div>
  );
}
