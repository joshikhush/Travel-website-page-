import React, { useState } from "react";

export default function ContactForm() {
  const [adults, setAdults] = useState(0);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="bg-teal-700 text-white rounded-md p-4 text-center">
        <h4 className="font-semibold">Want to Go For A Memorable Holiday?</h4>
        <p className="text-sm opacity-90">
          Provide Your Details to Know Best Holiday Deals
        </p>
      </div>

      <form className="mt-4 space-y-3">

        <div>
          <label className="text-sm text-gray-600 block mb-1">Package Name</label>
          <input
            className="w-full border rounded px-3 py-2 text-sm"
            placeholder="Package Name"
          />
        </div>

        <div className="grid grid-cols-3 gap-2">

          <div>
            <label className="text-xs text-gray-600">Adults</label>
            <div className="mt-1 flex items-center border rounded overflow-hidden">
              <button type="button" onClick={() => setAdults(a => Math.max(0, a - 1))} className="px-2">-</button>
              <div className="flex-1 text-center">{adults}</div>
              <button type="button" onClick={() => setAdults(a => a + 1)} className="px-2">+</button>
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-600">Children</label>
            <div className="mt-1 flex items-center border rounded overflow-hidden">
              <button type="button" onClick={() => setChildren(c => Math.max(0, c - 1))} className="px-2">-</button>
              <div className="flex-1 text-center">{children}</div>
              <button type="button" onClick={() => setChildren(c => c + 1)} className="px-2">+</button>
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-600">Infants</label>
            <div className="mt-1 flex items-center border rounded overflow-hidden">
              <button type="button" onClick={() => setInfants(i => Math.max(0, i - 1))} className="px-2">-</button>
              <div className="flex-1 text-center">{infants}</div>
              <button type="button" onClick={() => setInfants(i => i + 1)} className="px-2">+</button>
            </div>
          </div>

        </div>

        <div>
          <label className="text-sm text-gray-600 block mb-1">Name</label>
          <input className="w-full border rounded px-3 py-2 text-sm" placeholder="Your name" />
        </div>

        <div>
          <label className="text-sm text-gray-600 block mb-1">Email</label>
          <input className="w-full border rounded px-3 py-2 text-sm" placeholder="Email" />
        </div>

        <div>
          <label className="text-sm text-gray-600 block mb-1">Travel date</label>
          <input type="date" className="w-full border rounded px-3 py-2 text-sm" />
        </div>

        <div>
          <label className="text-sm text-gray-600 block mb-1">Phone</label>
          <input className="w-full border rounded px-3 py-2 text-sm" placeholder="Phone number" />
        </div>

        <button type="submit" className="w-full bg-teal-700 text-white py-2 rounded mt-2">
          Send Query
        </button>

      </form>
    </div>
  );
}
