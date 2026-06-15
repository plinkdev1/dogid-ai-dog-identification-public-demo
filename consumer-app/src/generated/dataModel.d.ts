// MOCK data model types (public demo).
export type Id<T extends string = string> = string & { __tableName?: T };
export type Doc<T extends string = string> = any;
export type TableNames = string;
export type DataModel = any;
