import {hero} from './blocks/hero'
import {featuredProjects} from './blocks/featuredProjects'
import {completedProjects} from './blocks/completedProjects'
import {about} from './blocks/about'
import {faq} from './blocks/faq'
import {contact} from './blocks/contact'
import {newsSection} from './blocks/newsSection'
import {standardKvaliteta, standardSchema} from './blocks/standardKvaliteta'
import {stats} from './blocks/stats'
import {homePage} from './documents/homePage'
import {aboutPage} from './documents/aboutPage'
import {project} from './documents/project'
import {referenceCity} from './documents/referenceCity'
import {callToAction} from './objects/callToAction'
import {contactPerson} from './objects/contactPerson'
import {seo} from './objects/seo'
import {aktualnostSchema} from './documents/aktualnosti'

export const schemaTypes = [
  homePage,
  aboutPage,
  project,
  aktualnostSchema,
  referenceCity,
  standardSchema,
  hero,
  stats,
  featuredProjects,
  completedProjects,
  about,
  faq,
  contact,
  newsSection,
  standardKvaliteta,
  callToAction,
  contactPerson,
  seo,
]
