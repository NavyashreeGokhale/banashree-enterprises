import React from 'react';
import { signInWithGoogle } from '../firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LogIn, Hammer } from 'lucide-react';
import { toast } from 'sonner';

interface AuthProps {
  onAuthSuccess: () => void;
}

export function Auth({ onAuthSuccess }: AuthProps) {
  const handleLogin = async () => {
    try {
      await signInWithGoogle();
      toast.success('Successfully logged in!');
      onAuthSuccess();
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Failed to login. Please try again.');
    }
  };

  return (
    <div className="flex items-center justify-center py-12">
      <Card className="w-full max-w-md border-stone-200 shadow-xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-stone-900 rounded-full">
              <Hammer className="h-8 w-8 text-orange-500" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-stone-900">Banashree Enterprise</CardTitle>
          <CardDescription className="text-stone-500">
            Sign in to manage inventory, orders, and projects.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Button 
            onClick={handleLogin}
            className="w-full bg-stone-900 hover:bg-stone-800 text-white flex items-center gap-2 h-12"
          >
            <LogIn className="h-5 w-5" />
            Sign in with Google
          </Button>
          <p className="text-xs text-center text-stone-400 mt-4">
            Access restricted to authorized personnel. Public users can view the gallery without signing in.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
