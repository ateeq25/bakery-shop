import { kitchenImages } from "./images";

export const orderSteps = [
  {
    title: "Choose your bakes",
    text: "Browse the shop, pick a size or flavour, and add your favourites to the cart.",
  },
  {
    title: "Tell us where and when",
    text: "Enter your delivery address and choose a date. We need at least two days' notice.",
  },
  {
    title: "Pay and we get baking",
    text: "Review your order and complete payment. We bake it fresh and bring it to your door.",
  },
];

// PLACEHOLDER reviews. Set this to false once you replace them with real ones.
export const testimonialsArePlaceholders = true;

export const testimonials = [
  {
    id: "review-1",
    name: "Amaka O.",
    detail: "Ordered a red velvet cake",
    rating: 5,
    quote:
      "The cake was the centrepiece of my sister's birthday. Moist, beautifully finished and delivered right on time.",
  },
  {
    id: "review-2",
    name: "Tunde A.",
    detail: "Ordered cupcakes and meat pies",
    rating: 5,
    quote:
      "Our office party disappeared in minutes. The meat pies were flaky and the cupcakes were gone before noon.",
  },
  {
    id: "review-3",
    name: "Zainab M.",
    detail: "Ordered a custom vanilla cake",
    rating: 5,
    quote:
      "Choosing the size and flavour online was easy, and the cake tasted even better than it looked.",
  },
  {
    id: "review-4",
    name: "Chisom E.",
    detail: "Ordered chocolate brownies",
    rating: 5,
    quote:
      "Rich, chocolatey and absolutely delicious. You can tell a lot of care goes into making these.",
  },
  {
    id: "review-5",
    name: "Fatima R.",
    detail: "Ordered a birthday cake",
    rating: 5,
    quote:
      "I shared a reference picture and they brought my idea to life beautifully. Everyone loved the cake.",
  },
  {
    id: "review-6",
    name: "David K.",
    detail: "Ordered a pastry box",
    rating: 5,
    quote:
      "Everything arrived fresh and neatly packaged. The croissants were especially good. I'll definitely order again.",
  },
  {
    id: "review-7",
    name: "Ngozi A.",
    detail: "Ordered a wedding cake",
    rating: 5,
    quote:
      "The cake looked stunning and tasted wonderful. It was exactly what we wanted for our special day.",
  },
];

export const kitchenPhotos = [
  { id: "dough", image: kitchenImages.dough, caption: "Rolling out the day's first dough" },
  { id: "batter", image: kitchenImages.batter, caption: "Red velvet batter, fresh from the whisk" },
  { id: "rolls", image: kitchenImages.rolls, caption: "Rolls cooling for the morning counter" },
  { id: "croissants", image: kitchenImages.croissants, caption: "Croissants dusted with sugar" },
  { id: "loaves", image: kitchenImages.loaves, caption: "Loaves resting on the tray" },
];