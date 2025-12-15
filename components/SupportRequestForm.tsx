'use client';

import { useState, useRef } from 'react';
import RichTextEditor from './RichTextEditor';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';

export default function SupportRequestForm() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const formData = new FormData();
    formData.append('email', email);
    formData.append('message', message);
    if (fileInputRef.current?.files?.[0]) {
      formData.append('attachment', fileInputRef.current.files[0]);
    }

    const response = await fetch('/api/send-support-request', {
      method: 'POST',
      body: formData,
    });

    if (response.ok) {
      setSubmitStatus('success');
      setEmail('');
      setMessage('');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } else {
      setSubmitStatus('error');
    }

    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Label htmlFor="email" className="text-lg font-semibold">Your Email</Label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your.email@example.com"
          required
          className="mt-2"
        />
      </div>
      <div>
        <Label htmlFor="message" className="text-lg font-semibold">Your Message</Label>
        <div className="mt-2">
          <RichTextEditor
            value={message}
            onChange={setMessage}
            placeholder="Please describe your issue in detail..."
          />
        </div>
      </div>
      <div>
        <Label htmlFor="attachment" className="text-lg font-semibold">Attachment (Optional)</Label>
        <Input
          id="attachment"
          type="file"
          ref={fileInputRef}
          className="mt-2"
        />
      </div>
      <div>
        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? 'Submitting...' : 'Submit Request'}
        </Button>
      </div>
      {submitStatus === 'success' && (
        <p className="text-green-600 font-medium">Your support request has been sent successfully!</p>
      )}
      {submitStatus === 'error' && (
        <p className="text-red-600 font-medium">There was an error sending your request. Please try again later.</p>
      )}
    </form>
  );
}
