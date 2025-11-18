export interface Iproject {

  id: string;
  name: string;
  desc: string;
  projects: {
    catog: string;
    projname: string;}[];
}
