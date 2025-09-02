
export const translations = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        transport: 'Transport',
        accommodation: 'Accommodation',
        packing: 'Packing',
      },
      home: {
        title:
          'Welcome to <span class="text-code-keyword">Randonneur</span>, your AI travel sidekick',
        description: `
        <span class="text-code-comment">// Your AI-powered travel planning assistant</span><br/>
        <span class="text-code-keyword">const</span> <span class="text-code-variable">plan</span> = <span class="text-code-function">useTravelPlanner</span>({
          <span class="text-code-variable">destination</span>: <span class="text-code-string">'anywhere'</span>,
          <span class="text-code-variable">with</span>: <span class="text-code-string">'AI-Magic'</span>
        });
        `,
        cards: {
          transport: {
            title: 'Transport Advisor',
            description:
              'Find the best way to get from A to B. Compare flights, trains, and buses to find the cheapest, fastest, or most scenic route.',
            link: 'Plan transport',
          },
          accommodation: {
            title: 'Accommodation Finder',
            description:
              'Discover the perfect place to stay. Get recommendations for hotels, hostels, and apartments based on your budget and travel style.',
            link: 'Find accommodation',
          },
          packing: {
            title: 'Packing List Generator',
            description:
              'Never forget a thing. Get a personalized packing list based on your destination, trip duration, and planned activities.',
            link: 'Create packing list',
          },
        },
      },
      transport: {
        form: {
          title: `<span class="text-code-function">getTransportAdvice</span>(<span class="text-code-variable">from</span>, <span class="text-code-variable">to</span>, <span class="text-code-variable">travelStyle</span>)`,
          description: `<span class="text-code-comment">// Tell us your travel details, and we'll find the best transport options.</span>`,
          from: 'From',
          from_placeholder: 'e.g., Paris, France',
          to: 'To',
          to_placeholder: 'e.g., Singapore',
          travel_style: 'Travel Style',
          travel_style_placeholder: 'Select your travel style',
          travel_style_options: {
            solo: 'Solo',
            couple: 'Couple',
            family: 'Family',
            backpacker: 'Backpacker',
          },
          button_submit: 'Get Advice',
          button_loading: 'Getting Advice...',
          loading_text: 'Analyzing routes...',
        },
        advice: {
          title: 'Your Transport Options',
          modes: {
            flight: 'Flights',
            train: 'Trains',
            bus: 'Buses',
          },
          details: {
            providers: 'Providers',
            travelTime: 'Travel Time',
            estimatedPrice: 'Estimated Price',
            bookingTips: 'Booking Tips',
            layovers: 'Popular Layovers',
          },
        },
      },
      accommodation: {
        form: {
          title: `<span class="text-code-function">getAccommodationAdvice</span>(<span class="text-code-variable">destination</span>, <span class="text-code-variable">budget</span>, <span class="text-code-variable">travelStyle</span>)`,
          description: `<span class="text-code-comment">// Let us know where you're going and your preferences to get tailored advice.</span>`,
          destination: 'Destination',
          destination_placeholder: 'e.g., Singapore',
          budget: 'Budget',
          budget_placeholder: 'Select your budget',
          budget_options: {
            budget: 'Budget',
            'mid-range': 'Mid-range',
            luxury: 'Luxury',
          },
          travel_style: 'Travel Style',
          travel_style_placeholder: 'Select your travel style',
          travel_style_options: {
            solo: 'Solo',
            couple: 'Couple',
            family: 'Family',
            backpacker: 'Backpacker',
          },
          button_submit: 'Get Advice',
          button_loading: 'Finding Places...',
          loading_text: 'Scouting neighborhoods...',
        },
        advice: {
          title: 'Your Accommodation Intel',
          neighborhoods: {
            title: 'Top Neighborhoods',
          },
          accommodationTypes: {
            title: 'Types of Accommodation',
            pros: 'Pros',
            cons: 'Cons',
            reviewSummary: 'Review & Sentiment Summary',
          },
          bookingTips: {
            title: 'Booking Tips & Tricks',
          },
        },
      },
      packing: {
        form: {
          title: `<span class="text-code-function">generatePackingList</span>(<span class="text-code-variable">destination</span>, <span class="text-code-variable">tripType</span>, <span class="text-code-variable">duration</span>)`,
          description: `<span class="text-code-comment">// Provide your trip details and we'll generate a personalized packing list.</span>`,
          destination: 'Destination',
          destination_placeholder: 'e.g., Bali, Indonesia',
          trip_type: 'Trip Type',
          trip_type_placeholder: 'Select trip type',
          trip_type_options: {
            beach: 'Beach Holiday',
            city: 'City Break',
            adventure: 'Adventure/Trekking',
            business: 'Business Trip',
          },
          duration: 'Trip Duration (days)',
          duration_placeholder: 'e.g., 7',
          button_submit: 'Generate List',
          button_loading: 'Generating...',
          loading_text: 'Packing your digital bags...',
        },
        list: {
          title: 'Your Personalized Packing List',
        },
      },
      footer: {
        made_by:
          'Made by Backpackers with love <span class="text-red-500 inline-block align-middle"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="0" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v2h2v2h2v2h2v2h2v-2h2v-2h2v-2h2V9h-2v2h-2v2h-2v2h-2v-2H8v-2H6V9H4zM6 7V5h2V3h2V1h2v2h2v2h2v2h-2V7h-2V5h-2v2H6zm10 0h2V5h-2v2zM8 5H6v2H4v2h2V7h2V5z"></path></svg></span>',
      },
    },
  },
  fr: {
    translation: {
      nav: {
        home: 'Accueil',
        transport: 'Transport',
        accommodation: 'Hébergement',
        packing: 'Valise',
      },
      home: {
        title:
          'Bienvenue sur <span class="text-code-keyword">Randonneur</span>, votre compagnon de voyage IA',
        description: `
        <span class="text-code-comment">// Votre assistant de planification de voyage alimenté par l'IA</span><br/>
        <span class="text-code-keyword">const</span> <span class="text-code-variable">plan</span> = <span class="text-code-function">useTravelPlanner</span>({
          <span class="text-code-variable">destination</span>: <span class="text-code-string">'n'importe où'</span>,
          <span class="text-code-variable">avec</span>: <span class="text-code-string">'IA-Magique'</span>
        });
        `,
        cards: {
          transport: {
            title: 'Conseiller Transport',
            description:
              "Trouvez le meilleur moyen d'aller de A à B. Comparez les vols, les trains et les bus pour trouver l'itinéraire le moins cher, le plus rapide ou le plus pittoresque.",
            link: 'Planifier le transport',
          },
          accommodation: {
            title: "Recherche d'Hébergement",
            description:
              "Découvrez l'endroit idéal pour séjourner. Obtenez des recommandations d'hôtels, d'auberges et d'appartements en fonction de votre budget et de votre style de voyage.",
            link: 'Trouver un hébergement',
          },
          packing: {
            title: 'Générateur de Liste de Valise',
            description:
              "N'oubliez plus jamais rien. Obtenez une liste de colisage personnalisée en fonction de votre destination, de la durée de votre voyage et des activités prévues.",
            link: 'Créer une liste',
          },
        },
      },
      transport: {
        form: {
          title: `<span class="text-code-function">getTransportAdvice</span>(<span class="text-code-variable">de</span>, <span class="text-code-variable">vers</span>, <span class="text-code-variable">styleDeVoyage</span>)`,
          description: `<span class="text-code-comment">// Indiquez-nous les détails de votre voyage et nous trouverons les meilleures options.</span>`,
          from: 'De',
          from_placeholder: 'ex: Paris, France',
          to: 'Vers',
          to_placeholder: 'ex: Singapour',
          travel_style: 'Style de voyage',
          travel_style_placeholder: 'Sélectionnez votre style de voyage',
          travel_style_options: {
            solo: 'Solo',
            couple: 'Couple',
            family: 'Famille',
            backpacker: 'Routard',
          },
          button_submit: 'Obtenir des conseils',
          button_loading: 'Recherche...',
          loading_text: 'Analyse des itinéraires...',
        },
        advice: {
          title: 'Vos Options de Transport',
          modes: {
            flight: 'Vols',
            train: 'Trains',
            bus: 'Bus',
          },
          details: {
            providers: 'Fournisseurs',
            travelTime: 'Temps de trajet',
            estimatedPrice: 'Prix estimé',
            bookingTips: 'Conseils de réservation',
            layovers: 'Escales populaires',
          },
        },
      },
      accommodation: {
        form: {
          title: `<span class="text-code-function">getAccommodationAdvice</span>(<span class="text-code-variable">destination</span>, <span class="text-code-variable">budget</span>, <span class="text-code-variable">styleDeVoyage</span>)`,
          description: `<span class="text-code-comment">// Indiquez-nous où vous allez et vos préférences pour obtenir des conseils sur mesure.</span>`,
          destination: 'Destination',
          destination_placeholder: 'ex: Singapour',
          budget: 'Budget',
          budget_placeholder: 'Sélectionnez votre budget',
          budget_options: {
            budget: 'Économique',
            'mid-range': 'Moyenne gamme',
            luxury: 'Luxe',
          },
          travel_style: 'Style de voyage',
          travel_style_placeholder: 'Sélectionnez votre style de voyage',
          travel_style_options: {
            solo: 'Solo',
            couple: 'Couple',
            family: 'Famille',
            backpacker: 'Routard',
          },
          button_submit: 'Obtenir des conseils',
          button_loading: 'Recherche de lieux...',
          loading_text: 'Exploration des quartiers...',
        },
        advice: {
          title: 'Infos sur votre hébergement',
          neighborhoods: {
            title: 'Meilleurs quartiers',
          },
          accommodationTypes: {
            title: "Types d'hébergement",
            pros: 'Avantages',
            cons: 'Inconvénients',
            reviewSummary: 'Synthèse des avis et sentiments',
          },
          bookingTips: {
            title: 'Conseils et astuces de réservation',
          },
        },
      },
      packing: {
        form: {
          title: `<span class="text-code-function">generatePackingList</span>(<span class="text-code-variable">destination</span>, <span class="text-code-variable">typeDeVoyage</span>, <span class="text-code-variable">duree</span>)`,
          description: `<span class="text-code-comment">// Fournissez les détails de votre voyage et nous générerons une liste de valise personnalisée.</span>`,
          destination: 'Destination',
          destination_placeholder: 'ex: Bali, Indonésie',
          trip_type: 'Type de voyage',
          trip_type_placeholder: 'Sélectionnez le type de voyage',
          trip_type_options: {
            beach: 'Vacances à la plage',
            city: 'City Break',
            adventure: 'Aventure/Trekking',
            business: "Voyage d'affaires",
          },
          duration: 'Durée du voyage (jours)',
          duration_placeholder: 'ex: 7',
          button_submit: 'Générer la liste',
          button_loading: 'Génération...',
          loading_text: 'Préparation de vos bagages numériques...',
        },
        list: {
          title: 'Votre Liste de Valise Personnalisée',
        },
      },
      footer: {
        made_by:
          'Fait par des Routards avec amour <span class="text-red-500 inline-block align-middle"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="0" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v2h2v2h2v2h2v2h2v-2h2v-2h2v-2h2V9h-2v2h-2v2h-2v2h-2v-2H8v-2H6V9H4zM6 7V5h2V3h2V1h2v2h2v2h2v2h-2V7h-2V5h-2v2H6zm10 0h2V5h-2v2zM8 5H6v2H4v2h2V7h2V5z"></path></svg></span>',
      },
    },
  },
};
