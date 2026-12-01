'use client';
import { useState, use } from "react";
import Link from "next/link";
import { artworks, categories } from "@/lib/artworks";
import type { Artwork } from "@/types/artwork";

export default function GalleryPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {

  // ۱. باز کردن پارامترهای فیلتر دسته‌بندی
  //const { category } = searchParams;
  const resolvedParams = use(searchParams);
  const category = resolvedParams?.category;
  const active = category ?? "all";
  const list = active === "all" ? artworks : artworks.filter((a) => a.category === active);

  // ۲. استیت برای مدیریت اثر انتخاب شده (تعویض کامل صفحه به نمای تک‌عکس)
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);

  // --- وضعیت اول: نمای اختصاصی تک‌عکس با کادر اصلی ---
  if (selectedArtwork) {
    return (
      <section 
        onClick={() => setSelectedArtwork(null)} 
        className="mx-auto max-w-4xl px-4 py-16 flex flex-col items-center justify-center min-h-[80vh] cursor-zoom-out animate-fade-in"
      >
        <button 
          onClick={() => setSelectedArtwork(null)}
          className="mb-8 flex items-center gap-2 text-sm text-neutral-400 hover:text-amber-200 transition-colors border border-neutral-800 rounded-full px-5 py-2 bg-neutral-900"
        >
          ← بازگشت به لیست گالری
        </button>

        <div className="w-full text-center" onClick={(e) => e.stopPropagation()}>
          <h2 className="text-2xl text-amber-200 mb-6 font-medium font-display">
            {selectedArtwork.title}
          </h2>
          
          <div 
            onClick={() => setSelectedArtwork(null)} 
            className="relative max-h-[70vh] overflow-hidden rounded-2xl border border-neutral-800 shadow-2xl bg-neutral-950 cursor-zoom-out hover:opacity-95 transition-opacity"
          >
            <img
              src={selectedArtwork.image || `/artwork/${selectedArtwork.slug}.jpg`}
              alt={selectedArtwork.title}
              style={{ maxWidth: '100%', maxHeight: '65vh', objectFit: 'contain', margin: '0 auto' }}
            />
          </div>

          <div className="mt-6 max-w-xl mx-auto">
            <p className="text-xs text-neutral-500 uppercase tracking-widest">
              دسته‌بندی: {selectedArtwork.category}
            </p>
            {selectedArtwork.description && (
              <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
                {selectedArtwork.description}
              </p>
            )}

            <div className="mt-4 border-t border-neutral-800/60 pt-4 text-xs text-neutral-400 space-y-1.5">
              <p>سال خلق اثر: {selectedArtwork.year} — تکنیک: {selectedArtwork.technique}</p>
              <p>ابعاد: {selectedArtwork.width} × {selectedArtwork.height} سانتی‌متر</p>
              <p className="text-base text-amber-200 font-medium pt-1">قیمت: ${selectedArtwork.price?.toLocaleString()}</p>
            </div>

            <p className="mt-6 text-xs text-amber-200/50 tracking-wider">
              — برای بازگشت به لیست، کلیک کنید —
            </p>
          </div>
        </div>
      </section>
    );
  }

  // --- وضعیت دوم: حالت پیش‌فرض گالری ۴ ستونی با کادر مستطیلی افقی طبیعی شما ---
  return (    
    <section className="relative mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-display text-3xl md:text-4xl text-neutral-100">Gallery</h1>
      <p className="mt-2 text-sm text-neutral-400">{list.length} works</p>

      {/* بخش دکمه‌های فیلتر کپسولی کاملاً مرتب و تفکیک شده */}
      <div className="mt-8 flex flex-wrap gap-3 border-b border-neutral-800/50 pb-6">
        {categories.map((c) => {
          const isActive = active === c.id;
          return (
            <Link
              key={c.id}
              href={c.id === "all" ? "/gallery" : `/gallery?category=${c.id}`}
              className={`rounded-full border px-5 py-2 text-xs md:text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "border-amber-200 bg-amber-200 text-neutral-950 shadow-md shadow-amber-200/10 scale-105"
                  : "border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200"
              }`}
            >
              {c.label}
            </Link>
          );
        })}
      </div>

      {/* 🖼️ چیدمان ۴ ستونی افقی دقیقاً مشابه عکس مد نظر شما بدون تغییر کادر طبیعی عکس */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '24px', marginTop: '40px' }}>
        {list.map((a) => (
          <div 
            key={a.slug} 
            onClick={() => setSelectedArtwork(a)} 
            className="cursor-pointer overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/40 p-3 transition-all duration-300 hover:scale-[1.02] hover:border-neutral-700"
            style={{ display: 'flex', flexDirection: 'column' }}
          >
            {/* کادر تصویر مستطیلی افقی با ابعاد طبیعی و گرد شده */}
            <div style={{ position: 'relative', width: '100%', overflow: 'hidden', borderRadius: '12px', backgroundColor: '#0a0a0a', height: '180px' }}>
              <img
                src={a.image || `/artwork/${a.slug}.jpg`}
                alt={a.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            
            {/* عنوان اثر و دسته‌بندی در زیر آن دقیقاً مثل رندر دوم شما */}
            <div className="mt-4 px-1">
              <h3 className="text-sm font-medium text-neutral-100 truncate">
                {a.title}
              </h3>
              <p className="text-xs text-neutral-500 uppercase mt-1 tracking-wider">
                {a.category}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
