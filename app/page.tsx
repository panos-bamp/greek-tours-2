import Link from "next/link";
import Image from "next/image";
import BookingForm from "@/components/BookingForm";
import DestinationCard from "@/components/DestinationCard";
import { CheckCircle, Shield, DollarSign } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section with Booking Form */}
      <section className="bg-gradient-to-br from-primary via-primary-dark to-orange-600 text-white section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-6 leading-tight">
              Book your stress-free airport transfer today and save up to 40%
            </h1>
            <p className="text-lg md:text-xl text-center mb-8 text-white/90">
              We compare airport transfer prices from hundreds of suppliers across Greece to offer you the lowest possible price without compromising the quality of service
            </p>
            
            {/* Booking Form */}
            <BookingForm />
          </div>
        </div>
      </section>

      {/* Book with Confidence Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Book with confidence
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We care about the reliability of your airport transfer. But don't just take our word for it, read reviews from our customers, published on independent review websites
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="feature-card">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">Free Cancellation</h3>
              <p className="text-gray-600 leading-relaxed">
                If your plans change, you can cancel your reservation free of charge up to 24 hours before the scheduled pick up time
              </p>
            </div>

            <div className="feature-card">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">Professional Service</h3>
              <p className="text-gray-600 leading-relaxed">
                We use reputable airport transfer service providers employing professional and reliable drivers
              </p>
            </div>

            <div className="feature-card">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <DollarSign className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">Low Cost Transfers</h3>
              <p className="text-gray-600 leading-relaxed">
                Our team compares airport taxi prices daily to offer you the lowest rate for each vehicle category
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Popular Greek Airport Transfers
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            <DestinationCard
              image="https://images.unsplash.com/photo-1555993539-1732b0258235?w=600&q=80"
              title="Athens Airport"
              subtitle="Taxi Transfers"
              link="/destinations/athens"
            />

            <DestinationCard
              image="https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=600&q=80"
              title="Santorini Airport"
              subtitle="Taxi Transfers"
              link="/destinations/santorini"
            />

            <DestinationCard
              image="https://images.unsplash.com/photo-1601581987809-a874a81309c9?w=600&q=80"
              title="Mykonos Airport"
              subtitle="Taxi Transfers"
              link="/destinations/mykonos"
            />

            <DestinationCard
              image="https://images.unsplash.com/photo-1585155770857-f1e8c94daaa1?w=600&q=80"
              title="Crete Airport"
              subtitle="Taxi Transfers"
              link="/destinations/crete"
            />

            <DestinationCard
              image="https://images.unsplash.com/photo-1580837119756-563d608dd119?w=600&q=80"
              title="Rhodes Airport"
              subtitle="Taxi Transfers"
              link="/destinations/rhodes"
            />

            <DestinationCard
              image="https://images.unsplash.com/photo-1599946347371-68eb71b16afc?w=600&q=80"
              title="Corfu Airport"
              subtitle="Taxi Transfers"
              link="/destinations/corfu"
            />

            <DestinationCard
              image="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80"
              title="Thessaloniki Airport"
              subtitle="Taxi Transfers"
              link="/destinations/thessaloniki"
            />

            <DestinationCard
              image="https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=600&q=80"
              title="Zakynthos Airport"
              subtitle="Taxi Transfers"
              link="/destinations/zakynthos"
            />

            <DestinationCard
              image="https://images.unsplash.com/photo-1569012871812-f38ee64cd54c?w=600&q=80"
              title="Kos Airport"
              subtitle="Taxi Transfers"
              link="/destinations/kos"
            />

            <DestinationCard
              image="https://images.unsplash.com/photo-1548013146-72479768bada?w=600&q=80"
              title="Skiathos Airport"
              subtitle="Taxi Transfers"
              link="/destinations/skiathos"
            />

            <DestinationCard
              image="https://images.unsplash.com/photo-1589699001108-0b584e8e3e0e?w=600&q=80"
              title="Chania Airport"
              subtitle="Taxi Transfers"
              link="/destinations/chania"
            />

            <DestinationCard
              image="https://images.unsplash.com/photo-1582610116397-edb318620f90?w=600&q=80"
              title="Kefalonia Airport"
              subtitle="Taxi Transfers"
              link="/destinations/kefalonia"
            />
          </div>
        </div>
      </section>

      {/* Tours Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Tours and Excursions
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We specialise in airport transfers, cruise port transfers and chauffeur-driven car hire by the hour. Book your tour online, or contact us to create your perfect private custom tour or excursion, with or without a guide.
            </p>
            <Link 
              href="/tours" 
              className="btn-primary inline-block"
            >
              Find out more
            </Link>
          </div>
        </div>
      </section>

      {/* Car Rental CTA */}
      <section className="section-padding bg-gray-100">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8 md:p-12">
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-4">Rent a Car</h3>
              <p className="text-lg text-gray-600 mb-8">
                If you prefer driving, we now offer unbeatable rates for car rentals across Greece. A wide range of cars and minibus rentals are available to book online today.
              </p>
              <Link 
                href="/car-rentals" 
                className="btn-primary inline-block"
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
