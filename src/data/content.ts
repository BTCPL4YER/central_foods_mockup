export const industries = [
  { id: 'production', number: '01', title: 'Food production', text: 'Thoughtful production starts with the people, ingredients and processes behind every meal.', image: 'photo-1500382017468-9049fed747ef', tag: 'From the ground up' },
  { id: 'processing', number: '02', title: 'Food processing', text: 'Explore how raw ingredients can be transformed into useful, nourishing products.', image: 'photo-1574323347407-f5e1ad6d020b', tag: 'Made with care' },
  { id: 'agriculture', number: '03', title: 'Agricultural supply', text: 'A connected view of the agricultural inputs and partnerships that support food systems.', image: 'photo-1464226184884-fa280b87c399', tag: 'Rooted in agriculture' },
  { id: 'quality', number: '04', title: 'Quality & care', text: 'An introduction to the practices and attention that belong at every step of the journey.', image: 'photo-1500937386664-56d1dfef3854', tag: 'Every step matters' },
  { id: 'distribution', number: '05', title: 'Distribution', text: 'Food reaches people through many hands. Discover the role of connected supply and logistics.', image: 'photo-1494412519320-aa613dfb7738', tag: 'From here to there' },
];
export const products = [
  { id: 'grain-01', name: 'Product placeholder 01', category: 'Grains', text: 'A space for an official product description. Replace this placeholder with verified product information.', image: 'photo-1574323347407-f5e1ad6d020b' },
  { id: 'produce-01', name: 'Product placeholder 02', category: 'Produce', text: 'A space for an official product description. Replace this placeholder with verified product information.', image: 'photo-1540420773420-3366772f4999' },
  { id: 'pantry-01', name: 'Product placeholder 03', category: 'Pantry', text: 'A space for an official product description. Replace this placeholder with verified product information.', image: 'photo-1490645935967-10de6ba17061' },
  { id: 'grain-02', name: 'Product placeholder 04', category: 'Grains', text: 'A space for an official product description. Replace this placeholder with verified product information.', image: 'photo-1518843875459-f738682238a6' },
];
export const photo = (id: string, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
