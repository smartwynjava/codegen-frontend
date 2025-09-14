export interface Validator {
  name: string;
  validator: any;
  message: string;
}
export interface FieldConfig {
  id: string;
  label?: string;
  name?: string;
  inputType?: string;
  options?: string[];
  class?: string;
  readonly?: boolean;
  collections?: any;
  type: string;
  value?: any;
  validations?: Validator[];
  sideBarToolData?: any;
  properties?: any;
  arrayName?: any;
  placeholder?: any;
  cdkAutosizeMinRows?: any;
  cdkAutosizeMaxRows?: any;
  color?: any;
  column?: number;
  rows?: number;
  rowHeight: number;
}
