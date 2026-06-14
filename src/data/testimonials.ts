export interface Testimonial {
  name: string;
  quote: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Maya R.',
    role: 'Regular since 2022',
    quote: 'The croissants are the closest thing to Paris I have found in Denver. I detour eight blocks for them.',
  },
  {
    name: 'James K.',
    role: 'Coffee shop owner',
    quote: 'We serve their sourdough every morning. Customers ask where it is from before they ask for cream.',
  },
  {
    name: 'Priya S.',
    role: 'Bride, summer wedding',
    quote: 'Our honey lavender cake had guests still talking about it weeks later. Sunrise & Crumb made our day.',
  },
];
