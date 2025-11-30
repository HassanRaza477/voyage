import HomePage from "@/components/ui/hero";
import WhyChooseTourz from "@/components/ui/why";
import TrendingDestinations from "@/components/ui/trend";
import PopularToursSection from "@/components/ui/Popular";
import PopularThingsToDoSection from "@/components/ui/ThingsToDo";
import TravelArticlesSection from "@/components/ui/TravelArticles";
import CommentReviewsSection from "@/components/ui/Reviews";
import PopularHotelsSection from "@/components/ui/PopularHotels";
import FlightsSection from "@/components/ui/Flights";
// import { getPopularDestinations } from '@/lib/api';

export default async function Home() {

  return (
    <>
    <HomePage />
    <WhyChooseTourz/>
    <TrendingDestinations/>
    <PopularToursSection/>
    <PopularThingsToDoSection/>
    <PopularHotelsSection/>
    <FlightsSection/>
    <TravelArticlesSection/>
    <CommentReviewsSection/>

     {/* <DestinationSection initialDestinations={destinations} /> */}
    </>
  );
}
