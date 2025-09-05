import Image from 'next/image';
import { Search, ListFilter, ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DealCard, type Deal } from '@/components/deal-card';
import { AppHeader } from '@/components/layout/header';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import {
  Card,
  CardContent,
} from '@/components/ui/card';

const featuredDeals: Deal[] = [
  {
    id: '1',
    itemName: 'ProMax Wireless Headphones',
    marketplace: 'ElectroMart',
    price: 149.99,
    originalPrice: 249.99,
    discountPercentage: 40,
    rating: 4.5,
    imageUrl: 'https://picsum.photos/600/400?id=1',
    aiHint: 'headphones electronics'
  },
  {
    id: '2',
    itemName: 'AirFlex Running Shoes',
    marketplace: 'SportyStuff',
    price: 79.5,
    originalPrice: 120.0,
    discountPercentage: 34,
    rating: 4.8,
    imageUrl: 'https://picsum.photos/600/400?id=2',
    aiHint: 'running shoes'
  },
  {
    id: '3',
    itemName: 'Organic Green Tea - 100 Bags',
    marketplace: 'Gourmet Pantry',
    price: 12.99,
    originalPrice: 19.99,
    discountPercentage: 35,
    rating: 4.9,
    imageUrl: 'https://picsum.photos/600/400?id=3',
    aiHint: 'organic tea'
  },
  {
    id: '4',
    itemName: 'SmartHome Hub Pro',
    marketplace: 'TechConnect',
    price: 99.0,
    originalPrice: 149.0,
    discountPercentage: 34,
    rating: 4.3,
    imageUrl: 'https://picsum.photos/600/400?id=4',
    aiHint: 'smart home'
  },
  {
    id: '5',
    itemName: 'Vintage Leather Backpack',
    marketplace: 'TrendyTraveler',
    price: 89.99,
    originalPrice: 180.0,
    discountPercentage: 50,
    rating: 4.7,
    imageUrl: 'https://picsum.photos/600/400?id=5',
    aiHint: 'leather backpack'
  },
  {
    id: '6',
    itemName: 'Professional 24-Piece Knife Set',
    marketplace: 'KitchenWiz',
    price: 199.99,
    originalPrice: 349.99,
    discountPercentage: 43,
    rating: 4.9,
    imageUrl: 'https://picsum.photos/600/400?id=6',
    aiHint: 'knife set'
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col h-full">
      <AppHeader title="Dashboard" />
      <main className="flex-1 p-4 md:p-6 lg:p-8 space-y-8 overflow-y-auto">
        <section className="relative w-full h-96 rounded-2xl overflow-hidden">
          <Image
            src="https://picsum.photos/1200/400?id=hero"
            alt="Hero image"
            fill
            className="object-cover"
            data-ai-hint="shopping sale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
            <Badge variant="secondary" className="mb-4">
              NEW
            </Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-shadow-lg">
              Unlock Unbeatable Deals
            </h1>
            <p className="max-w-2xl text-lg md:text-xl text-white/80 mb-8">
              Your AI-powered assistant for finding the best prices on the products you love.
            </p>
            <div className="w-full max-w-xl">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="I'm looking for..."
                  className="w-full pl-12 pr-28 text-base h-14 rounded-full bg-white/90 text-foreground"
                />
                <Button size="lg" className="absolute right-2 top-1/2 -translate-y-1/2 h-11 rounded-full px-6">
                  Search
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold tracking-tight">Featured Deals</h2>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <ListFilter className="mr-2 h-4 w-4" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <ArrowUpDown className="mr-2 h-4 w-4" />
                Sort
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
            {featuredDeals.map((deal) => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
