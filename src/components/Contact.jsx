import React from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

const schema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email required'),
  message: yup.string().min(10, 'Message too short').required('Message required')
}).required()

export default function Contact(){
  const { register, handleSubmit, formState:{errors, isSubmitting} } = useForm({ resolver: yupResolver(schema) })
  const onSubmit = async (data) => {
    alert('Message sent!\n' + JSON.stringify(data, null, 2))
  }
  return (
    <section id="contact" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-8">Contact</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
          <input {...register('name')} placeholder="Name" className="p-3 border rounded bg-white dark:bg-slate-800"/>
          <p className="text-sm text-red-500">{errors.name?.message}</p>

          <input {...register('email')} placeholder="Email" className="p-3 border rounded bg-white dark:bg-slate-800"/>
          <p className="text-sm text-red-500">{errors.email?.message}</p>

          <textarea {...register('message')} placeholder="Message" rows="6" className="p-3 border rounded bg-white dark:bg-slate-800"></textarea>
          <p className="text-sm text-red-500">{errors.message?.message}</p>

          <button disabled={isSubmitting} className="w-max px-6 py-3 bg-primary text-white rounded">Send Message</button>
        </form>
      </div>
    </section>
  )
}