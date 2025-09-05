"use client";

import { useFormState, useFormStatus } from "react-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { handleGenerateDealThreshold } from "@/app/deal-threshold/actions";
import { useEffect } from "react";

const formSchema = z.object({
  dealDescription: z
    .string()
    .min(10, {
      message: "Please describe the deal in at least 10 characters.",
    })
    .max(200, {
      message: "Description must not be longer than 200 characters.",
    }),
});

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Sparkles className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Threshold
        </>
      )}
    </Button>
  );
}

export function DealThresholdForm() {
  const { toast } = useToast();
  const [state, formAction] = useFormState(handleGenerateDealThreshold, {
    success: false,
    message: "",
    threshold: "",
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      dealDescription: "",
    },
    // Pass the form state to the form
    // so it can display errors
    errors: state?.errors,
  });

  useEffect(() => {
    if (!state.success && state.message) {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.message,
      });
    }
  }, [state, toast]);


  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="text-primary" />
          AI-Powered Deal Threshold Generator
        </CardTitle>
        <CardDescription>
          Describe the deal you&apos;re looking for, and our AI will create a
          smart threshold to catch it for you. For example: &quot;a 50% discount on Nike running shoes&quot;.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form action={formAction} className="space-y-6">
            <FormField
              control={form.control}
              name="dealDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Deal Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'A discount on Sony headphones at Best Buy'"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end">
              <SubmitButton />
            </div>
          </form>
        </Form>
        
        {state.success && state.threshold && (
          <div className="mt-8 p-4 border-2 border-dashed rounded-lg bg-secondary/50">
            <h3 className="font-semibold text-lg mb-2">Generated Threshold:</h3>
            <pre className="text-sm bg-background p-4 rounded-md whitespace-pre-wrap font-mono text-primary">
              <code>{state.threshold}</code>
            </pre>
            <p className="text-xs text-muted-foreground mt-2">
              This threshold will be used to monitor deals for you.
            </p>
          </div>
        )}

      </CardContent>
    </Card>
  );
}
