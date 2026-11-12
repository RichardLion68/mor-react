// Globals the original game relied on (defined by widget passages / the SugarCube runtime).
declare const GameDays: string[];
declare const GameMonths: string[];
interface Window {
  GameDays: string[];
  GameMonths: string[];
}
interface StringConstructor {
  format(format: string, ...args: any[]): string;
}
interface Array<T> {
  random(): T;
  delete(...items: T[]): T[];
  pushUnique(...items: T[]): number;
}
interface Number {
  clamp(min: number, max: number): number;
}
interface Math {
  clamp(n: number, min: number, max: number): number;
}
declare function Health(current: number, max: number, barId: string, horizontal?: boolean, container?: any): void;
declare function Stamina(current: number, max: number, barId: string, horizontal?: boolean, container?: any): void;
declare function Healthnpc(current: number, max: number, barId: string, horizontal?: boolean, container?: any): void;
