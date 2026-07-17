'use client'

import { useState } from 'react'

interface FormState {
  full_name: string
  company: string
  email: string
  phone: string
  equipment_interest: string
  rental_duration: string
  project_details: string
}

const initialState: FormState = {
  full_name: '',
  company: '',
  email: '',
  phone: '',
  equipment_interest: '',
  rental_duration: '',
  project_details: '',
}

export default function QuoteForm() {
  const [form, setForm] = useState<FormState>(initialState)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')
    setErrorMessage('')

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!response.ok) {
        throw new Error('Failed to submit')
      }

      setStatus('success')
      setForm(initialState)
    } catch (error) {
      setStatus('error')
      setErrorMessage('Something went wrong. Please try again.')
    }
  }

  if (status === 'success') {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
        <div className="text-4xl mb-4">✅</div>
        <h3 className="text-xl font-bold text-green-800">Quote Request Received!</h3>
        <p className="mt-2 text-green-700">
          Thank you. Our team will review your request and get back to you shortly.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-6 text-brand-600 font-medium hover:underline"
        >
          Submit another request
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="full_name" className="block text-sm font-medium text-gray-700 mb-1">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="full_name"
            name="full_name"
            required
            value={form.full_name}
            onChange={handleChange}
            className="w-full rounded-lg border-gray-300 focus:border-brand-500 focus:ring-brand-500"
          />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
            Company
          </label>
          <input
            type="text"
            id="company"
            name="company"
            value={form.company}
            onChange={handleChange}
            className="w-full rounded-lg border-gray-300 focus:border-brand-500 focus:ring-brand-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            className="w-full rounded-lg border-gray-300 focus:border-brand-500 focus:ring-brand-500"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
            Phone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="w-full rounded-lg border-gray-300 focus:border-brand-500 focus:ring-brand-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="equipment_interest" className="block text-sm font-medium text-gray-700 mb-1">
            Equipment / Solution of Interest
          </label>
          <input
            type="text"
            id="equipment_interest"
            name="equipment_interest"
            value={form.equipment_interest}
            onChange={handleChange}
            className="w-full rounded-lg border-gray-300 focus:border-brand-500 focus:ring-brand-500"
          />
        </div>
        <div>
          <label htmlFor="rental_duration" className="block text-sm font-medium text-gray-700 mb-1">
            Rental Duration
          </label>
          <input
            type="text"
            id="rental_duration"
            name="rental_duration"
            placeholder="e.g. 2 weeks"
            value={form.rental_duration}
            onChange={handleChange}
            className="w-full rounded-lg border-gray-300 focus:border-brand-500 focus:ring-brand-500"
          />
        </div>
      </div>

      <div>
        <label htmlFor="project_details" className="block text-sm font-medium text-gray-700 mb-1">
          Project Details <span className="text-red-500">*</span>
        </label>
        <textarea
          id="project_details"
          name="project_details"
          rows={5}
          required
          value={form.project_details}
          onChange={handleChange}
          className="w-full rounded-lg border-gray-300 focus:border-brand-500 focus:ring-brand-500"
          placeholder="Tell us about your project, timeline, and requirements..."
        />
      </div>

      {status === 'error' && (
        <p className="text-red-600 text-sm">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full md:w-auto bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
      >
        {status === 'submitting' ? 'Submitting...' : 'Submit Quote Request'}
      </button>
    </form>
  )
}