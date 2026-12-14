import { Link } from 'react-router-dom'

const POPULAR_DISHES = [
  {
    id: 1,
    name: 'Herb-Crusted Rack of Lamb',
    description: 'Served with roasted root vegetables and rosemary jus.',
    price: '$34',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    name: 'Truffle Wild Mushroom Risotto',
    description: 'Creamy Arborio rice, chanterelles, aged parmesan, and truffle oil.',
    price: '$26',
    image:
      'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    name: 'Pan-Seared Atlantic Salmon',
    description: 'Crispy skin salmon over charred asparagus and lemon-caper butter.',
    price: '$29',
    image:
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    name: 'Wood-Fired Margherita Flatbread',
    description: 'San Marzano tomatoes, fresh fior di latte, and garden basil.',
    price: '$18',
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    name: 'Burrata & Heirloom Tomato Salad',
    description: 'Aged balsamic glaze, cold-pressed olive oil, and toasted sourdough.',
    price: '$16',
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    name: 'Dark Chocolate Espresso Tart',
    description: 'Silky ganache in a hazelnut crust with whipped mascarpone.',
    price: '$12',
    image:
      'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=80',
  },
]

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[75vh] flex items-center justify-center text-center text-[#FDFBF7]">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80"
          alt="Warmly lit dining room at Olive & Oak"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1B3B2B]/65" />

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 py-20">
          <p className="uppercase tracking-[0.25em] text-xs sm:text-sm font-medium text-[#F5EFE6] mb-4">
            Artisan Kitchen &amp; Wine Bar
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-5">
            Olive &amp; Oak
          </h1>
          <p className="text-lg sm:text-xl text-[#F5EFE6]/90 max-w-xl mx-auto mb-8 leading-relaxed">
            Honest, seasonal cooking crafted over wood fire and served in a warm,
            welcoming setting.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-3.5 rounded-full bg-[#8B5E3C] hover:bg-[#5C3A21] text-[#FDFBF7] font-medium text-base transition-colors duration-200 shadow-lg"
          >
            Contact Us
          </Link>
        </div>
      </section>

      {/* About Our Restaurant */}
      <section className="py-16 sm:py-24 bg-[#FDFBF7]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="overflow-hidden rounded-2xl shadow-md">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80"
                alt="Freshly prepared dishes at Olive & Oak"
                className="w-full h-80 sm:h-96 object-cover"
              />
            </div>

            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8B5E3C]">
                Our Story
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1B3B2B] mt-2 mb-5">
                About Our Restaurant
              </h2>
              <p className="text-[#5C3A21] leading-relaxed mb-4">
                At Olive &amp; Oak, we believe great meals bring people together. Our
                kitchen partners with local farms and coastal fisheries to craft a menu
                that celebrates peak-season ingredients.
              </p>
              <p className="text-[#5C3A21] leading-relaxed mb-6">
                Whether you are joining us for a quiet weeknight dinner or a special
                celebration, our team is dedicated to warm hospitality and memorable
                flavors.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center text-sm font-semibold text-[#1B3B2B] hover:text-[#8B5E3C] transition-colors"
              >
                Get in touch with us &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="py-16 sm:py-24 bg-[#F5EFE6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8B5E3C]">
              From The Kitchen
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1B3B2B] mt-2 mb-3">
              Popular Dishes
            </h2>
            <p className="text-[#5C3A21] text-sm sm:text-base">
              Guest favorites prepared fresh every day with locally sourced
              ingredients.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {POPULAR_DISHES.map((dish) => (
              <article
                key={dish.id}
                className="bg-[#FDFBF7] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 border border-[#E8DFD3] flex flex-col"
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="font-serif text-xl font-semibold text-[#1B3B2B]">
                        {dish.name}
                      </h3>
                      <span className="font-semibold text-[#8B5E3C] text-lg shrink-0">
                        {dish.price}
                      </span>
                    </div>
                    <p className="text-sm text-[#5C3A21] leading-relaxed">
                      {dish.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

