'use client';
import { useState } from 'react';

export default function Home() {
  const [form, setForm] = useState({
    number: '',
    messages: [''],
    count: 1,
    schedule: '',
  });

  const handleChange = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleChangeMessage = (index, value) => {
    const updatedMessages = [...form.messages];
    updatedMessages[index] = value;
    setForm((prev) => ({
      ...prev,
      messages: updatedMessages,
    }));
  };

  const handleAddMessage = () => {
    setForm((prev) => ({
      ...prev,
      messages: [...prev.messages, ''],
    }));
  };

  const handleSubmit = () => {
    try {
      // Basic validation
      const phone = (form.number || '').replace(/\D/g, '');
      const count = Number(form.count) || 1;
      if (!phone || phone.length < 10) {
        alert('Please enter a valid phone number');
        return;
      }
      if (count < 1) {
        alert('Repeat count must be at least 1');
        return;
      }

      // Join the messages into one block (each message on its own line)
      const singleBlock = form.messages.filter(Boolean).join('\n');

      if (!singleBlock) {
        alert('Please add at least one message');
        return;
      }

      // Repeat the block 'count' times, separated by a blank line
      // If you prefer only a single newline between repeats, change '\n\n' to '\n'
      const repeated = Array.from({ length: count })
        .map(() => singleBlock)
        .join('\n\n');

      const encoded = encodeURIComponent(repeated);

      // Use wa.me which works both in mobile and desktop (opens WhatsApp or WhatsApp Web)
      const whatsappURL = `https://wa.me/${phone}?text=${encoded}`;

      // Open new tab/window
      window.open(whatsappURL, '_blank');

      // Optional UX feedback
      // (Don't assume auto-send — user still needs to press Send in WhatsApp)
      alert('WhatsApp opened with your repeated message. Press Send in the app/web to actually send.');
    } catch (err) {
      console.error(err);
      alert('Something went wrong. Check console.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-lg p-8 shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
        <h2 className="text-2xl font-bold text-center text-green-600 mb-6">
          📲 WhatsApp Message Scheduler
        </h2>

        {/* Phone Number */}
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-1">
            📞 Phone Number:
          </label>
          <input
            type="text"
            placeholder="e.g. +91XXXXXXXXXX"
            value={form.number}
            onChange={(e) => handleChange('number', e.target.value)}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 text-black"
          />
        </div>

        {/* Messages */}
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">
            💬 Messages:
          </label>
          {form.messages.map((msg, idx) => (
            <input
              key={idx}
              placeholder={`Message ${idx + 1}`}
              value={msg}
              onChange={(e) => handleChangeMessage(idx, e.target.value)}
              className="w-full mb-2 border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 text-black"
            />
          ))}

          {/* <button
            onClick={handleAddMessage}
            className="mt-1 text-sm text-green-600 hover:underline"
          >
            ➕ Add Another Message
          </button> */}
        </div>

        {/* Repeat Count */}
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-1">
            🔁 Repeat Count:
          </label>
          <input
            type="number"
            min="1"
            value={form.count}
            onChange={(e) => handleChange('count', Number(e.target.value))}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 text-black"
          />
        </div>

        {/* Schedule Time */}
        {/* <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-1">
            ⏰ Schedule Date & Time:
          </label>
          <input
            type="datetime-local"
            value={form.schedule}
            onChange={(e) => handleChange('schedule', e.target.value)}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 text-black"
          />
        </div> */}

        {/* Submit */}
        <button
          onClick={handleSubmit}
          className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-4 rounded-md shadow-md transition duration-200"
        >
          ✅ Send Message
        </button>
      </div>
    </div>
  );
}
