export interface DatabaseService<T> {
  findById(id: string): Promise<T | null>;
}
