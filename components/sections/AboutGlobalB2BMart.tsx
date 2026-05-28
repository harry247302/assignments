export function AboutGlobalB2BMart() {
  const paragraphs = [
    "GlobalB2BMart is one of India's leading B2B marketplaces dedicated to connecting buyers, suppliers, manufacturers, exporters, and wholesalers across India and international markets. Our platform is designed to simplify business networking and create valuable trade opportunities for businesses of all sizes. We help companies expand their digital presence, generate quality leads, and grow successfully in competitive markets.",
    "At GlobalB2BMart, we believe that every business deserves access to trusted suppliers and genuine buyers. Our platform acts as a bridge between businesses, enabling secure and smooth communication for trade and long-term partnerships. With a user-friendly interface and advanced digital solutions, we make it easier for businesses to discover products, connect with verified partners, and increase their market reach.",
    "We serve multiple industries including agriculture, electronics, industrial equipment, fashion, medical supplies, construction materials, food products, machinery, and many more. Our goal is to create a strong ecosystem where businesses can grow together through reliable B2B connections and modern digital tools.",
    "GlobalB2BMart provides a wide range of business solutions including product listing, lead generation, website development, SEO services, digital marketing, catalog creation, branding, and online business promotion. Our services are designed to help businesses improve visibility, strengthen branding, and attract more customers in both domestic and global markets.",
    "We focus strongly on trust, reliability, and customer satisfaction. Every business on our platform gets access to professional support and scalable solutions tailored to its growth needs. Whether you are a startup, wholesaler, manufacturer, or exporter, GlobalB2BMart offers the right platform to help your business expand efficiently.",
    "Our vision is to become a globally trusted B2B marketplace that empowers businesses through technology, innovation, and seamless trade solutions. We continuously work towards creating a secure and growth-oriented environment where businesses can build strong partnerships and achieve long-term success.",
  ];

  return (
    <section
      className="bg-white container mx-auto max-w-7xl p-5 mt-4 rounded-lg mb-4"
      aria-labelledby="about-globalb2bmart"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2
          id="about-globalb2bmart"
          className="mb-6 text-xl font-bold text-foreground sm:text-2xl"
        >
          About GlobalB2BMart
        </h2>
        <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base sm:leading-7">
          {paragraphs.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
