export type PipeType = 'string' | 'number' | 'date' | 'json' | 'array' | 'utility';

export interface PipeDef {
  id: number;
  name: string;
  category: PipeType;
  description: string;
  angularSyntax: string;
  reactSyntax: string;
  defaultInput: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  transform: (input: any, args?: any) => any;
  args?: {
    name: string;
    type: 'text' | 'number' | 'boolean' | 'select';
    defaultValue: any;
    options?: string[];
  }[];
}