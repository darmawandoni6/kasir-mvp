import { PATH } from '../types';

class Path {
  private id: string;
  private path: keyof typeof PATH;

  constructor(path: keyof typeof PATH, id: string) {
    this.path = path;
    this.id = id;
  }

  get pathById(): string {
    let value: string = PATH[this.path];

    if (value.includes(':id')) {
      value = value.replace(':id', this.id);
    }

    return value;
  }
}

export const initPath = (path: keyof typeof PATH, id: string) => new Path(path, id);
