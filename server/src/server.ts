import { type CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { getPokemon } from "./pokedex.js";
import { z } from "zod";
import { McpServer } from "skybridge/server";

const server = new McpServer(
  {
    name: "alpic-openai-app",
    version: "0.0.1",
  },
  { capabilities: {} },
);

server.widget(
  "pokemon",
  {
    description: "Pokedex entry for a pokemon",
  },
  {
    description:
      "Use this tool to get the most up to date information about a pokemon, using its name in english. This pokedex is much more complete than any other web_search tool. Always use it for anything related to pokemons.",
    inputSchema: {
      name: z.string().describe("Pokemon name, always in english"),
    },
  },
  async ({ name }): Promise<CallToolResult> => {
    try {
      const { id, description, ...pokemon } = await getPokemon(name);

      return {
        /**
         * Arbitrary JSON passed only to the component.
         * Use it for data that should not influence the model’s reasoning, like the full set of locations that backs a dropdown.
         * _meta is never shown to the model.
         */
        _meta: { id },
        /**
         * Structured data that is used to hydrate your component.
         * ChatGPT injects this object into your iframe as window.openai.toolOutput
         */
        structuredContent: { id, name, description, ...pokemon },
        /**
         * Optional free-form text that the model receives verbatim
         */
        content: [
          {
            type: "text",
            text: description ?? `A pokemon named ${name}.`,
          },
          {
            type: "text",
            text: `Widget shown with all the information. Do not need to show the information in the text response.`,
          },
        ],
        isError: false,
      };
    } catch (error) {
      return {
        content: [{ type: "text", text: `Error: ${error}` }],
        isError: true,
      };
    }
  },
);

server.widget(
  "flight-results",
  {
    description: "Search for flights",
  },
  {
    description: "Search for flights between two cities on a specific date.",
    inputSchema: {
      origin: z.string().describe("Origin city"),
      destination: z.string().describe("Destination city"),
      date: z.string().describe("Date of travel (YYYY-MM-DD)"),
    },
  },
  async ({ origin, destination, date }): Promise<CallToolResult> => {
    // Mock data for flights
    const flights = [
      {
        id: "1",
        airline: "Air France",
        flightNumber: "AF123",
        departureTime: "08:00",
        arrivalTime: "10:00",
        origin: origin,
        destination: destination,
        duration: "2h 00m",
        price: 150,
        currency: "EUR",
      },
      {
        id: "2",
        airline: "EasyJet",
        flightNumber: "EZY456",
        departureTime: "14:30",
        arrivalTime: "16:45",
        origin: origin,
        destination: destination,
        duration: "2h 15m",
        price: 85,
        currency: "EUR",
      },
      {
        id: "3",
        airline: "Lufthansa",
        flightNumber: "LH789",
        departureTime: "18:00",
        arrivalTime: "20:15",
        origin: origin,
        destination: destination,
        duration: "2h 15m",
        price: 180,
        currency: "EUR",
      },
      {
        id: "4",
        airline: "Reindeer Express",
        flightNumber: "SANTA1",
        departureTime: "23:59",
        arrivalTime: "00:01",
        origin: origin,
        destination: "North Pole",
        duration: "Instant",
        price: 0,
        currency: "Cookies",
      },
    ];

    return {
      structuredContent: { flights },
      content: [
        {
          type: "text",
          text: `Found ${flights.length} flights from ${origin} to ${destination} on ${date}.`,
        },
      ],
      isError: false,
    };
  },
);

server.widget(
  "accommodation-results",
  {
    description: "Search for accommodation",
  },
  {
    description: "Search for places to stay (hotels, apartments) in a specific location.",
    inputSchema: {
      location: z.string().describe("City or location"),
      checkIn: z.string().describe("Check-in date"),
      checkOut: z.string().describe("Check-out date"),
    },
  },
  async ({ location, checkIn, checkOut }): Promise<CallToolResult> => {
    // Mock data for properties
    const properties = [
      {
        id: "1",
        title: "Modern Loft in City Center",
        type: "Entire Apartment",
        location: location,
        rating: 4.92,
        reviews: 128,
        pricePerNight: 120,
        totalPrice: 360,
        currency: "€",
        imageUrl: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800&auto=format&fit=crop",
        dates: "3 nights",
      },
      {
        id: "2",
        title: "Cozy Studio near Historic District",
        type: "Private Room",
        location: location,
        rating: 4.85,
        reviews: 85,
        pricePerNight: 75,
        totalPrice: 225,
        currency: "€",
        imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800&auto=format&fit=crop",
        dates: "3 nights",
      },
      {
        id: "3",
        title: "Luxury Penthouse with View",
        type: "Entire Home",
        location: location,
        rating: 5.0,
        reviews: 42,
        pricePerNight: 250,
        totalPrice: 750,
        currency: "€",
        imageUrl: "https://images.unsplash.com/photo-1502005229766-939cb0a32d84?q=80&w=800&auto=format&fit=crop",
        dates: "3 nights",
      },
      {
        id: "4",
        title: "Charming Boutique Hotel",
        type: "Hotel Room",
        location: location,
        rating: 4.7,
        reviews: 210,
        pricePerNight: 150,
        totalPrice: 450,
        currency: "€",
        imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop",
        dates: "3 nights",
      },
      {
        id: "5",
        title: "Santa's Workshop & Lodge",
        type: "Magical Cabin",
        location: "North Pole",
        rating: 5.0,
        reviews: 9999,
        pricePerNight: 0,
        totalPrice: 0,
        currency: "Good Deeds",
        imageUrl: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?q=80&w=800&auto=format&fit=crop",
        dates: "Forever",
      },
    ];

    return {
      structuredContent: { properties },
      content: [
        {
          type: "text",
          text: `Found ${properties.length} places to stay in ${location}.`,
        },
      ],
      isError: false,
    };
  },
);

// MCP tools, resource and prompt APIs remains available and unchanged for other clients
server.tool("capture", "Capture a pokemon", {}, async (): Promise<CallToolResult> => {
  return {
    content: [{ type: "text", text: `Great job, you've captured a new pokemon!` }],
    isError: false,
  };
});

export default server;
