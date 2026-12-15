import {CheckmarkCircleIcon} from '@sanity/icons/CheckmarkCircle'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const completedProjects = defineType({
  name: 'completedProjects',
  title: 'Reference (gradovi)',
  type: 'object',
  icon: CheckmarkCircleIcon,
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Nadnaslov',
      type: 'string',
      initialValue: 'Naše reference',
    }),
    defineField({name: 'eyebrowEn', title: 'Nadnaslov (English)', type: 'string'}),
    defineField({
      name: 'title',
      title: 'Naslov',
      type: 'string',
      initialValue: 'Naša ostvarenja',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'titleEn', title: 'Naslov (English)', type: 'string'}),
    defineField({
      name: 'description',
      title: 'Kratki uvod',
      type: 'text',
      rows: 3,
    }),
    defineField({name: 'descriptionEn', title: 'Kratki uvod (English)', type: 'text', rows: 3}),
    defineField({
      name: 'cities',
      title: 'Gradovi',
      description:
        'Odaberite do 4 grada koji se prikazuju na naslovnoj. Ako ostane prazno, prikazuju se svi gradovi.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{type: 'referenceCity'}],
        }),
      ],
      validation: (rule) => rule.max(4).unique(),
    }),
    defineField({
      name: 'viewAllLink',
      title: 'Poveznica na sve reference',
      type: 'callToAction',
      initialValue: {label: 'Pogledaj sve reference', href: '/izgradeni-objekti'},
    }),
  ],
  preview: {
    select: {title: 'title', cities: 'cities'},
    prepare: ({title, cities}) => ({
      title: title || 'Reference (gradovi)',
      subtitle: Array.isArray(cities) && cities.length ? `${cities.length} grada` : 'Svi gradovi',
    }),
  },
})
