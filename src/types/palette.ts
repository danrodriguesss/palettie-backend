export interface Color {
  name: string;
  hex: string;
}

export interface PaletteResponse {
  colors: Color[];
  description?: string;
}
