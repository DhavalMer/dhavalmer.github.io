export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  contextTag?: string;
}

export const SHOW_TESTIMONIALS = true;

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'shane-billings-pps',
    quote:
      'Dhaval has been a quality engineer, development lead, and Scrum Master while developing Agrippon. Dhaval has shown a strong work ethic, extreme honesty and devotion to his work and the success of the program. Dhaval would often do whatever it took for the program to be successful. I would highly recommend Dhaval for any company that is considering him.',
    author: 'Shane Billings',
    role: 'Owner',
    company: 'Pro Practice Solutions',
    contextTag: 'U.S. Healthcare SaaS · Agrippon',
  },
];
