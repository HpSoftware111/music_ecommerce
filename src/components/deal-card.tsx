import Image from 'next/image';
import { Star, Tag } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';

export type Deal = {
  id: string;
  itemName: string;
  marketplace: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  rating: number;
  imageUrl: string;
  aiHint?: string;
};

type DealCardProps = {
  deal: Deal;
};

export function DealCard({ deal }: DealCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden group transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 rounded-xl border-border/80">
      <CardHeader className="p-0 relative">
        <div className="aspect-[4/3] relative">
          <Image
            src={deal.imageUrl}
            alt={deal.itemName}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={deal.aiHint}
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
        <Badge
          variant="destructive"
          className="absolute top-4 right-4 text-base font-bold py-1 px-3"
        >
          {deal.discountPercentage}% OFF
        </Badge>
        <div className="absolute bottom-4 left-4">
           <div className="flex items-center text-sm text-primary-foreground/90 gap-2 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full">
              <Tag className="w-4 h-4" />
              <span className="font-semibold">{deal.marketplace}</span>
           </div>
        </div>
      </CardHeader>
      <CardContent className="p-5 flex-1 flex flex-col">
        <CardTitle className="text-xl leading-tight mb-2 group-hover:text-primary transition-colors">
          {deal.itemName}
        </CardTitle>
        <div className="flex-grow" />
        <div className="flex justify-between items-end pt-4">
          <div>
            <p className="text-sm text-muted-foreground line-through">
              ${deal.originalPrice.toFixed(2)}
            </p>
            <p className="text-3xl font-extrabold text-primary">
              ${deal.price.toFixed(2)}
            </p>
          </div>
          <div className="flex items-center gap-1 text-lg font-bold">
            <Star className="w-5 h-5 text-yellow-500 fill-yellow-400" />
            <span>{deal.rating}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-3 bg-secondary/30">
        <Button className="w-full" size="lg">View Deal</Button>
      </CardFooter>
    </Card>
  );
}
