/**
 * DEMONSTRATION DATA for the homepage.
 * Replaced by Supabase queries in Phase 3. Photos are optional: drop files at the
 * paths below (inside /public) and they appear automatically; until then a branded
 * placeholder shows.
 */
import type { IconName, SampleDog, SamplePost, SampleProduct, SampleTestimonial } from "@/types";

export const trustItems: { icon: IconName; lines: [string, string] }[] = [
  { icon: "paw", lines: ["Verified Breeders", "& Healthy Puppies"] },
  { icon: "shield", lines: ["Premium Dog Food", "& Care Products"] },
  { icon: "scissors", lines: ["Professional", "Grooming Services"] },
  { icon: "cap", lines: ["Expert Training", "Programmes"] },
  { icon: "heart", lines: ["Trusted Care", "& Support"] },
];

export const categories: {
  title: string;
  description: string;
  cta: string;
  href: string;
  icon: IconName;
  image: string;
}[] = [
  { title: "Find a Dog", description: "Browse breeds & puppies", cta: "Explore Dogs", href: "/dogs", icon: "paw", image: "/images/dogs/boerbel.jpg" },
  { title: "Dog Food", description: "Nutrition for every breed", cta: "Shop Food", href: "/dog-food", icon: "bone", image: "/images/categories/dog-food.jpg" },
  { title: "Accessories & Care", description: "Toys, collars, beds & more", cta: "Browse Products", href: "/shop", icon: "bag", image: "/images/categories/accessories.jpg" },
  { title: "Grooming", description: "Pamper your dog", cta: "Book Grooming", href: "/grooming", icon: "scissors", image: "/images/categories/grooming.jpg" },
  { title: "Training", description: "Build good behaviour", cta: "Book Training", href: "/training", icon: "cap", image: "/images/categories/training.jpg" },
];

export const sampleProducts: SampleProduct[] = [
  { id: "p1", name: "Royal Canin Adult Dog Food", brand: "Royal Canin", category: "Dog Food", price: 3500, image: "/images/products/royal-canin-adult.png", icon: "bone", availability: "on_request" },
  { id: "p2", name: "Pedigree Dry Food 3kg", brand: "Pedigree", category: "Dog Food", price: 2800, image: "/images/products/pedigree-dry-3kg.jpg", icon: "bone", availability: "on_request" },
  { id: "p3", name: "KONG Classic Toy", brand: "KONG", category: "Toys", price: 1200, image: "/images/products/kong-classic.png", icon: "dog", availability: "on_request" },
  { id: "p4", name: "Dog Bed, Large", brand: "Store brand", category: "Beds", price: 4200, image: "/images/products/dog-bed-large.png", icon: "bed", availability: "on_request" },
  { id: "p5", name: "Retractable Leash, Medium", brand: "Store brand", category: "Leashes", price: 1800, image: "/images/products/retractable-leash.png", icon: "paw", availability: "on_request" },
  { id: "p6", name: "Dog Shampoo 500ml", brand: "Store brand", category: "Grooming & Hygiene", price: 950, image: "/images/products/dog-shampoo.png", icon: "scissors", availability: "on_request" },
  { id: "p7", name: "Puppy Dry Food 2kg", brand: "Pedigree", category: "Dog Food", price: 2400, image: "/images/products/puppy-food-2kg.png", icon: "bone", availability: "on_request" },
];

export const sampleDogs: SampleDog[] = [
  { id: "d1", name: "Simba", breed: "Boerbel", age: "10 weeks", gender: "Male", location: "Nairobi", image: "/images/dogs/boerbel.jpg" },
  { id: "d2", name: "Zuri", breed: "Caucasian", age: "12 weeks", gender: "Female", location: "Nairobi", image: "/images/dogs/caucasian.jpg" },
  { id: "d3", name: "Rex", breed: "German Shepherd", age: "5 months", gender: "Male", location: "Nairobi", image: "/images/dogs/gsd puppy.jpg" },
  { id: "d4", name: "Amber", breed: "Black Shepherd", age: "9 weeks", gender: "Female", location: "Nairobi", image: "/images/dogs/black shepherd.jpg" },
];

export const whyChoosePoints = [
  "Complete dog-care solutions",
  "Trusted and verified breeders",
  "Premium quality products",
  "Professional grooming and training",
  "Friendly customer support",
];

export const howItWorks: { icon: IconName; title: string; text: string }[] = [
  { icon: "search", title: "Browse", text: "Explore dogs, food, accessories and services at your own pace." },
  { icon: "list", title: "Build your enquiry list", text: "Tap Add to Enquiry on products you like. The list is saved on your device." },
  { icon: "message", title: "Confirm on WhatsApp", text: "Send one message and we reply with availability, delivery and next steps. No online payment needed." },
];

export const testimonials: SampleTestimonial[] = [
  { id: "t1", name: "Sarah Wanjiku", rating: 5, quote: "Excellent service! My puppy is healthy and the products are top-notch.", avatar: "/images/testimonials/sarah.jpg" },
  { id: "t2", name: "David Muriithi", rating: 5, quote: "Professional grooming and very friendly staff. Highly recommended!", avatar: "/images/testimonials/david.jpg" },
  { id: "t3", name: "Amina Njeri", rating: 5, quote: "The training sessions have made a big difference. Thank you!", avatar: "/images/testimonials/amina.jpg" },
];

export const blogCategories = [
  { label: "Dog Nutrition", slug: "dog-nutrition" },
  { label: "Puppy Care", slug: "puppy-care" },
  { label: "Grooming Tips", slug: "dog-grooming" },
  { label: "Dog Training", slug: "dog-training" },
  { label: "Breed Information", slug: "dog-breeds" },
];

export const samplePosts: SamplePost[] = [
  { id: "b1", category: "Dog Nutrition", title: "What to feed your puppy in the first six months", excerpt: "A simple guide to choosing a puppy food and setting a feeding routine.", image: "/images/blog/puppy.jpg" },
  { id: "b2", category: "Dog Training", title: "Teaching a reliable recall, step by step", excerpt: "Short daily sessions that build a dog who comes when called.", image: "/images/blog/recall-training.jpg" },
  { id: "b3", category: "Dog Grooming", title: "Brushing basics for every coat type", excerpt: "How often to brush, which tools to use and how to keep it stress-free.", image: "/images/blog/boerbel.jpg" },
];
