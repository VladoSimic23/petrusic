import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const contact = defineType({
  name: 'contact',
  title: 'Kontakt',
  type: 'object',
  icon: EnvelopeIcon,
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Nadnaslov',
      type: 'string',
      initialValue: 'Tu smo za vas',
    }),
    defineField({
      name: 'eyebrowEn',
      title: 'Nadnaslov (English)',
      type: 'string',
    }),
    defineField({
      name: 'title',
      title: 'Naslov',
      type: 'string',
      initialValue: 'Razgovarajmo o vašem novom domu',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'titleEn',
      title: 'Naslov (English)',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Uvodni tekst',
      type: 'text',
      rows: 3,
      initialValue:
        'Naš tim pomoći će vam pronaći odgovore i informacije o projektima koji vas zanimaju.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'descriptionEn',
      title: 'Uvodni tekst (English)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'email',
      title: 'E-mail firme',
      type: 'email',
    }),
    defineField({
      name: 'people',
      title: 'Kontakt osobe',
      description:
        'Osobe koje kupci mogu nazvati, npr. dvije osobe iz prodaje. Za svaku osobu možete uključiti WhatsApp i Viber.',
      type: 'array',
      of: [defineArrayMember({type: 'contactPerson'})],
      validation: (rule) => rule.max(4),
    }),
    defineField({
      name: 'phone',
      title: 'Broj telefona (staro polje)',
      type: 'string',
      deprecated: {reason: 'Koristite „Kontakt osobe”.'},
      hidden: ({value}) => !value,
    }),
    defineField({
      name: 'whatsapp',
      title: 'WhatsApp broj (staro polje)',
      type: 'string',
      deprecated: {reason: 'Koristite „Kontakt osobe”.'},
      hidden: ({value}) => !value,
    }),
    defineField({
      name: 'viber',
      title: 'Viber broj (staro polje)',
      type: 'string',
      deprecated: {reason: 'Koristite „Kontakt osobe”.'},
      hidden: ({value}) => !value,
    }),
    defineField({
      name: 'address',
      title: 'Adresa',
      type: 'string',
    }),
    defineField({
      name: 'addressEn',
      title: 'Adresa (English)',
      type: 'string',
    }),
    defineField({
      name: 'officeHours',
      title: 'Radno vrijeme',
      description: 'Možete unijeti i više redaka, npr. Pon–pet 08:00–16:00.',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'officeHoursEn',
      title: 'Radno vrijeme (English)',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'mapUrl',
      title: 'Google Maps embed URL',
      description:
        'U Google Mapsu odaberite Dijeli > Ugradi kartu > Kopiraj HTML pa zalijepite samo URL iz src="...". Primjer počinje s https://www.google.com/maps/embed?pb=...',
      type: 'url',
      validation: (rule) =>
        rule.uri({scheme: ['https']}).custom((value) => {
          if (!value) return true
          try {
            const url = new URL(value)
            return url.hostname === 'www.google.com' && url.pathname === '/maps/embed'
              ? true
              : 'Unesite URL ugrađene Google Maps karte (google.com/maps/embed).'
          } catch {
            return 'Unesite valjan URL ugrađene Google Maps karte.'
          }
        }),
    }),
    defineField({
      name: 'responseNote',
      title: 'Kratka napomena',
      description: 'Opcionalna poruka ispod kontaktnih podataka.',
      type: 'string',
      initialValue: 'Veselimo se vašem javljanju.',
    }),
    defineField({
      name: 'responseNoteEn',
      title: 'Kratka napomena (English)',
      type: 'string',
    }),
  ],
  validation: (rule) =>
    rule.custom((value) => {
      if (!value || typeof value !== 'object') return true
      const channels = value as {
        email?: string
        people?: unknown[]
        phone?: string
      }
      return channels.email || channels.people?.length || channels.phone
        ? true
        : 'Unesite e-mail firme ili barem jednu kontakt osobu.'
    }),
  preview: {
    select: {title: 'title', email: 'email', name: 'people.0.name'},
    prepare: ({title, email, name}) => ({
      title: title || 'Kontakt',
      subtitle: [email, name].filter(Boolean).join(' · ') || 'Dodajte kontaktne podatke',
    }),
  },
})
