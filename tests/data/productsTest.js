import { Product, Clothing, Appliance } from "../../data/products.js";

describe('Test suite : For classes', () => {
  it('Test for Product class', () => {
    const product1 = new Product({
      id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      image: "images/products/athletic-cotton-socks-6-pairs.jpg",
      name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
      rating: {
        stars: 4.5,
        count: 87
      },
      priceCents: 1090,
      keywords: [
        "socks",
        "sports",
        "apparel"
      ]
    });
    expect(product1.id).toBe('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(product1.image).toBe('images/products/athletic-cotton-socks-6-pairs.jpg');
    expect(product1.name).toBe('Black and Gray Athletic Cotton Socks - 6 Pairs');
    expect(product1.priceCents).toBe(1090);
    expect(product1.rating.stars).toBe(4.5);
    expect(product1.rating.count).toBe(87);
    expect(product1.getPrice()).toBe('$10.90');
    expect(product1.getStarsUrl()).toBe('images/ratings/rating-45.png');
    expect(product1.extraInfoHtml()).toBe('');
  });
  it('Test for Clothing class', () => {
    const clothingProduct1 = new Clothing({
    id: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
    image: "images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg",
    name: "Adults Plain Cotton T-Shirt - 2 Pack",
    rating: {
      stars: 4.5,
      count: 56
    },
    priceCents: 799,
    keywords: [
      "tshirts",
      "apparel",
      "mens"
    ],
    type: "clothing",
    sizeChartLink: "images/clothing-size-chart.png"
  });
    expect(clothingProduct1.id).toBe('83d4ca15-0f35-48f5-b7a3-1ea210004f2e');
    expect(clothingProduct1.image).toBe('images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg');
    expect(clothingProduct1.name).toBe('Adults Plain Cotton T-Shirt - 2 Pack');
    expect(clothingProduct1.priceCents).toBe(799);
    expect(clothingProduct1.sizeChartLink).toBe('images/clothing-size-chart.png');
    expect(clothingProduct1.rating.stars).toBe(4.5);
    expect(clothingProduct1.rating.count).toBe(56);
    expect(clothingProduct1.getPrice()).toBe('$7.99');
    expect(clothingProduct1.getStarsUrl()).toBe('images/ratings/rating-45.png');
    expect(clothingProduct1.extraInfoHtml()).toContain('Size Chart');
    expect(clothingProduct1.extraInfoHtml()).toContain('images/clothing-size-chart.png');
  });
  it('Test for Appliance class', () => {
    const applianceProduct1 = new Appliance({
    id: "77a845b1-16ed-4eac-bdf9-5b591882113d",
    image: "images/products/countertop-blender-64-oz.jpg",
    name: "Countertop Blender - 64oz, 1400 Watts",
    rating: {
      stars: 4,
      count: 3
    },
    priceCents: 10747,
    keywords: [
      "food blenders",
      "kitchen",
      "appliances"
    ],
    type: "appliances",
    instructionsLink: "images/appliance-instructions.png",
    warrantyLink: "images/appliance-warranty.png"
  });
    expect(applianceProduct1.id).toBe('77a845b1-16ed-4eac-bdf9-5b591882113d');
    expect(applianceProduct1.image).toBe('images/products/countertop-blender-64-oz.jpg');
    expect(applianceProduct1.name).toBe('Countertop Blender - 64oz, 1400 Watts');
    expect(applianceProduct1.priceCents).toBe(10747);
    expect(applianceProduct1.instructionsLink).toBe('images/appliance-instructions.png');
    expect(applianceProduct1.warrantyLink).toBe('images/appliance-warranty.png');
    expect(applianceProduct1.rating.stars).toBe(4);
    expect(applianceProduct1.rating.count).toBe(3);
    expect(applianceProduct1.getPrice()).toBe('$107.47');
    expect(applianceProduct1.getStarsUrl()).toBe('images/ratings/rating-40.png');
    expect(applianceProduct1.extraInfoHtml()).toContain('Instructions');
    expect(applianceProduct1.extraInfoHtml()).toContain('Warranty');
    expect(applianceProduct1.extraInfoHtml()).toContain('images/appliance-instructions.png');
    expect(applianceProduct1.extraInfoHtml()).toContain('images/appliance-warranty.png');
  });
});