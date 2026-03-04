import { ColorPickerFormDemo } from "@/components/ColorSettings";

interface Theme {
  id: string;
  owner_id: string;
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
  created_at: Date;
  updated_at: Date;
}

const defaukltTheme: Theme = {
  id: "1",
  owner_id: "1",
  name: "Default Theme",
  description: "A default theme with preset colors",
  is_dark: false,
  color_primary: "#3b82f6",
  color_accent: "#8b5cf6",
  color_bg: "#ffffff",
  color_surface: "#f3f4f6",
  color_text: "#111827",
  font_family: "sans-serif",
  density: "comfortable",
  created_at: new Date(),
  updated_at: new Date(),
};

/*
CONSTRAINT chk_theme_colors CHECK (
        color_primary ~ '^#[0-9a-fA-F]{6}$' AND -- #000000 - #FFFFFF
        color_accent  ~ '^#[0-9a-fA-F]{6}$' AND
        color_bg      ~ '^#[0-9a-fA-F]{6}$' AND
        color_surface ~ '^#[0-9a-fA-F]{6}$' AND
        color_text    ~ '^#[0-9a-fA-F]{6}$'
),
CONSTRAINT chk_theme_density CHECK (density IN ('compact', 'comfortable')), -- 'compact' or 'comfortable'
CONSTRAINT chk_theme_font CHECK (font_family IN (
    'Inter', 'Roboto', 'Open Sans', 'JetBrains Mono', 'Lato' -- Mögliche Fonts, die in der App unterstützt werden
))
*/

export default function Home() {
  return (
    <>
      <ColorPickerFormDemo theme={defaukltTheme} />
      <div className="w-32 h-32 bg-primary"></div>
      <div className="w-32 h-32 bg-secondary"></div>
      <div className="w-32 h-32 bg-accent"></div>
    </>
  );
}
