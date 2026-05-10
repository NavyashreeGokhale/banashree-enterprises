import React, { useState, useEffect } from 'react';
import { db, handleFirestoreError, OperationType, auth } from '../firebase';
import { collection, onSnapshot, query, orderBy, addDoc, serverTimestamp } from 'firebase/firestore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Star, MessageSquare, Send } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'motion/react';

interface Review {
  id: string;
  clientName: string;
  rating: number;
  comment: string;
  createdAt: any;
}

export function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [newReview, setNewReview] = useState({ clientName: '', rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'reviews'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const reviewsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Review[];
      setReviews(reviewsData);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'reviews');
    });

    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) {
      toast.error('Please login to leave a review.');
      return;
    }
    if (!newReview.clientName || !newReview.comment) {
      toast.error('Please fill in all fields.');
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'reviews'), {
        ...newReview,
        createdAt: serverTimestamp()
      });
      toast.success('Thank you for your review!');
      setNewReview({ clientName: '', rating: 5, comment: '' });
    } catch (error) {
      console.error('Error adding review:', error);
      toast.error('Failed to post review.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading reviews...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-stone-900 mb-4">Client Testimonials</h2>
        <p className="text-stone-600">Hear what our clients have to say about our work and service.</p>
      </div>

      {/* Review Form */}
      <Card className="border-stone-200 shadow-sm bg-stone-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <MessageSquare className="h-5 w-5 text-orange-500" />
            Leave a Review
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Your Name</Label>
                <Input
                  id="name"
                  value={newReview.clientName}
                  onChange={(e) => setNewReview({ ...newReview, clientName: e.target.value })}
                  placeholder="John Doe"
                  className="bg-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="rating">Rating (1-5)</Label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewReview({ ...newReview, rating: star })}
                      className={`p-1 transition-colors ${newReview.rating >= star ? 'text-orange-500' : 'text-stone-300'}`}
                    >
                      <Star className="h-6 w-6 fill-current" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="comment">Your Feedback</Label>
              <textarea
                id="comment"
                value={newReview.comment}
                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                placeholder="Tell us about your experience..."
                className="w-full min-h-[100px] p-3 rounded-md border border-stone-200 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
              />
            </div>
            <Button
              type="submit"
              disabled={submitting}
              className="bg-stone-900 hover:bg-stone-800 text-white flex items-center gap-2"
            >
              <Send className="h-4 w-4" />
              {submitting ? 'Posting...' : 'Post Review'}
            </Button>
            {!auth.currentUser && (
              <p className="text-xs text-stone-500 italic">You must be signed in to post a review.</p>
            )}
          </form>
        </CardContent>
      </Card>

      {/* Reviews List */}
      <div className="space-y-6">
        {reviews.length === 0 ? (
          <div className="text-center py-12 text-stone-400 italic">No reviews yet. Be the first to leave one!</div>
        ) : (
          reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-stone-200 hover:border-orange-200 transition-colors">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-bold text-stone-900">{review.clientName}</h4>
                      <div className="flex items-center gap-1 mt-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${i < review.rating ? 'text-orange-500 fill-current' : 'text-stone-200'}`}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-xs text-stone-400">
                      {review.createdAt?.toDate ? review.createdAt.toDate().toLocaleDateString() : 'Just now'}
                    </span>
                  </div>
                  <p className="text-stone-700 italic leading-relaxed">"{review.comment}"</p>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
