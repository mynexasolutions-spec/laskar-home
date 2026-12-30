export const services = [
  { title: "Full Home Deep Cleaning", text: "Complete cleaning for your entire home.", icon: "home", img: "full-home" },
  { title: "Kitchen Deep Cleaning", text: "Remove grease, dirt and grime from your kitchen.", icon: "kitchen", img: "kitchen" },
  { title: "Bathroom Deep Cleaning", text: "Thorough cleaning of tiles, fixtures and washbasins.", icon: "bath", img: "bathroom" },
  { title: "Sofa Cleaning", text: "Refresh your sofa and remove dust and stains.", icon: "sofa", img: "sofa" },
  { title: "Move-In / Move-Out Cleaning", text: "Get your property ready before or after shifting.", icon: "box", img: "moving", position: "50% 88%" },
  { title: "Post-Construction Cleaning", text: "Remove construction dust and make it ready to use.", icon: "building", img: "construction" },
];

export const whyUs = [
  { icon: "team", title: "Trained Staff", text: "Our cleaning team follows a room-by-room checklist." },
  { icon: "leaf", title: "Eco-Friendly Chemicals", text: "Products chosen with your family and pets in mind." },
  { icon: "bolt", title: "Same-Day Service*", text: "Need it urgently? Ask us for a same-day slot." },
  { icon: "home", title: "Easy Booking", text: "Reach us on call or WhatsApp and book in minutes." },
];

export const rooms = [
  { name: "Kitchen", img: "kitchen", items: ["Degreasing of slab, tiles and backsplash", "Stove and chimney exterior cleaning", "Cabinet exterior wipe-down", "Sink and tap descaling", "Floor scrubbing and mopping"] },
  { name: "Bathroom", img: "bathroom", items: ["Tile and grout scrubbing", "Toilet and washbasin sanitising", "Tap and shower descaling", "Mirror and glass cleaning", "Floor scrubbing and drying"] },
  { name: "Living Room", img: "full-home", items: ["Dusting of furniture and fixtures", "Fan and light cleaning", "Window, grill and track cleaning", "Switchboard wipe-down", "Floor cleaning and mopping"] },
  { name: "Sofa", img: "sofa", items: ["Dry vacuuming of dust", "Stain spot treatment", "Shampoo scrubbing", "Wet extraction", "Cushion cleaning"] },
];

// AI-generated illustration photos: swap in real job photos when available
export const machinePhotos = [
  { img: "machine-living-room", title: "Floor Scrubbing", text: "Marble and tile floors, scrubbed and shined.", alt: "Cleaner using a red floor scrubbing machine on a marble living room floor", sizes: "(max-width: 980px) 100vw, 50vw" },
  { img: "machine-brush", title: "Rotating Brush", text: "Foam and brush work into every tile.", alt: "Close-up of a round machine brush scrubbing floor tiles with foam", sizes: "(max-width: 980px) 100vw, 50vw" },
  { img: "machine-kitchen", title: "Kitchen Floors", text: "Grease and grime, gone.", alt: "Cleaner scrubbing a kitchen floor with a machine", sizes: "(max-width: 720px) 100vw, (max-width: 980px) 50vw, 25vw" },
  { img: "machine-sofa", title: "Sofa Extraction", text: "Dust and stains pulled out.", alt: "Cleaner deep cleaning a beige sofa with an extraction machine", sizes: "(max-width: 720px) 100vw, (max-width: 980px) 50vw, 25vw" },
];

// Files live in public/videos, posters in public/images. The floor clip is an
// animated illustration: replace it with real job footage when available.
export const machineVideos = [
  { file: "floor-scrubbing.mp4", poster: "floor-scrubbing-poster", title: "Machine floor scrubbing" },
];

export const plans = [
  { size: "1BHK", features: ["Bedroom & living area cleaning", "Kitchen surface cleaning", "Bathroom deep cleaning", "Floor cleaning & mopping"] },
  { size: "2BHK", popular: true, features: ["2 bedrooms cleaning", "Living & dining area cleaning", "Kitchen deep cleaning", "Bathroom deep cleaning", "Floor cleaning & final inspection"] },
  { size: "3BHK", features: ["3 bedrooms cleaning", "Living & dining area cleaning", "Kitchen deep cleaning", "Bathroom deep cleaning", "Floor cleaning & final inspection"] },
];

// SAMPLE REVIEWS: replace with real customer reviews before going live
export const reviews = [
  { name: "Priya R.", area: "Manikonda", text: "The cleaning team did a great job with our apartment. The kitchen and bathrooms needed extra attention, and everything looked much better after the service." },
  { name: "Rahul Sharma", area: "Narsingi", text: "Booked on WhatsApp and the team was on time. Our sofa and floors look fresh again." },
  { name: "Sneha Reddy", area: "Kokapet", text: "We used the move-in cleaning before shifting. The house was ready to live in the same day." },
  { name: "Arjun Verma", area: "Narsingi", text: "The kitchen tiles and chimney area look much cleaner now. The team was polite and careful." },
  { name: "Anjali Nair", area: "Manikonda", text: "Bathroom stains that we could not remove were handled well. We will book again." },
  { name: "Vikram Rao", area: "Kokapet", text: "Cleared the dust after our interior work. Windows and floors came out really well." },
];

export const faqs = [
  { q: "How long does a deep cleaning take?", a: "It depends on the home size and its condition. We share an estimate when you book." },
  { q: "How much does a cleaning cost?", a: "It depends on your home size and its condition. Contact us on call or WhatsApp and we confirm the amount before work begins." },
  { q: "Do I need to arrange anything?", a: "Please keep water and electricity available, and put valuables away before the team arrives." },
  { q: "Can I get a same-day slot?", a: "Same-day service depends on slot availability. Message us on WhatsApp to check." },
  { q: "Which areas do you serve?", a: "Narsingi, Manikonda and Kokapet in Hyderabad." },
  { q: "How do I book?", a: "Use the booking form, send a WhatsApp message, or call us." },
];
