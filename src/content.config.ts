/**
 * İçerik koleksiyonları.
 *
 * Ürün ve kategori verisi Markdown dosyalarında yaşıyor — böylece bugün koddan
 * yönetiliyor, panel eklendiğinde (Sveltia/Decap CMS) aynı dosyalara tarayıcıdan
 * yazılıyor. Mimarinin "sonra panel" kararını karşılayan yer burası.
 *
 * Şema, eksik alanla yayına çıkmayı build hatasına çeviriyor: teknik tablosu
 * olmayan bir ürün sayfası rakiplerden farkımızı yok eder, o yüzden `specs`
 * zorunlu.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Her sayfanın <head> sözleşmesi için ortak alanlar. */
const seoFields = {
  /** 50–60 karakter, anahtar kelime başta. */
  seoTitle: z.string().min(10).max(70),
  /** 140–160 karakter. */
  seoDescription: z.string().min(80).max(170),
  /** Bu sayfanın hedeflediği ana anahtar kelime. Bir kelime = bir sayfa. */
  targetKeyword: z.string(),
  draft: z.boolean().default(false),
};

const faqSchema = z.array(
  z.object({
    question: z.string(),
    answer: z.string(),
  })
);

const kategoriler = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/kategoriler' }),
  schema: z.object({
    ...seoFields,
    title: z.string(),
    /** URL parçası: /tr/urunler/<slug>/ */
    slug: z.string().regex(/^[a-z0-9-]+$/, 'Slug sadece küçük harf, rakam ve tire içerebilir'),
    /** 150–250 kelimelik giriş metni gövdede (Markdown içeriği) yazılır. */
    order: z.number().default(99),
    image: z.string().optional(),
    faq: faqSchema.default([]),

    /*
     * Alt ürünü olmayan kategoriler (kargo poşeti, bez çanta, çöp torbaları)
     * aynı zamanda ürün sayfasıdır — ağaç kuralı data/navigation.ts'te yazılı.
     * O sayfaların ürün sayfası kadar bilgi taşıması gerekiyor: teknik tablo,
     * kullanım alanları, özellikler. Alt ürünü olan kategorilerde bu alanlar
     * boş kalıyor, o yüzden zorunlu değil.
     *
     * Ürün koleksiyonunda `specs` en az 3 satır zorunlu; burada zorunlu
     * yapılamıyor çünkü aynı şema hem vitrin hem ürün sayfasını besliyor.
     */
    specs: z.array(z.object({ name: z.string(), value: z.string() })).default([]),
    material: z.string().optional(),
    kullanimAlanlari: z.array(z.string()).default([]),
    ozellikler: z.array(z.string()).default([]),
  }),
});

const urunler = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/urunler' }),
  schema: z.object({
    ...seoFields,
    title: z.string(),
    slug: z.string().regex(/^[a-z0-9-]+$/, 'Slug sadece küçük harf, rakam ve tire içerebilir'),
    /** Bağlı olduğu kategori slug'ı. */
    kategori: z.string(),
    /** 2–3 cümlelik özet; kartlarda ve meta'da kullanılır. */
    ozet: z.string(),
    images: z
      .array(z.object({ src: z.string(), alt: z.string().min(5) }))
      .default([]),
    /**
     * Teknik tablo — sayfanın kalbi ve rakiplerdeki en büyük eksik.
     * Bilinmeyen değer için "Talebe göre" yaz, alanı silme.
     */
    specs: z
      .array(z.object({ name: z.string(), value: z.string() }))
      .min(3, 'En az 3 teknik özellik gerekli — teknik tablo bu sayfanın kalbi'),
    material: z.string().optional(),
    kullanimAlanlari: z.array(z.string()).default([]),
    ozellikler: z.array(z.string()).default([]),
    faq: faqSchema.min(3, 'En az 3 SSS gerekli — öne çıkan snippet buradan kazanılır'),
    order: z.number().default(99),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    ...seoFields,
    title: z.string(),
    slug: z.string().regex(/^[a-z0-9-]+$/),
    /** Gerçek kişi adı — E-E-A-T sinyali. "Admin" yazma. */
    author: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    /** Bu yazının beslediği kategori/ürün sayfası. Küme mantığı bunun üzerine kurulu. */
    relatedTo: z.array(z.string()).min(1, 'Her yazı en az bir ürün/kategori sayfasına bağlanmalı'),
  }),
});

export const collections = { kategoriler, urunler, blog };
