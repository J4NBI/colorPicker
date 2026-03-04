"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import * as React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { CirclePlus } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  ColorPicker,
  ColorPickerAlphaSlider,
  ColorPickerArea,
  ColorPickerContent,
  ColorPickerEyeDropper,
  ColorPickerFormatSelect,
  ColorPickerHueSlider,
  ColorPickerInput,
  ColorPickerSwatch,
  ColorPickerTrigger,
} from "@/components/ui/color-picker";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const formSchema = z.object({
  primaryColor: z
    .string()
    .min(1, "Primary color is required")
    .regex(/^#([0-9A-F]{3}){1,2}$/i, "Must be a valid hex color"),
  secondaryColor: z
    .string()
    .min(1, "Secondary color is required")
    .regex(/^#([0-9A-F]{3}){1,2}$/i, "Must be a valid hex color"),
  accentColor: z
    .string()
    .min(1, "Accent color is required")
    .regex(/^#([0-9A-F]{3}){1,2}$/i, "Must be a valid hex color"),
});

type FormValues = z.infer<typeof formSchema>;

interface Theme {
  id: string;
  owner_id: string;
  // ---
  name: string;
  description: string | null;
  is_dark: boolean;
  color_primary: string;
  color_accent: string;
  color_bg: string;
  color_surface: string;
  color_text: string;
  font_family: string;
  density: string;
  // ---
  created_at: Date;
  updated_at: Date;
}

interface ColorPickerFormDemoProps {
  theme: Theme;
}

async function createTheme(data: FormData): Promise<void> {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        "Theme created with data:",
        Object.fromEntries(data.entries()),
      );
      resolve();
    }, 1000);
  });
}

export function ColorPickerFormDemo({ theme }: ColorPickerFormDemoProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      primaryColor: theme.color_primary,
      secondaryColor: theme.color_surface,
      accentColor: theme.color_accent,
    },
  });

  const getCssVar = (name: string, fallback = "#000000") => {
    if (typeof window === "undefined") return fallback;

    const value = getComputedStyle(document.documentElement)
      .getPropertyValue(name)
      .trim();

    return value || fallback;
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    console.log(formData.get("primaryColor"));
    formData.append(
      "secondaryColor",
      getCssVar("--secondary", theme.color_surface),
    );
    formData.append("accentColor", getCssVar("--accent", theme.color_accent));
    document.documentElement.style.setProperty(
      "--primary",
      formData.get("primaryColor")!.toString(),
    );
    document.documentElement.style.setProperty(
      "--secondary",
      input.secondaryColor,
    );
    document.documentElement.style.setProperty("--accent", input.accentColor);

    toast.success("Theme colors updated!");
  };

  const onReset = React.useCallback(() => {
    form.reset();
  }, [form]);

  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button variant="outline">
            <CirclePlus /> User Theme
          </Button>
        </DialogTrigger>
        <DialogContent>
          <Form {...form}>
            <form
              onSubmit={onSubmit}
              className="flex w-full max-w-md flex-col gap-4 rounded-md border p-6 shadow-sm"
            >
              <div className="flex flex-col gap-1">
                <h3 className="font-semibold text-lg">Theme Colors</h3>
                <p className="text-muted-foreground text-sm">
                  {"Configure your application's color scheme"}
                </p>
              </div>
              <FormField
                control={form.control}
                name="primaryColor"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Primary Color</FormLabel>
                    <FormControl>
                      <ColorPicker
                        value={field.value}
                        name="primaryColor"
                        onValueChange={field.onChange}
                        defaultFormat="hex"
                      >
                        <div className="flex items-center gap-3">
                          <ColorPickerTrigger asChild>
                            <Button
                              variant="outline"
                              className="flex items-center gap-2 px-3"
                            >
                              <ColorPickerSwatch className="size-4" />
                              {field.value}
                            </Button>
                          </ColorPickerTrigger>
                        </div>
                        <ColorPickerContent>
                          <ColorPickerArea />
                          <div className="flex items-center gap-2">
                            <ColorPickerEyeDropper />
                            <div className="flex flex-1 flex-col gap-2">
                              <ColorPickerHueSlider />
                              <ColorPickerAlphaSlider />
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <ColorPickerFormatSelect />
                            <ColorPickerInput />
                          </div>
                        </ColorPickerContent>
                      </ColorPicker>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="secondaryColor"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Secondary Color</FormLabel>
                    <FormControl>
                      <ColorPicker
                        value={field.value}
                        onValueChange={field.onChange}
                        defaultFormat="hex"
                      >
                        <div className="flex items-center gap-3">
                          <ColorPickerTrigger asChild>
                            <Button
                              variant="outline"
                              className="flex items-center gap-2 px-3"
                            >
                              <ColorPickerSwatch className="size-4" />
                              {field.value}
                            </Button>
                          </ColorPickerTrigger>
                        </div>
                        <ColorPickerContent>
                          <ColorPickerArea />
                          <div className="flex items-center gap-2">
                            <ColorPickerEyeDropper />
                            <div className="flex flex-1 flex-col gap-2">
                              <ColorPickerHueSlider />
                              <ColorPickerAlphaSlider />
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <ColorPickerFormatSelect />
                            <ColorPickerInput />
                          </div>
                        </ColorPickerContent>
                      </ColorPicker>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="accentColor"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Accent Color</FormLabel>
                    <FormControl>
                      <ColorPicker
                        value={field.value}
                        onValueChange={field.onChange}
                        defaultFormat="hex"
                      >
                        <div className="flex items-center gap-3">
                          <ColorPickerTrigger asChild>
                            <Button
                              variant="outline"
                              className="flex items-center gap-2 px-3"
                            >
                              <ColorPickerSwatch className="size-4" />
                              {field.value}
                            </Button>
                          </ColorPickerTrigger>
                        </div>
                        <ColorPickerContent>
                          <ColorPickerArea />
                          <div className="flex items-center gap-2">
                            <ColorPickerEyeDropper />
                            <div className="flex flex-1 flex-col gap-2">
                              <ColorPickerHueSlider />
                              <ColorPickerAlphaSlider />
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <ColorPickerFormatSelect />
                            <ColorPickerInput />
                          </div>
                        </ColorPickerContent>
                      </ColorPicker>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={onReset}>
                  Reset
                </Button>
                <Button type="submit">Save Theme</Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </form>
    </Dialog>
  );
}

export default ColorPickerFormDemo;
