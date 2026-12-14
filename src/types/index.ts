export type PageRoute =
  | 'home'
  | 'shop'
  | 'collections'
  | 'skin-type'
  | 'about'
  | 'journal'
  | 'contact'
  | 'track-order'
  | 'account'
  | 'product';

export type ProductCategory =
  | 'Face Cleansers'
  | 'Face Serums'
  | 'Moisturisers'
  | 'Sunscreens'
  | 'Face Masks'
  | 'Toners'
  | 'Eye Care'
  | 'Body Care'
  | 'Lip Care';

export type SkinType =
  | 'Dry Skin'
  | 'Oily Skin'
  | 'Combination Skin'
  | 'Normal Skin'
  | 'Sensitive Skin';

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'name-asc'
  | 'rating-desc';

export interface ImageCropConfig {
  objectPosition?: string;
  scale?: number;
  filter?: string;
  flipX?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  collectionId: string;
  priceInr: number;
  volume: string;
  shortDescription: string;
  description: string;
  ingredients: string[];
  ritualStep: string;
  skinFeel: string;
  skinTypes: SkinType[];
  inStock: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  sampleRating: number;
  sampleReviewCount: number;
  imageUrl: string;
  imageCrop?: ImageCropConfig;
  tag?: string;
}

export interface CollectionItem {
  id: string;
  title: string;
  kicker: string;
  ritualTime: 'Morning' | 'Evening' | 'All Day';
  description: string;
  categoryFilter: ProductCategory | 'All';
  imageUrl: string;
}

export interface SkinTypeInfo {
  id: SkinType;
  subtitle: string;
  guidance: string;
  textureFocus: string;
  featuredIngredient: string;
  imageUrl: string;
}

export interface IngredientProfile {
  id: string;
  name: string;
  origin: string;
  role: string;
  description: string;
  searchKey: string;
  imageUrl: string;
  imageCrop?: ImageCropConfig;
}

export interface GiftCoffret {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  priceInr: number;
  includedProductIds: string[];
  imageUrl: string;
}

export interface JournalArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  excerpt: string;
  paragraphs: string[];
  imageUrl: string;
}

export interface SampleTestimonial {
  id: string;
  name: string;
  city: string;
  productUsed: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export type OrderStageName =
  | 'Order Placed'
  | 'Confirmed'
  | 'Packed'
  | 'Shipped'
  | 'Out for Delivery'
  | 'Delivered';

export interface OrderItemSummary {
  productId: string;
  name: string;
  volume: string;
  quantity: number;
  priceInr: number;
}

export interface DemoOrder {
  orderId: string;
  email: string;
  customerName: string;
  city: string;
  orderDate: string;
  estimatedDelivery: string;
  currentStageIndex: number;
  totalInr: number;
  items: OrderItemSummary[];
  isUserCreated?: boolean;
}
