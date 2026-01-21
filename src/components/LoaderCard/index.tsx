"use client";
import { ArrowLeftIcon } from '@heroicons/react/24/outline'
import React from 'react'

export default function LoaderCard({ title, loadingSubtitle }: { title: string, loadingSubtitle: string }) {
  return (

        <div className="bg-gray-50 min-h-screen p-6">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center mb-6">
              <button
                className="mr-4 p-2 rounded-full hover:bg-gray-200 transition-colors"
                onClick={() => window.history.back()}
              >
                <ArrowLeftIcon className="h-5 w-5 text-gray-600" />
              </button>
              <h1 className="text-2xl font-semibold text-gray-800">{title}</h1>
            </div>
  
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
              <div className="flex flex-col items-center justify-center py-12">
                <div className="animate-pulse flex space-x-4">
                  <div className="rounded-full bg-slate-200 h-10 w-10"></div>
                  <div className="flex-1 space-y-6 py-1">
                    <div className="h-2 bg-slate-200 rounded"></div>
                    <div className="space-y-3">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="h-2 bg-slate-200 rounded col-span-2"></div>
                        <div className="h-2 bg-slate-200 rounded col-span-1"></div>
                      </div>
                      <div className="h-2 bg-slate-200 rounded"></div>
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-gray-500">{loadingSubtitle}</p>
              </div>
            </div>
          </div>
        </div>
      
  )
}