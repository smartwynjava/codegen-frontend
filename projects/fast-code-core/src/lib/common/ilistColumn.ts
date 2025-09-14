export enum listColumnType {
  String = 'String',
  Number = 'Number',
  Date = 'Date',
  DateTime = 'DateTime',
  Boolean = 'Boolean',
  Array = 'Array',
}
export interface IListColumn {
  column: string,
  label: string,
  sort: boolean,
  filter: boolean,
  type: listColumnType,
  options?: Array<any>
}