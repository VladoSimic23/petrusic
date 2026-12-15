import {PinIcon} from '@sanity/icons/Pin'
import {defineArrayMember, defineField, defineType} from 'sanity'

const imageTextFields = [
  defineField({
    name: 'alt',
    title: 'Alternativni tekst',
    description: 'Kratak opis slike za tražilice i čitače ekrana (nije obavezno).',
    type: 'string',
  }),
  defineField({name: 'altEn', title: 'Alternativni tekst (English)', type: 'string'}),
  defineField({
    name: 'caption',
    title: 'Opis fotografije',
    description: 'Prikazuje se ispod slike u uvećanom prikazu (nije obavezno).',
    type: 'string',
  }),
  defineField({name: 'captionEn', title: 'Opis fotografije (English)', type: 'string'}),
]

export const referenceCity = defineType({
  name: 'referenceCity',
  title: 'Reference – grad',
  type: 'document',
  icon: PinIcon,
  groups: [
    {name: 'basic', title: 'Osnovno', default: true},
    {name: 'media', title: 'Fotografije'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'city',
      title: 'Grad',
      description: 'Npr. „Ljubuški” ili „Makarska”.',
      type: 'string',
      group: 'basic',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'cityEn',
      title: 'Grad (English)',
      type: 'string',
      group: 'basic',
    }),
    defineField({
      name: 'slug',
      title: 'URL (slug)',
      description: 'Koristi se u adresi, npr. /izgradeni-objekti/makarska',
      type: 'slug',
      group: 'basic',
      options: {source: 'city', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'region',
      title: 'Regija',
      description: 'Kratka oznaka iznad naziva grada, npr. „Hercegovina” ili „Makarska rivijera”.',
      type: 'string',
      group: 'basic',
    }),
    defineField({
      name: 'regionEn',
      title: 'Regija (English)',
      type: 'string',
      group: 'basic',
    }),
    defineField({
      name: 'intro',
      title: 'Uvodni tekst',
      description:
        'Nekoliko rečenica o gradnji u ovom gradu. Ako ostane prazno, prikazuje se općeniti tekst.',
      type: 'text',
      rows: 4,
      group: 'basic',
      validation: (rule) => rule.max(420),
    }),
    defineField({
      name: 'introEn',
      title: 'Uvodni tekst (English)',
      type: 'text',
      rows: 4,
      group: 'basic',
      validation: (rule) => rule.max(420),
    }),
    defineField({
      name: 'order',
      title: 'Redoslijed prikaza',
      description: 'Manji broj prikazuje se prvi.',
      type: 'number',
      group: 'basic',
      initialValue: 10,
      validation: (rule) => rule.integer().min(0),
    }),
    defineField({
      name: 'coverImage',
      title: 'Naslovna fotografija',
      description: 'Ako nije odabrana, koristi se prva fotografija iz galerije.',
      type: 'image',
      group: 'media',
      options: {hotspot: true},
      fields: imageTextFields.slice(0, 2),
    }),
    defineField({
      name: 'gallery',
      title: 'Fotografije zgrada',
      description:
        'Povucite i ispustite više fotografija odjednom. Redoslijed u galeriji jednak je redoslijedu ovdje.',
      type: 'array',
      group: 'media',
      options: {layout: 'grid'},
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: imageTextFields,
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      group: 'seo',
    }),
  ],
  orderings: [
    {
      title: 'Redoslijed prikaza',
      name: 'orderAsc',
      by: [
        {field: 'order', direction: 'asc'},
        {field: 'city', direction: 'asc'},
      ],
    },
  ],
  preview: {
    select: {
      title: 'city',
      region: 'region',
      gallery: 'gallery',
      cover: 'coverImage',
      first: 'gallery.0',
    },
    prepare: ({title, region, gallery, cover, first}) => {
      const count = Array.isArray(gallery) ? gallery.length : 0
      return {
        title: title || 'Novi grad',
        subtitle: [region, `${count} fotografija`].filter(Boolean).join(' · '),
        media: cover?.asset ? cover : first,
      }
    },
  },
})
