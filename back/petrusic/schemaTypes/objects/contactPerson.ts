import {UserIcon} from '@sanity/icons/User'
import {defineField, defineType} from 'sanity'

export const contactPerson = defineType({
  name: 'contactPerson',
  title: 'Kontakt osoba',
  type: 'object',
  icon: UserIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Ime i prezime',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Uloga',
      description: 'Neobavezno, npr. „Prodaja stanova”.',
      type: 'string',
    }),
    defineField({name: 'roleEn', title: 'Uloga (English)', type: 'string'}),
    defineField({
      name: 'phone',
      title: 'Broj telefona',
      description: 'S pozivnim brojem države, npr. +387 63 123 456.',
      type: 'string',
      validation: (rule) =>
        rule
          .required()
          .max(40)
          .regex(/^\+?[\d\s()/-]{6,}$/, {name: 'telefon', invert: false})
          .error('Unesite valjan broj telefona, npr. +387 63 123 456.'),
    }),
    defineField({
      name: 'whatsapp',
      title: 'Dostupan na WhatsAppu',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'viber',
      title: 'Dostupan na Viberu',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {title: 'name', phone: 'phone', role: 'role', whatsapp: 'whatsapp', viber: 'viber'},
    prepare: ({title, phone, role, whatsapp, viber}) => ({
      title: title || 'Nova osoba',
      subtitle: [
        role,
        phone,
        [whatsapp && 'WhatsApp', viber && 'Viber'].filter(Boolean).join(' + '),
      ]
        .filter(Boolean)
        .join(' · '),
    }),
  },
})
