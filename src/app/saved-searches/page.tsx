import { AppHeader } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart } from "lucide-react";
import Link from "next/link";

export default function SavedSearchesPage() {
  return (
    <div className="flex flex-col h-full">
      <AppHeader title="Saved Searches" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <Card>
          <CardHeader>
            <CardTitle>Your Saved Searches</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center text-center border-2 border-dashed rounded-lg p-12 min-h-[300px]">
              <Heart className="w-16 h-16 text-muted-foreground/50 mb-4" />
              <h3 className="text-xl font-semibold mb-2">No Saved Searches Yet</h3>
              <p className="text-muted-foreground mb-6">
                Save a search to get notified about new deals.
              </p>
              <Button asChild>
                <Link href="/">Find Deals</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
