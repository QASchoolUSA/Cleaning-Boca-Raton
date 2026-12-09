type OfferProps = {
    name: string;
    price?: string;
    description?: string;
};

type Props = {
    name: string;
    serviceType: string;
    description: string;
    url: string;
    image?: string;
    providerName?: string;
    providerImage?: string;
    areaServed?: string;
    offers?: OfferProps[];
};

export default function ServiceSchema({
    name,
    serviceType,
    description,
    url,
    image = 'https://cleaningbocaraton.com/boca-raton-cleaning-homepage.webp',
    providerName = 'Cleaning Boca Raton',
    providerImage = 'https://cleaningbocaraton.com/boca-raton-cleaning-homepage.webp',
    areaServed = 'Boca Raton, FL',
    offers = [],
}: Props) {
    const jsonLd: any = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name,
        serviceType,
        description,
        url,
        image,
        provider: {
            '@type': 'LocalBusiness',
            name: providerName,
            image: providerImage,
            priceRange: '$$',
            address: {
                '@type': 'PostalAddress',
                addressLocality: 'Boca Raton',
                addressRegion: 'FL',
                postalCode: '33432',
                addressCountry: 'US',
            },
        },
        areaServed: {
            '@type': 'City',
            name: areaServed,
        },
    };

    if (offers.length > 0) {
        jsonLd.hasOfferCatalog = {
            '@type': 'OfferCatalog',
            name: `${serviceType} Services`,
            itemListElement: offers.map((offer) => {
                const item: any = {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Service',
                        name: offer.name,
                    },
                };
                if (offer.price) {
                    item.priceSpecification = {
                        '@type': 'UnitPriceSpecification',
                        price: offer.price,
                        priceCurrency: 'USD',
                        unitText: 'service',
                    };
                }
                if (offer.description) {
                    item.description = offer.description;
                }
                return item;
            }),
        };
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
