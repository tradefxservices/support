import SupportRequestForm from '@/components/SupportRequestForm';

export default function RaiseTicketPage() {
  return (
    <div className="max-w-2xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Raise a Support Request</h1>
      <p className="text-lg text-gray-600 mb-8">
        Please fill out the form below to submit a support ticket. Provide as much detail as possible so we can best assist you.
      </p>
      <SupportRequestForm />
    </div>
  );
}
