// pages/api/flights/search.ts
import { NextApiRequest, NextApiResponse } from 'next';

const sampleFlights = [

    {
        id: 1,
        airline: "Emirates",
        flightNumber: "EK 202",
        departure: {
            city: "Dubai",
            airport: "Dubai International",
            code: "DXB",
            time: "08:00",
            date: "2024-12-20"
        },
        arrival: {
            city: "London",
            airport: "Heathrow Airport",
            code: "LHR",
            time: "12:30",
            date: "2024-12-20"
        },
        duration: "7h 30m",
        price: 650,
        class: "economy",
        seats: 45,
        amenities: ["WiFi", "Entertainment", "Meal", "USB Port"],
        airlineLogo: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?ixlib=rb-4.0.3&w=1000&q=80"
    },

    // Pakistani Domestic Flights - ADD THESE
    {
        id: 7,
        airline: "PIA",
        flightNumber: "PK 303",
        departure: {
            city: "Karachi",
            airport: "Jinnah International",
            code: "KHI",
            time: "08:00",
            date: "2024-12-20"
        },
        arrival: {
            city: "Lahore",
            airport: "Allama Iqbal International",
            code: "LHE",
            time: "09:30",
            date: "2024-12-20"
        },
        duration: "1h 30m",
        price: 12000,
        class: "economy",
        seats: 45,
        amenities: ["Snack", "Entertainment"],
        airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&w=1000&q=80"
    },
    {
        id: 8,
        airline: "Air Blue",
        flightNumber: "PA 401",
        departure: {
            city: "Karachi",
            airport: "Jinnah International",
            code: "KHI",
            time: "14:00",
            date: "2024-12-20"
        },
        arrival: {
            city: "Islamabad",
            airport: "Islamabad International",
            code: "ISB",
            time: "15:30",
            date: "2024-12-20"
        },
        duration: "1h 30m",
        price: 15000,
        class: "economy",
        seats: 32,
        amenities: ["Snack", "Entertainment"],
        airlineLogo: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?ixlib=rb-4.0.3&w=1000&q=80"
    },
    {
        id: 9,
        airline: "Serene Air",
        flightNumber: "ER 701",
        departure: {
            city: "Lahore",
            airport: "Allama Iqbal International",
            code: "LHE",
            time: "11:00",
            date: "2024-12-20"
        },
        arrival: {
            city: "Karachi",
            airport: "Jinnah International",
            code: "KHI",
            time: "12:30",
            date: "2024-12-20"
        },
        duration: "1h 30m",
        price: 13000,
        class: "economy",
        seats: 28,
        amenities: ["Snack", "Entertainment"],
        airlineLogo: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?ixlib=rb-4.0.3&w=1000&q=80"
    },

    {
        id: 1,
        airline: "Emirates",
        flightNumber: "EK 202",
        departure: {
            city: "Dubai",
            airport: "Dubai International",
            code: "DXB",
            time: "08:00",
            date: "2024-12-20"
        },
        arrival: {
            city: "London",
            airport: "Heathrow Airport",
            code: "LHR",
            time: "12:30",
            date: "2024-12-20"
        },
        duration: "7h 30m",
        price: 650,
        class: "economy",
        seats: 45,
        amenities: ["WiFi", "Entertainment", "Meal", "USB Port"],
        airlineLogo: "https://images.unsplash.com/photo-1587017539504-67cfbddac569?ixlib=rb-4.0.3&w=1000&q=80"
    },
    {
        id: 2,
        airline: "Qatar Airways",
        flightNumber: "QR 015",
        departure: {
            city: "Doha",
            airport: "Hamad International",
            code: "DOH",
            time: "14:20",
            date: "2024-12-20"
        },
        arrival: {
            city: "New York",
            airport: "JFK Airport",
            code: "JFK",
            time: "19:45",
            date: "2024-12-20"
        },
        duration: "12h 25m",
        price: 850,
        class: "business",
        seats: 12,
        amenities: ["WiFi", "Entertainment", "Gourmet Meal", "Lie-flat Seat", "Lounge Access"],
        airlineLogo: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?ixlib=rb-4.0.3&w=1000&q=80"
    },
    {
        id: 3,
        airline: "PIA",
        flightNumber: "PK 303",
        departure: {
            city: "Karachi",
            airport: "Jinnah International",
            code: "KHI",
            time: "10:00",
            date: "2024-12-20"
        },
        arrival: {
            city: "Lahore",
            airport: "Allama Iqbal",
            code: "LHE",
            time: "11:30",
            date: "2024-12-20"
        },
        duration: "1h 30m",
        price: 12000,
        class: "economy",
        seats: 25,
        amenities: ["Snack", "Entertainment"],
        airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&w=1000&q=80"
    }
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
    // Allow both GET and POST for testing
    if (req.method === 'GET') {
        return res.status(200).json({
            flights: sampleFlights,
            total: sampleFlights.length,
            message: 'GET request successful - Sample flights data'
        });
    }

    if (req.method === 'POST') {
        try {
            const { from, to, departDate, passengers, travelClass } = req.body;

            console.log('📨 API Received:', { from, to, departDate, passengers, travelClass });

            // Simple filtering logic
            let filteredFlights = sampleFlights;

            if (from) {
                filteredFlights = filteredFlights.filter(flight =>
                    flight.departure.code.toLowerCase().includes(from.toLowerCase()) ||
                    flight.departure.city.toLowerCase().includes(from.toLowerCase())
                );
            }

            if (to) {
                filteredFlights = filteredFlights.filter(flight =>
                    flight.arrival.code.toLowerCase().includes(to.toLowerCase()) ||
                    flight.arrival.city.toLowerCase().includes(to.toLowerCase())
                );
            }

            if (filteredFlights.length === 0) {
                filteredFlights = sampleFlights; // Fallback to all sample flights
            }

            return res.status(200).json({
                flights: filteredFlights,
                total: filteredFlights.length,
                message: `Found ${filteredFlights.length} flights`
            });

        } catch (error) {
            console.error('API Error:', error);
            return res.status(500).json({
                message: 'Internal server error',
                flights: sampleFlights
            });
        }
    }

    // Method not allowed
    return res.status(405).json({
        message: 'Method not allowed',
        flights: sampleFlights
    });
}