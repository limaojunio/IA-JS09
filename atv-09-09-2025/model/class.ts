

export class ArraySimples <T> {

    

    constructor(private lista: T[] = []) {

    }
    
    removeDuplicados(): T[] {
       let resultado: T[] = []
       for (let item of this.lista) {
        if (!resultado.includes(item)) {
            resultado.push(item);
        }
        
    }
    return resultado
  }
}
  