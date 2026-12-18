export interface TypeFxOptions {
  font?: string | null;
  weight?: string | number | null;
  colors?: string[];
  color?: string;
  text?: string | string[];
  by?: 'char' | 'word';
  fit?: boolean;
  pad?: number;
  target?: string;
  still?: 'same+punct' | false;
  caret?: 'typing' | boolean;
  cell?: number;
  zeros?: boolean;
  value?: number;
  bleed?: number;
  reduced?: boolean;
  [key: string]: unknown;
}

export interface TypeFxController {
  p: number;
  t: number;
  value?: number | null;
  still(): void;
  destroy(): void;
}

export interface TypeFxFactory {
  (el: HTMLElement, effectId: string, options?: TypeFxOptions): TypeFxController;
  defaults(opts?: TypeFxOptions): TypeFxOptions;
}

export const typeFx: TypeFxFactory;
export const EFFECTS: Record<string, unknown>;
